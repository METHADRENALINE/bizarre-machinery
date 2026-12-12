# Contributing

## Suggesting Mods

- [Mod request](https://github.com/METHADRENALINE/bizarre-machinery/issues/new?template=mod-request.yml): suggest adding or replacing a mod
- [Mod removal](https://github.com/METHADRENALINE/bizarre-machinery/issues/new?template=mod-removal.yml): suggest removing a mod

Open an issue, not a pull request. Maintainers handle changes to the mod list.

> [!NOTE]
> Before suggesting a new mod, try launching a separate copy of the pack with it installed.

## Editing the Pack

1. Create a branch from `main`. Fork the repository first if you don't have write access.
2. Add, edit, move or delete files in [Packwiz/client](Packwiz/client) or [Packwiz/server](Packwiz/server). For shared recipes and tags, make the same edit to `kubejs/server_scripts/main.js` in both packs.
3. Open a PR against `main`. Say what changed and how you tested it (if you even tested it, lol...)

For branches in this repository, GitHub Actions refreshes both packs on every PR update and commits any index changes to your branch after the build passes. Pull the commit before pushing more changes.

For forks, run these commands from the repository root and include the updated `index.toml` and `pack.toml` files in your PR:

```sh
packwiz --pack-file Packwiz/client/pack.toml refresh
packwiz --pack-file Packwiz/server/pack.toml refresh
```
