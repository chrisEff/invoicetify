import { useCallback, useEffect, useState } from 'react'

import type { HeaderImages } from '../types'

/** Loads the letterhead images. Call reload() after they may have changed. */
export const useHeaderImages = () => {
	const [images, setImages] = useState<HeaderImages | null>(null)

	const reload = useCallback(async () => {
		const [left, right] = await Promise.all([window.electronAPI.getLeftImage(), window.electronAPI.getRightImage()])
		setImages({ left, right })
	}, [])

	useEffect(() => {
		reload()
	}, [reload])

	return { images, reload }
}
