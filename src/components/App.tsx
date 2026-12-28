import React, { useEffect, useState } from 'react'

import {
	AutoAwesome as AutoAwesomeIcon,
	PictureAsPdfOutlined as PictureAsPdfOutlinedIcon,
	Settings as SettingsIcon,
} from '@mui/icons-material'
import { Box, Button, Paper, Tooltip, Typography } from '@mui/material'
import { PDFDownloadLink } from '@react-pdf/renderer'
import { useLocalStorage } from '@uidotdev/usehooks'

import { TranslationsProvider, useTranslations } from '../context/TranslationsContext'
import { getRandomDetails } from '../demoData/details'
import { getRandomItems } from '../demoData/items'
import { getRandomRecipient } from '../demoData/recipients'
import type { Details, LineItem, Recipient, Settings } from '../types'
import { DetailsForm } from './DetailsForm'
import { LineItemsForm } from './LineItemsForm'
import { Pdf } from './Pdf/Pdf'
import { RecipientForm } from './RecipientForm'
import { SettingsModal as SettingsForm } from './Settings/SettingsModal'

export const App = () => {
	const { translations: i18n } = useTranslations()

	const [devMode, setDevMode] = useState<boolean>(false)
	const [showPdfButton, setShowPdfButton] = useState<boolean>(true)
	const [showSettings, setShowSettings] = useState<boolean>(false)
	const [settings, _setSettings] = useState<Settings | null>(null)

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
	const [lineItems, _setLineItems] = useLocalStorage<Array<LineItem>>('lineItems', [])

	// Workaround for a bug in react-pdf that causes the App to crash when an item is removed from an array
	// see https://github.com/diegomura/react-pdf/issues/2978
	const setLineItems = (cb: ((existing: Array<LineItem>) => Array<LineItem>) | Array<LineItem>) => {
		_setLineItems(cb)
		setShowPdfButton(false)
	}

	const setSettings = (cb: ((existing: Settings) => Settings) | Settings) => {
		_setSettings(existing => {
			if (typeof cb === 'function') {
				return existing === null ? existing : cb(existing)
			}
			return cb
		})
		setShowPdfButton(false)
	}

	useEffect(() => {
		setShowPdfButton(true)
	}, [lineItems, settings])

	// --- End of workaround ---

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
		setRecipient(getRandomRecipient())
		setDetails(getRandomDetails(details.documentType))
		setLineItems(getRandomItems())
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

	return (
		<>
			{showSettings && settings && <SettingsForm {...{ settings, setSettings, setShowSettings }} />}
			<Box sx={{ position: 'fixed', top: '10px', right: '10px' }}>
				{devMode && (
					<Tooltip title="Auto-fill with dummy data">
						<Button onClick={fillDummyData}>
							<AutoAwesomeIcon />
						</Button>
					</Tooltip>
				)}
				{settings && showPdfButton && (
					<PDFDownloadLink
						document={
							<TranslationsProvider>
								<Pdf {...{ recipient, details, lineItems, settings }} />
							</TranslationsProvider>
						}
						fileName={getExportFileName()}
					>
						{({ loading }) =>
							loading ? (
								''
							) : (
								<Tooltip title={i18n.exportPdf}>
									<Button>
										<PictureAsPdfOutlinedIcon />
									</Button>
								</Tooltip>
							)
						}
					</PDFDownloadLink>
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
		</>
	)
}
