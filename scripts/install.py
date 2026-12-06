import argparse
import hashlib
import json
import re
import shutil
import subprocess
import tempfile
import zipfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.request import urlopen


ROOT = Path(__file__).resolve().parent
BOOTSTRAP = "https://github.com/packwiz/packwiz-installer-bootstrap/releases/download/v0.0.3/packwiz-installer-bootstrap.jar"
BOOTSTRAP_SHA = "a8fbb24dc604278e97f4688e82d3d91a318b98efc08d5dbfcbcbcab6443d116c"
MAVEN = "https://maven.neoforged.net/releases/net/neoforged/neoforge"


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def fetch(url, destination):
    with urlopen(url, timeout=60) as source, destination.open("wb") as target:
        shutil.copyfileobj(source, target, 1024 * 1024)


def restore_external(target, manifest, archive_path):
    with zipfile.ZipFile(archive_path) as bundle:
        for item in manifest["files"]:
            destination = (target / item["path"]).resolve()
            if not destination.is_relative_to(target):
                raise ValueError(f"Invalid asset path: {item['path']}")
            destination.parent.mkdir(parents=True, exist_ok=True)
            temporary = destination.with_name(destination.name + ".part")
            try:
                with bundle.open(item["entry"]) as src, temporary.open("wb") as out:
                    shutil.copyfileobj(src, out, 1024 * 1024)
                if digest(temporary) != item["sha256"]:
                    raise ValueError(f"Wrong release asset: {item['path']}")
                temporary.replace(destination)
                if destination.name in {"ffmpeg", "ffprobe"}:
                    destination.chmod(0o755)
            finally:
                temporary.unlink(missing_ok=True)


class LocalPack(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


class LocalPackServer(ThreadingHTTPServer):
    request_queue_size = 128


def install_pack(java, target, pack, bootstrap):
    site = partial(LocalPack, directory=str(ROOT))
    with LocalPackServer(("127.0.0.1", 0), site) as http:
        worker = Thread(target=http.serve_forever, daemon=True)
        worker.start()
        try:
            subprocess.run(
                [java, "-XX:ActiveProcessorCount=4", "-Djava.util.concurrent.ForkJoinPool.common.parallelism=4",
                 "-jar", str(bootstrap), "-g", "-s", pack["side"],
                 f"http://127.0.0.1:{http.server_port}/pack.toml"],
                cwd=target, check=True,
            )
        finally:
            http.shutdown()
            worker.join()


def main():
    parser = argparse.ArgumentParser(description="Install a Bizarre Machinery release bundle")
    parser.add_argument("--target", type=Path, required=True)
    parser.add_argument("--prism-archive", type=Path)
    parser.add_argument("--java", default="java")
    args = parser.parse_args()
    pack = json.loads((ROOT / "bundle.json").read_text(encoding="utf-8"))
    external = json.loads((ROOT / "external-files.json").read_text(encoding="utf-8"))
    version = subprocess.run([args.java, "-version"], capture_output=True, text=True, check=True)
    match = re.search(r'version "(\d+)', version.stderr + version.stdout)
    required = 25 if pack["side"] == "server" else 21
    if not match or int(match.group(1)) < required:
        parser.error(f"Java {required} or newer is required")
    target = args.target.resolve()
    if target.exists() and (not target.is_dir() or any(target.iterdir())):
        parser.error("Use an empty target directory")
    target.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="bm-install-") as directory:
        work = Path(directory)
        bootstrap = work / "packwiz-installer-bootstrap.jar"
        fetch(BOOTSTRAP, bootstrap)
        if digest(bootstrap) != BOOTSTRAP_SHA:
            raise ValueError("Unexpected Packwiz bootstrap")
        archive = args.prism_archive or work / "prism.zip"
        if not args.prism_archive:
            print("Downloading release assets from the existing Prism archive", flush=True)
            fetch(external["archive"], archive)
        restore_external(target, external, archive)
        install_pack(args.java, target, pack, bootstrap)
        if pack["side"] == "server":
            name = f"neoforge-{pack['neoforge']}-installer.jar"
            installer = work / name
            url = f"{MAVEN}/{pack['neoforge']}/{name}"
            fetch(url, installer)
            with urlopen(url + ".sha256", timeout=20) as checksum:
                expected = checksum.read().decode().strip().split()[0]
            if expected != digest(installer):
                raise ValueError("Unexpected NeoForge installer")
            subprocess.run([args.java, "-jar", str(installer), "--installServer", str(target)],
                           cwd=target, check=True)


if __name__ == "__main__":
    main()
