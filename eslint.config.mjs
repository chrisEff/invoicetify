import pluginJs from '@eslint/js'
import eslintReact from '@eslint-react/eslint-plugin'
import { importX } from 'eslint-plugin-import-x'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'
import tseslint from 'typescript-eslint'

/** @type {import('eslint').Linter.Config[]} */
export default [
	{ files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'] },
	{ languageOptions: { globals: { ...globals.browser, ...globals.node } } },
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ['**/*.{js,mjs,cjs}'],
		rules: { '@typescript-eslint/no-require-imports': 'off' },
	},
	eslintReact.configs['recommended-typescript'],
	importX.flatConfigs.recommended,
	{
		files: ['src/main.js'],
		languageOptions: {
			globals: {
				MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: 'readonly',
				MAIN_WINDOW_WEBPACK_ENTRY: 'readonly',
			},
		},
	},
	{ ignores: ['.webpack/'] },
	{
		plugins: {
			'simple-import-sort': simpleImportSort,
		},
		rules: {
			'import-x/no-duplicates': 'error',
			'simple-import-sort/imports': [
				'error',
				{
					groups: [
						// Side effect imports.
						['^\\u0000'],
						// Node.js builtins prefixed with `node:`.
						['^node:'],
						['^react$'],
						// Packages.
						// Things that start with a letter (or digit or underscore), or `@` followed by a letter.
						['^@?\\w'],
						// Absolute imports and other imports such as Vue-style `@/foo`.
						// Anything not matched in another group.
						['^(?!\\.)'],
						// Relative imports.
						// Anything that starts with a dot.
						['^\\.'],
					],
				},
			],
			'@typescript-eslint/no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
		},
	},
	{
		settings: {
			'import-x/resolver': {
				node: {
					extensions: ['.js', '.jsx', '.ts', '.tsx', '.d.ts'],
				},
			},
		},
	},
]
