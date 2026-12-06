# Bizarre Machinery

Minecraft 1.21.1 modpack for NeoForge. [Releases](https://github.com/METHADRENALINE/bizarre-machinery/releases) have separate client and server bundles.

| Pack | Packwiz source | Java |
| --- | --- | --- |
| Client | [Packwiz/client](Packwiz/client) | 21 |
| Server | [Packwiz/server](Packwiz/server) | 25 |

## Client

For regular play, import an edition from the existing download host:

- [Prism Launcher](https://adrenaline.sytes.net/bizarre-machinery/downloads/prism-1.6.0-alpha)
- [Modrinth](https://adrenaline.sytes.net/bizarre-machinery/downloads/modrinth-1.6.0-alpha)
- [CurseForge](https://adrenaline.sytes.net/bizarre-machinery/downloads/curseforge-1.6.0-alpha)

For the GitHub Packwiz bundle, use Python 3.11 or newer. Run `python install.py --target /path/to/instance/minecraft` against the empty Minecraft directory of a NeoForge 21.1.268 instance. The bundle includes the base Prism instance files.

## Server

Unpack the server bundle, then run `python3 install.py --target ./bm-server` with Java 25. The installer downloads the mods and installs NeoForge 21.1.268. Use the generated `run.sh` or `run.bat` after reviewing Minecraft's EULA and the server settings.

The server bundle does not include the live BM world, accounts, remote integrations, or the backup service. The production TAB build is a manual addition listed in `external-files.json`.

Both bundles retrieve edition-specific assets, including Shattered Islands, from the existing Prism download, with checksum verification. Pass `--prism-archive /path/to/archive.zip` to use an existing local download. Those assets are not uploaded separately to GitHub.
