module.exports = {
	// Matches pnpm's default minimum release age (1 day), see pnpm-workspace.yaml
	cooldown: '1d',
	filterResults: (name, { upgradedVersionSemver }) => {
		// 1.7.4 (+later) has an incompatibility with electron forge
		if (name === '@vercel/webpack-asset-relocator-loader') return false
		// typescript-eslint does not support TypeScript 7 yet (peer range <6.1.0, lint crashes),
		// and ts-loader 10 requires TypeScript 7. Lift both once typescript-eslint supports it.
		if (name === 'typescript' && Number(upgradedVersionSemver.major) >= 7) return false
		if (name === 'ts-loader' && Number(upgradedVersionSemver.major) >= 10) return false
		return true
	},
}
