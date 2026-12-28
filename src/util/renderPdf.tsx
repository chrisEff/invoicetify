import React from 'react'

import { pdf } from '@react-pdf/renderer'

import { Pdf } from '../components/Pdf/Pdf'
import { TranslationsContext, TranslationsContextInterface } from '../context/TranslationsContext'
import type { Details, HeaderImages, LineItem, Recipient, Settings } from '../types'

export interface PdfData {
	recipient: Recipient
	details: Details
	lineItems: Array<LineItem>
	settings: Settings
	images: HeaderImages
}

/**
 * Renders the invoice into a PDF blob.
 *
 * Every call mounts a fresh react-pdf document and renders it once. This is why
 * everything the document shows must be passed in here: async loading inside the
 * document (e.g. in a useEffect) would finish only after the blob was rendered.
 * It also avoids the crash when an item is removed from an array, which happens when
 * react-pdf updates an existing document (https://github.com/diegomura/react-pdf/issues/2978).
 */
export const renderPdf = (data: PdfData, translations: TranslationsContextInterface): Promise<Blob> =>
	pdf(
		<TranslationsContext.Provider value={translations}>
			<Pdf {...data} />
		</TranslationsContext.Provider>,
	).toBlob()
