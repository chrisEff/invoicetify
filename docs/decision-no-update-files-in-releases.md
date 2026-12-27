# Decision: No Squirrel update files in releases (for now)

- Status: accepted
- Date: 2026-12-27
- Revisit: when moving to stable releases (out of alpha/beta)

## Context

The Windows build uses Squirrel.Windows (Electron Forge's `maker-squirrel`). Besides the installer, it produces two files for auto-updates:

- `invoicetify-<version>-full.nupkg`: the complete app in NuGet's package format (a zip file with some metadata). Squirrel installs and updates the app from it.
- `RELEASES`: a small text file listing the available packages and their checksums. An installed app reads it to find out whether there is a newer version.

`Setup.exe` already contains a copy of the `.nupkg`, so users installing the app only need the `Setup.exe`. The two update files are only used by an app that checks for updates (with Electron's `autoUpdater`, for example through `update-electron-app` and `update.electronjs.org`). Invoicetify has no update code.

Publishing them anyway puts another ~150 MB `.nupkg` next to the ~150 MB `Setup.exe` in every release, and adds files to the release page that users don't need and may not recognize. GitHub doesn't limit the total size of releases or their bandwidth, so storage isn't the problem; the clutter and the doubled size per release are.

## Options considered

**Publish all Squirrel files** (Forge's default). Nothing to configure, and auto-updates could be added later without changing the releases. But every release would carry a large file that nothing uses.

**Leave the update files out of the release.** Only `Setup.exe` (Windows) and the zip (macOS) are published. A `postMake` hook in `forge.config.js` removes the `.nupkg` and `RELEASES` from the list of files Forge publishes; the build still creates them in `out/make`.

**Delete old releases regularly.** Keeps the total size down, but not the size or clutter of each release, and needs manual work.

## Decision

Leave the update files out of releases while the app has no auto-update and is in alpha/beta.

- The `postMake` hook in `forge.config.js` filters out every `.nupkg` file and the `RELEASES` file. It applies to all builds; only the Windows build produces these files.
- The Squirrel maker itself stays unchanged, so `Setup.exe` works as before.

## Consequences

- Releases contain only the files users need: `… Setup.exe` for Windows and `invoicetify-darwin-arm64-….zip` for macOS.
- Releases published this way can't serve as an update source. If auto-updates are added later, only releases published after that change will work as update sources, and users of earlier versions have to update manually once.
- To add auto-updates: remove the `postMake` hook so the `.nupkg` and `RELEASES` are published again, and add the update code to the app (e.g. `update-electron-app`). On macOS, Electron's auto-update only works for signed apps, so with the current unsigned build it would only work on Windows.
