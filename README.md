# Invoicetify

A simple desktop app for small businesses and freelancers who need a quick and easy way to create professional invoices.

Built with Electron, React, MUI and `@react-pdf/renderer`. Mostly created as a hobby project/programming exercise.

⚠️ **WARNING:** This project is in early alpha (`1.0.0-alpha.x`) and may not be fully functional. USE AT YOUR OWN RISK. No warranty for completeness or accuracy is provided. Please [report any issues](https://github.com/chrisEff/invoicetify/issues) you encounter.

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

Currently only Windows builds are published. The installer is not code-signed, so Windows SmartScreen may show a warning on first launch.

On macOS or Linux, you can build the app yourself (see below).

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

While the app is in early development, releases are only made from the `alpha` branch: pushing to `alpha` triggers the release workflow, which builds the app and publishes a draft prerelease on GitHub.

## Known limitations

* Taxes are not yet implemented, so for now, the tool is only suitable for small businesses who are not required by law to charge taxes on their invoices.
* There is no way to save and load multiple invoices. The app only keeps the data of the invoice you're currently working on; when you start a new invoice, you overwrite the previous one. Export each invoice as a PDF before you start the next one if you want to keep it.

## License

[MIT](LICENSE) © Christian Frenzl

The bundled fonts come with their own licenses: Roboto, Roboto Serif and Open Sans are licensed under the SIL Open Font License, Roboto Mono under the Apache License 2.0. See the license files in [`src/fonts`](src/fonts).
