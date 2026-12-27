export default {
	branches: [
		'main',
		{ name: 'alpha', prerelease: true },
		{ name: 'beta', prerelease: true },
		{ name: 'rc', prerelease: true },
	],
	plugins: [
		'@semantic-release/commit-analyzer',
		'@semantic-release/release-notes-generator',
		'@semantic-release/changelog',
		['@semantic-release/npm', { npmPublish: false }],
		// Pushes the release commit and tag. The apps are built and published to GitHub by
		// the publish-* jobs in .github/workflows/main.yml, from that tag.
		'@semantic-release/git',
	],
}
