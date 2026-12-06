# Contributing

## Suggesting Mods

- [Mod request](https://github.com/METHADRENALINE/bizarre-machinery/issues/new?template=mod-request.yml): suggest adding or replacing a mod
- [Mod removal](https://github.com/METHADRENALINE/bizarre-machinery/issues/new?template=mod-removal.yml): suggest removing a mod

Open an issue, not a pull request. Maintainers handle changes to the mod list.

> [!NOTE]
> Before suggesting a new mod, try launching a separate copy of the pack with it installed.

## Editing KubeJS

1. Create a branch from `main`. Fork the repository first if you don't have write access.
2. Edit the script in [Packwiz/client/kubejs](Packwiz/client/kubejs) or [Packwiz/server/kubejs](Packwiz/server/kubejs). For shared recipes and tags, make the same edit to `server_scripts/main.js` in both packs.
3. Test the change in-game. From the repository root, run the refresh command for each pack you touched:

```sh
packwiz --pack-file Packwiz/client/pack.toml refresh
packwiz --pack-file Packwiz/server/pack.toml refresh
```

4. Open a PR against `main` with the scripts and refreshed `pack.toml` and `index.toml` files. Say what changed and how you tested it (if you even tested it, lol...)
