import React, { useEffect, useMemo, useState } from 'react'

import {
	AutoAwesome as AutoAwesomeIcon,
	PictureAsPdfOutlined as PictureAsPdfOutlinedIcon,
	Settings as SettingsIcon,
	WarningAmber as WarningAmberIcon,
} from '@mui/icons-material'
import { Box, Button, Paper, Tooltip, Typography, useMediaQuery } from '@mui/material'
import { useLocalStorage } from '@uidotdev/usehooks'

import { useTranslations } from '../context/TranslationsContext'
import { getRandomDetails } from '../demoData/details'
import { getRandomItems } from '../demoData/items'
import { getRandomRecipient } from '../demoData/recipients'
import { useHeaderImages } from '../hooks/useHeaderImages'
import type { Details, LineItem, Recipient, Settings } from '../types'
import { PdfData, renderPdf } from '../util/renderPdf'
import { DetailsForm } from './DetailsForm'
import { LineItemsForm } from './LineItemsForm'
import { PdfPreview } from './PdfPreview'
import { RecipientForm } from './RecipientForm'
import { SettingsModal as SettingsForm } from './Settings/SettingsModal'

/** The preview needs a third column, so it is only shown (and rendered) on wide windows */
const PREVIEW_MIN_WIDTH = 1600
const PREVIEW_MEDIA_QUERY = `@media (min-width:${PREVIEW_MIN_WIDTH}px)`

export const App = () => {
	const translations = useTranslations()
	const { translations: i18n } = translations

	const [devMode, setDevMode] = useState<boolean>(false)
	const [showSettings, setShowSettings] = useState<boolean>(false)
	const [settings, setSettings] = useState<Settings | null>(null)
	const { images, reload: reloadImages } = useHeaderImages()
	const showPreview = useMediaQuery(PREVIEW_MEDIA_QUERY)

	const [recipient, setRecipient] = useLocalStorage<Recipient>('recipient', {
		salutation: null,
		firstName: '',
		lastName: '',
		street: '',
		zipcode: '',
		city: '',
	})
	const [details, setDetails] = useLocalStorage<Details>('details', {
		documentType: 'invoice',
		customerNo: '',
		invoiceNo: '',
		orderNo: '',
		date: '',
		servicePeriodStart: '',
		servicePeriodEnd: '',
	})
	const [lineItems, setLineItems] = useLocalStorage<Array<LineItem>>('lineItems', [])

	const updateSettings = (cb: ((existing: Settings) => Settings) | Settings) => {
		setSettings(existing => {
			if (typeof cb === 'function') {
				return existing === null ? existing : cb(existing)
			}
			return cb
		})
	}

	const handleShowSettings = (show: boolean) => {
		setShowSettings(show)
		// The letterhead images may have been changed in the settings
		if (!show) {
			reloadImages()
		}
	}

	const pdfData = useMemo<PdfData | null>(
		() => (settings && images ? { recipient, details, lineItems, settings, images } : null),
		[recipient, details, lineItems, settings, images],
	)

	async function fetchSettings() {
		const fetchedSettings = (await window.electronAPI.storeGet('settings')) as Settings
		setSettings(fetchedSettings)
		const fetchedDevMode = (await window.electronAPI.storeGet('devMode')) as boolean
		setDevMode(fetchedDevMode)
	}

	useEffect(() => {
		if (settings === null) {
			fetchSettings()
		}
	})

	useEffect(() => {
		if (settings) {
			window.electronAPI.storeSet('settings', settings)
		}
	}, [settings])

	const fillDummyData = () => {
		setRecipient(getRandomRecipient(translations.language))
		setDetails(getRandomDetails(details.documentType))
		setLineItems(getRandomItems(translations.language))
	}

	const handleH1Click = () => {
		if (recipient.firstName === 'dev' && recipient.lastName === 'admin') {
			window.electronAPI.storeSet('devMode', !devMode)
			setDevMode(!devMode)
		}
	}

	const getExportFileName = () => {
		let result = details.documentType === 'invoice' ? i18n.invoice : i18n.deliveryNote
		if (details.invoiceNo) {
			result += '-' + details.invoiceNo
		}

		return result + '.pdf'
	}

	const exportPdf = async () => {
		if (!pdfData) return
		const url = URL.createObjectURL(await renderPdf(pdfData, translations))
		const link = document.createElement('a')
		link.href = url
		link.download = getExportFileName()
		link.click()
		setTimeout(() => URL.revokeObjectURL(url), 1000)
	}

	return (
		<>
			{showSettings && settings && (
				<SettingsForm {...{ settings }} setSettings={updateSettings} setShowSettings={handleShowSettings} />
			)}
			<Box sx={{ position: 'fixed', top: '10px', right: '10px' }}>
				{devMode && (
					<Tooltip title="Auto-fill with dummy data">
						<Button onClick={fillDummyData}>
							<AutoAwesomeIcon />
						</Button>
					</Tooltip>
				)}
				{!showPreview && (
					<Tooltip title={i18n.previewHidden.replace('{width}', String(PREVIEW_MIN_WIDTH))}>
						{/* Not a button, it only explains why there is no preview. Sized like the buttons next to it. */}
						<Box
							component="span"
							role="img"
							aria-label={i18n.previewHidden.replace('{width}', String(PREVIEW_MIN_WIDTH))}
							sx={{
								display: 'inline-flex',
								justifyContent: 'center',
								verticalAlign: 'middle',
								minWidth: '64px',
								py: '6px',
								color: 'warning.main',
							}}
						>
							<WarningAmberIcon />
						</Box>
					</Tooltip>
				)}
				{pdfData && (
					<Tooltip title={i18n.exportPdf}>
						<Button onClick={exportPdf}>
							<PictureAsPdfOutlinedIcon />
						</Button>
					</Tooltip>
				)}
				<Tooltip title={i18n.settings.header}>
					<Button onClick={() => setShowSettings(true)}>
						<SettingsIcon />
					</Button>
				</Tooltip>
			</Box>
			<Typography variant="h1" onClick={handleH1Click} sx={{ mb: '2rem' }}>
				{details.documentType === 'invoice' ? i18n.invoice : i18n.deliveryNote}
			</Typography>

			<Box
				component="main"
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
					[PREVIEW_MEDIA_QUERY]: { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
					gap: '2rem',
				}}
			>
				{/* Own rows, so the preview's height does not stretch them */}
				<Box
					sx={{
						gridColumn: showPreview ? '1 / 3' : '1 / -1',
						display: 'grid',
						gridTemplateColumns: 'subgrid',
						alignContent: 'start',
						gap: '2rem',
					}}
				>
					<Paper elevation={8} component="section">
						<Typography variant="h5" component="h2" gutterBottom>
							{i18n.sections.recipient}
						</Typography>
						<RecipientForm {...{ recipient, setRecipient, devMode }} />
					</Paper>
					<Paper elevation={8} component="section">
						<Typography variant="h5" component="h2" gutterBottom>
							{i18n.sections.details}
						</Typography>
						<DetailsForm {...{ details, setDetails, devMode }} />
					</Paper>
					<Paper elevation={8} component="section" sx={{ gridColumn: '1 / -1' }}>
						<Typography variant="h5" component="h2" gutterBottom>
							{i18n.sections.lineItems}
						</Typography>
						<LineItemsForm {...{ lineItems, setLineItems, devMode }} />
					</Paper>
				</Box>
				{showPreview && pdfData && (
					<Paper
						elevation={8}
						component="section"
						sx={{
							gridColumn: 3,
							// Only as tall as the PDF, not the forms next to it
							alignSelf: 'start',
							// Stays in view while scrolling through long lists of line items
							position: 'sticky',
							top: '2rem',
						}}
					>
						<Typography variant="h5" component="h2" gutterBottom>
							{i18n.sections.preview}
						</Typography>
						<PdfPreview data={pdfData} />
					</Paper>
				)}
			</Box>
		</>
	)
}
