const { FusesPlugin } = require('@electron-forge/plugin-fuses')
const { FuseV1Options, FuseVersion } = require('@electron/fuses')

const isSquirrelUpdateFile = artifact => /\.nupkg$|[/\\]RELEASES$/.test(artifact)

module.exports = {
	packagerConfig: {
		asar: true,
		// Ad-hoc signature ("-" = no certificate, no Apple developer account). It doesn't make
		// the app trusted, but without it the macOS app bundle has an invalid signature,
		// because packaging modifies the pre-signed Electron app.
		osxSign: {
			identity: '-',
			identityValidation: false,
			// The hardened runtime is only needed for notarization. With an ad-hoc signature
			// it makes the app crash on launch: library validation refuses to load the
			// Electron framework, because ad-hoc signatures have no Team ID.
			optionsForFile: () => ({ hardenedRuntime: false }),
		},
	},
	rebuildConfig: {},
	hooks: {
		// Leave Squirrel.Windows' update files (the .nupkg package and RELEASES) out of the
		// published release: they are only used for auto-updates, which the app doesn't have.
		// Users only need the Setup.exe. See docs/decision-no-update-files-in-releases.md
		postMake: async (forgeConfig, makeResults) =>
			makeResults.map(result => ({
				...result,
				artifacts: result.artifacts.filter(artifact => !isSquirrelUpdateFile(artifact)),
			})),
	},
	makers: [
		{
			name: '@electron-forge/maker-squirrel',
			config: {},
		},
		{
			name: '@electron-forge/maker-zip',
			platforms: ['darwin'],
		},
		{
			name: '@electron-forge/maker-deb',
			config: {},
		},
		{
			name: '@electron-forge/maker-rpm',
			config: {},
		},
	],
	plugins: [
		{
			name: '@electron-forge/plugin-auto-unpack-natives',
			config: {},
		},
		{
			name: '@electron-forge/plugin-webpack',
			config: {
				mainConfig: './webpack.main.config.js',
				port: 3042,
				renderer: {
					config: './webpack.renderer.config.js',
					entryPoints: [
						{
							html: './src/index.html',
							js: './src/renderer.ts',
							name: 'main_window',
							preload: {
								js: './src/preload.ts',
								config: './webpack.preload.config.js',
							},
						},
					],
				},
			},
		},
		// Fuses are used to enable/disable various Electron functionality
		// at package time, before code signing the application
		new FusesPlugin({
			version: FuseVersion.V1,
			[FuseV1Options.RunAsNode]: false,
			[FuseV1Options.EnableCookieEncryption]: true,
			[FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
			[FuseV1Options.EnableNodeCliInspectArguments]: false,
			[FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
			[FuseV1Options.OnlyLoadAppFromAsar]: true,
		}),
	],
	publishers: [
		{
			name: '@electron-forge/publisher-github',
			config: {
				repository: {
					owner: 'chrisEff',
					name: 'invoicetify',
				},
				prerelease: true,
				// The release workflow publishes the draft once all builds have been uploaded
				draft: true,
			},
		},
	],
}
