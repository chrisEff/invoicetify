# Decision: Vitest for unit tests

- Status: accepted
- Date: 2026-12-26

## Context

Invoicetify had no unit tests. The first module to test was `src/util/money.ts`, which calculates and rounds invoice amounts, but the framework should also suit what's likely to follow: more modules, React components and the PDF output.

It has to handle the code as it is:

- TypeScript and TSX, with relative imports written without file extensions (`"moduleResolution": "bundler"`), and some type imports written without `import type`.
- Imports of JSON (the locales), CSS and font files, which webpack takes care of in the app build.
- Dependencies that are only available as ES modules, such as `@react-pdf/renderer`.
- The app build (Electron Forge with webpack, `ts-loader` and `babel-loader`), which tests shouldn't require changes to.
- pnpm, which refuses to install a dependency with an install script unless it's listed under `allowBuilds` in `pnpm-workspace.yaml`.

## Options considered

**Vitest** runs TypeScript and TSX directly and loads the app's modules without any configuration: a test importing modules with each kind of import listed above passed. Its API is largely the same as Jest's (`describe`, `it`, `expect`, with `vi.fn` in place of `jest.fn`). Mocking, watch mode, snapshots and coverage are built in or one package away, and React component tests need only a DOM environment (jsdom or happy-dom) and Testing Library. It doesn't require Vite as the app's bundler. The downside: it's a bigger install than Mocha or Node's runner, because it brings Vite and a native binary along.

**Jest** is the long-standing default for React projects and has a large ecosystem. Here, though, it can't run TypeScript by itself: it needs ts-jest, which has to keep up with each TypeScript release, or babel-jest with a `babel.config.js`, which webpack's `babel-loader` would also pick up for the app build unless it's limited to tests. Its native ES module support is still experimental in Jest 30, which matters for `@react-pdf/renderer`. And the CSS and font imports would need stubs (`moduleNameMapper`) before components could be tested.

**Mocha** is mature and flexible, but it's only a test runner: TypeScript support, assertions, mocking, coverage and a DOM environment would each have to be added and wired up.

**Node's built-in test runner** needs no dependencies, and Node 26 runs `.ts` files directly. A test for `money.ts` passed without any setup, but one for `src/demoData/details.ts` failed, because Node can't resolve its extensionless `'../types'` import. Using it more widely would mean adding `.ts` to every relative import and writing every type import as `import type`, and it can't run TSX at all.

## Decision

Use Vitest.

- Tests live in `tests/`, so `src/` contains only app code. They mirror the folder structure of `src/` and are named `*.test.ts` or `*.test.tsx`; for example, `tests/util/money.test.ts` tests `src/util/money.ts`.
- Tests import `describe`, `it` and `expect` from `vitest` instead of relying on globals, so they need no extra type setup.
- A suite passes the function it tests to `describe` instead of a string, for example `describe(getLineItemCents, () => …)`. Vitest uses the function's name as the suite name, so renaming the function also renames the suite.
- `pnpm test` runs all tests once; `pnpm exec vitest` runs them in watch mode.
- The release workflow runs `pnpm test` after linting and type checking, before semantic-release.
- There's no Vitest config file yet. Add one when the defaults stop being enough, for example to set up a DOM environment for component tests.

## Consequences

- Tests can import any module of the app without changes to the source code or the build.
- Vitest removes TypeScript types without checking them, so `pnpm typecheck` also runs `tsc` with `tests/tsconfig.json`. That file extends the main `tsconfig.json`, which only covers `src`, and sets `rootDir` to the project root so the tests can import from `src`.
- Vitest 5 brought Vite 8 and Rolldown with it. None of the packages it added has an install script, so `allowBuilds` didn't need to change. A later dependency with an install script would have to be listed there.
