const assert = require('node:assert/strict')
const path = require('node:path')
const { app, BrowserWindow, ipcMain } = require('electron')

const preload = path.resolve(process.argv[2] || '.webpack/renderer/main_window/preload.cjs')
app.setPath('userData', path.resolve('.webpack/preload-smoke-user-data'))

app.whenReady().then(async () => {
	const settings = { language: 'en', darkMode: true }
	const values = new Map([['settings', settings]])
	ipcMain.handle('store:get', (_event, key) => values.get(key))
	ipcMain.handle('store:set', (_event, key, value) => {
		values.set(key, value)
	})
	ipcMain.handle('getLeftImage', () => 'left-image')
	ipcMain.handle('getRightImage', () => 'right-image')

	const window = new BrowserWindow({
		show: false,
		webPreferences: { preload, sandbox: true, contextIsolation: true, nodeIntegration: false },
	})
	let preloadError
	window.webContents.on('preload-error', (_event, _path, error) => {
		preloadError = error
	})

	try {
		await window.loadURL('data:text/html,<html><body>Preload smoke test</body></html>')
		if (preloadError) throw preloadError
		const result = await window.webContents.executeJavaScript(`(async () => {
			const api = window.electronAPI
			if (!api) throw new Error('electronAPI was not exposed')
			const initialSettings = await api.storeGet('settings')
			await api.storeSet('devMode', true)
			return {
				initialSettings,
				devMode: await api.storeGet('devMode'),
				leftImage: await api.getLeftImage(),
				rightImage: await api.getRightImage(),
				uploadLeftImage: typeof api.uploadLeftImage,
				uploadRightImage: typeof api.uploadRightImage,
				require: typeof require,
			}
		})()`)
		assert.deepEqual(result, {
			initialSettings: settings,
			devMode: true,
			leftImage: 'left-image',
			rightImage: 'right-image',
			uploadLeftImage: 'function',
			uploadRightImage: 'function',
			require: 'undefined',
		})
		console.log(`Preload smoke test passed: ${preload}`)
		app.exit(0)
	} catch (error) {
		console.error('Preload smoke test failed:', error)
		app.exit(1)
	}
}).catch(error => {
	console.error(error)
	app.exit(1)
})