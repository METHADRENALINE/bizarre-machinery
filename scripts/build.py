import argparse
import hashlib
import json
import tomllib
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def validate(folder, side):
    pack = tomllib.loads((folder / "pack.toml").read_text(encoding="utf-8"))
    index = folder / pack["index"]["file"]
    assert digest(index) == pack["index"]["hash"]
    external = json.loads((folder / "external-files.json").read_text(encoding="utf-8"))
    entries = tomllib.loads(index.read_text(encoding="utf-8"))["files"]
    mods = set()
    targets = set()
    for entry in entries:
        p = (folder / entry["file"]).resolve()
        assert p.is_relative_to(folder) and digest(p) == entry["hash"]
        if entry.get("metafile"):
            mod = tomllib.loads(p.read_text(encoding="utf-8"))
            assert mod["side"] == side and mod["filename"] not in mods
            mods.add(mod["filename"])
        else:
            targets.add(entry["file"])
    for info in external["files"]:
        name = info["path"]
        assert name not in targets and info["entry"] == "minecraft/" + name
        assert len(info["sha256"]) == 64
        if name.startswith("mods/"):
            assert Path(name).name not in mods
            mods.add(Path(name).name)
        targets.add(name)
    assert all("betterchunkloading" not in name.lower() for name in mods)
    assert any("opencl" in name for name in mods) == (side == "server")
    assert {"kubejs/server_scripts/main.js", "kubejs/startup_scripts/main.js"} <= targets
    print(f"{side}: {len(mods)} managed and archive-sourced mods")
    return pack


def build(out):
    out.mkdir(parents=True, exist_ok=True)
    versions = set()
    for side in ("client", "server"):
        folder = ROOT / "Packwiz" / side
        pack = validate(folder, side)
        versions.add(pack["version"])
        path = out / f"bizarre-machinery-{side}-{pack['version']}.zip"
        with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
            for file in sorted(folder.rglob("*")):
                if file.is_file():
                    z.write(file, file.relative_to(folder).as_posix())
            z.write(ROOT / "scripts/install.py", "install.py")
            z.write(ROOT / "README.md", "README.md")
            z.writestr("bundle.json", json.dumps({"side": side, "neoforge": pack["versions"]["neoforge"]}) + "\n")
        with zipfile.ZipFile(path) as z:
            assert z.testzip() is None
    assert len(versions) == 1
    assert (ROOT / "Packwiz/client/kubejs/server_scripts/main.js").read_text(encoding="utf-8-sig") == (
        ROOT / "Packwiz/server/kubejs/server_scripts/main.js").read_text(encoding="utf-8-sig")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, default=ROOT / "dist")
    build(parser.parse_args().out)
