export type Salutation = 'dearMr' | 'dearMs' | 'dearSirOrMadam'

export interface Recipient {
	salutation: Salutation | null
	firstName: string
	lastName: string
	street: string
	zipcode: string
	city: string
}

export type DocumentType = 'invoice' | 'deliveryNote'

export interface Details {
	documentType: DocumentType
	customerNo: string
	invoiceNo: string
	orderNo: string
	date: string
	servicePeriodStart: string
	servicePeriodEnd: string
}

export interface LineItem {
	title: string
	quantity: number
	unitPrice: number
	/** VAT rate in percent, or null if none was entered */
	vat: number | null
}

export type FontFamily = 'OpenSans' | 'Roboto' | 'RobotoMono' | 'RobotoSerif'

export interface Settings {
	language: string
	fontFamily: FontFamily
	fontSize: number
	padding: {
		left: number
		right: number
		top: number
		bottom: number
	}
	senderAddress: string
	contactDetails: string
	introductoryText: string
	closingText: string
	footer: Array<string>
}

/** The letterhead images as data URIs (PNG or JPEG), or null if none was uploaded */
export interface HeaderImages {
	left: string | null
	right: string | null
}
