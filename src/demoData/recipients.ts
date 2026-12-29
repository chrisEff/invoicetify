import { Recipient } from '../types'

const recipientsEN: Array<Recipient> = [
	{
		salutation: 'dearMr',
		firstName: 'Clark',
		lastName: 'Kent',
		street: '321 Maple Street',
		zipcode: '67524',
		city: 'Smallville',
	},
	{
		salutation: 'dearMs',
		firstName: 'Lois',
		lastName: 'Lane',
		street: '76 Main Street',
		zipcode: '33866',
		city: 'Metropolis',
	},
	{
		salutation: 'dearSirOrMadam',
		firstName: '',
		lastName: 'LuthorCorp Ltd.',
		street: '478 2nd Street',
		zipcode: '33866',
		city: 'Metropolis',
	},
]

const recipientsDE: Array<Recipient> = [
	{
		salutation: 'dearMr',
		firstName: 'Max',
		lastName: 'Mustermann',
		street: 'Musterstraße 12',
		zipcode: '12345',
		city: 'Musterstadt',
	},
	{
		salutation: 'dearMs',
		firstName: 'Erika',
		lastName: 'Mustermann',
		street: 'Lindenallee 7',
		zipcode: '54321',
		city: 'Beispielhausen',
	},
	{
		salutation: 'dearSirOrMadam',
		firstName: '',
		lastName: 'Musterfirma GmbH',
		street: 'Industriestraße 48',
		zipcode: '12345',
		city: 'Musterstadt',
	},
]

const recipientsByLanguage: Record<string, Array<Recipient>> = {
	en: recipientsEN,
	de: recipientsDE,
}

export const getRandomRecipient = (language: string): Recipient => {
	const recipients = recipientsByLanguage[language] ?? recipientsEN
	return { ...recipients[Math.floor(Math.random() * recipients.length)] }
}
