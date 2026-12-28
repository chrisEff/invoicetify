export default [
	{
		test: /\.jsx?$/,
		use: {
			loader: 'babel-loader',
			options: {
				exclude: /node_modules/,
				presets: ['@babel/preset-react'],
			},
		},
	},
	{
		test: /\.tsx?$/,
		exclude: /(node_modules|.webpack)/,
		use: [
			{
				loader: 'ts-loader',
				options: {
					transpileOnly: true,
				},
			},
		],
	},
]
