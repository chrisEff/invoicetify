# Invoicetify

A simple desktop app for small businesses and freelancers who need a quick and easy way to create professional invoices.

Built with Electron, React, MUI and `@react-pdf/renderer`. Mostly created as a hobby project/programming exercise.

⚠️ **WARNING:** This project is in early alpha (`1.0.0-alpha.x`) and may not be fully functional. USE AT YOUR OWN RISK. No warranty for completeness or accuracy is provided. Please [report any issues](https://github.com/chrisEff/invoicetify/issues) you encounter.

![Screenshot](docs/screenshot.png)

## Features

* Create professional invoices in PDF format with a live preview
* Add your business information and recipient details
* Header images (left and right), e.g. for your logo
* Customizable layout: font family (Roboto, Roboto Serif, Roboto Mono, Open Sans) and font size
* Rearrangeable footer sections
* English and German interface/invoice texts
* Settings are saved between sessions

## Installation

Prebuilt installers are published as prereleases on the [GitHub Releases page](https://github.com/chrisEff/invoicetify/releases).

Builds are published for Windows and for macOS on Apple Silicon (M1 or newer). Linux users can build the app themselves (see below). Neither build is code-signed by a registered developer, so both operating systems warn you on first launch.

### Windows

Run the `invoicetify-… Setup.exe` installer. If Windows SmartScreen shows "Windows protected your PC", click **More info**, then **Run anyway**.

### macOS

1. Download the `invoicetify-darwin-arm64-….zip` file, unzip it, and move `invoicetify.app` to your Applications folder.
2. Open the app. macOS blocks it, because the app is not signed with an Apple developer certificate (that costs a yearly fee, which this hobby project doesn't pay). Click **Done** (not "Move to Trash").
3. Open **System Settings → Privacy & Security**, scroll down to the message about invoicetify, and click **Open Anyway**. Confirm with your password. After that, the app opens normally.

If macOS instead says **"invoicetify is damaged and can't be opened"**, the app is not actually damaged: macOS marks every app downloaded from the internet, and refuses unsigned ones. Remove that mark in Terminal, then open the app again:

```sh
xattr -cr /Applications/invoicetify.app
```

You have to repeat this after every update.

## Development

Prerequisites: the [Node.js](https://nodejs.org/) version in `.nvmrc` and [pnpm](https://pnpm.io/installation). The pnpm version is pinned in the `packageManager` field of `package.json`; pnpm switches to it automatically.

```sh
pnpm install --frozen-lockfile    # install dependencies
pnpm start      # run the app in development mode
pnpm package    # package the app for the current platform
pnpm make       # build distributables (Squirrel installer on Windows, zip on macOS, deb/rpm on Linux)
pnpm lint       # lint JavaScript and TypeScript
pnpm typecheck  # check TypeScript without emitting files
pnpm test       # run unit tests
```

Build output is written to `out/`.

After running `pnpm start`, run `pnpm test:preload` to smoke-test the generated preload in a sandboxed renderer. To test a packaged app, pass its preload path inside `app.asar` as an argument.

## Contributing & releases

Releases are fully automated with [semantic-release](https://github.com/semantic-release/semantic-release), which derives version numbers and the [CHANGELOG](CHANGELOG.md) from commit messages. Please use [Conventional Commits](https://www.conventionalcommits.org/) (`feat: …`, `fix: …`, `refactor: …`, etc.).

While the app is in early development, releases are only made from the `alpha` branch: pushing to `alpha` triggers the release workflow. It builds the Windows and macOS apps, uploads them to a draft prerelease on GitHub and publishes it once both builds have succeeded. If a build fails, the release stays a draft. The "Retry release builds" workflow then re-runs the failed jobs automatically, up to 3 attempts in total, 15 minutes apart, because GitHub's Apple Silicon runners are sometimes too busy to pick up the macOS job. If all attempts fail, re-run the failed jobs manually; the release is published when they succeed.

## Known limitations

* Taxes are not yet implemented, so for now, the tool is only suitable for small businesses who are not required by law to charge taxes on their invoices.
* There is no way to save and load multiple invoices. The app only keeps the data of the invoice you're currently working on; when you start a new invoice, you overwrite the previous one. Export each invoice as a PDF before you start the next one if you want to keep it.

## License

[MIT](LICENSE) © Christian Frenzl

The bundled fonts come with their own licenses: Roboto, Roboto Serif and Open Sans are licensed under the SIL Open Font License, Roboto Mono under the Apache License 2.0. See the license files in [`src/fonts`](src/fonts).
