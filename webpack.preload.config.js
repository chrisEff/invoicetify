import { createRequire } from 'node:module'

import webpack from 'webpack'

import rendererConfig from './webpack.renderer.config.js'

const require = createRequire(import.meta.url)

export default {
	...rendererConfig,
	plugins: [
		// Forge externalizes events, which Electron 45 no longer provides to sandboxed preloads.
		new webpack.NormalModuleReplacementPlugin(/^events$/, resource => {
			const replacement = require.resolve('events/')
			resource.request = replacement
			// Forge's externalization checks the original dependency request, not just resource.request.
			resource.dependencies.forEach(dependency => {
				dependency.request = replacement
			})
		}),
	],
}