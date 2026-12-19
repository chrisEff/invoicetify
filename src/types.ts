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
	vat: number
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
