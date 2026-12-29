import { LineItem } from '../types'
import { getRandomNumber } from '../util/getRandomNumber'

const itemsEN: Array<LineItem> = [
	{
		title: 'T-Shirt, size M, color blue',
		quantity: 1,
		unitPrice: 19.9,
		vat: 19,
	},
	{
		title: 'Sweater, size M, color orange',
		quantity: 1,
		unitPrice: 49.9,
		vat: 19,
	},
	{
		title: 'Jeans, size 32/30, color black',
		quantity: 1,
		unitPrice: 99.9,
		vat: 19,
	},
	{
		title: 'Socks, size 43-46, color white',
		quantity: 1,
		unitPrice: 5.99,
		vat: 19,
	},
]

const itemsDE: Array<LineItem> = [
	{
		title: 'T-Shirt, Größe M, Farbe Blau',
		quantity: 1,
		unitPrice: 19.9,
		vat: 19,
	},
	{
		title: 'Pullover, Größe M, Farbe Orange',
		quantity: 1,
		unitPrice: 49.9,
		vat: 19,
	},
	{
		title: 'Jeans, Größe 32/30, Farbe Schwarz',
		quantity: 1,
		unitPrice: 99.9,
		vat: 19,
	},
	{
		title: 'Socken, Größe 43-46, Farbe Weiß',
		quantity: 1,
		unitPrice: 5.99,
		vat: 19,
	},
]

const itemsByLanguage: Record<string, Array<LineItem>> = {
	en: itemsEN,
	de: itemsDE,
}

export const getRandomItems = (language: string): Array<LineItem> => {
	const items = itemsByLanguage[language] ?? itemsEN
	const count = getRandomNumber(1, items.length)

	return [...items]
		.sort(() => Math.random() - 0.5)
		.slice(0, count)
		.map(item => ({ ...item }))
}
