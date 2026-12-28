module.exports = {
	// Matches pnpm's default minimum release age (1 day), see pnpm-workspace.yaml
	cooldown: '1d',
	filterResults: name => {
		// 1.7.4 (+later) has an incompatibility with electron forge
		return !(name === '@vercel/webpack-asset-relocator-loader')
	},
}
