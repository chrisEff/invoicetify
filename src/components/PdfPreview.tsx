import React, { useEffect, useRef, useState } from 'react'

import { Box, CircularProgress } from '@mui/material'
import { useDebounce } from '@uidotdev/usehooks'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'

import { useTranslations } from '../context/TranslationsContext'
import { PdfData, renderPdf } from '../util/renderPdf'

GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

/** Wait this long after the last change before rendering the PDF again, so typing stays smooth */
const RENDER_DELAY_MS = 300
const RESIZE_DELAY_MS = 150

interface PdfPreviewProps {
	data: PdfData
}

/**
 * Shows the invoice exactly as it will be exported: it renders the same react-pdf document
 * and draws its pages onto canvases with pdf.js. The new pages replace the old ones only
 * once they are completely drawn, so the preview doesn't flicker while the user types.
 */
export const PdfPreview = ({ data }: PdfPreviewProps) => {
	const translations = useTranslations()
	const pagesRef = useRef<HTMLDivElement>(null)
	const [blob, setBlob] = useState<Blob | null>(null)
	const [width, setWidth] = useState(0)
	const [hasPages, setHasPages] = useState(false)

	const debouncedData = useDebounce(data, RENDER_DELAY_MS)
	const debouncedWidth = useDebounce(width, RESIZE_DELAY_MS)

	useEffect(() => {
		const element = pagesRef.current
		if (!element) return
		const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
		observer.observe(element)
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		let cancelled = false
		renderPdf(debouncedData, translations)
			.then(result => !cancelled && setBlob(result))
			.catch(error => console.error('Could not render the PDF preview', error))
		return () => {
			cancelled = true
		}
	}, [debouncedData, translations])

	useEffect(() => {
		if (!blob || !debouncedWidth) return
		let cancelled = false

		const draw = async () => {
			const task = getDocument({ data: new Uint8Array(await blob.arrayBuffer()) })
			try {
				const document = await task.promise
				const canvases: Array<HTMLCanvasElement> = []
				for (let pageNo = 1; pageNo <= document.numPages; pageNo++) {
					if (cancelled) return
					const page = await document.getPage(pageNo)
					const cssScale = debouncedWidth / page.getViewport({ scale: 1 }).width
					const viewport = page.getViewport({ scale: cssScale * window.devicePixelRatio })
					const canvas = window.document.createElement('canvas')
					canvas.width = Math.floor(viewport.width)
					canvas.height = Math.floor(viewport.height)
					await page.render({ canvas, viewport }).promise
					canvases.push(canvas)
				}
				if (!cancelled && pagesRef.current) {
					pagesRef.current.replaceChildren(...canvases)
					setHasPages(true)
				}
			} finally {
				task.destroy()
			}
		}

		draw().catch(error => !cancelled && console.error('Could not draw the PDF preview', error))
		return () => {
			cancelled = true
		}
	}, [blob, debouncedWidth])

	return (
		<>
			{!hasPages && (
				<Box sx={{ aspectRatio: '210 / 297', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
					<CircularProgress />
				</Box>
			)}
			<Box
				ref={pagesRef}
				sx={{
					display: 'flex',
					flexDirection: 'column',
					gap: '1rem',
					'& > canvas': {
						width: '100%',
						backgroundColor: 'white',
						boxShadow: 4,
					},
				}}
			/>
		</>
	)
}
