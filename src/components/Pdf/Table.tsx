import React from 'react'

import { Text, View } from '@react-pdf/renderer'
import { Style } from '@react-pdf/types/style'

import { useTranslations } from '../../context/TranslationsContext'
import type { LineItem } from '../../types'
import { formatCents, getLineItemCents, roundHalfAwayFromZero } from '../../util/money'
import { getTaxAmount } from '../../util/tax'

interface TableProps {
	lineItems: Array<LineItem>
	showAmounts: boolean
}

export const Table = ({ lineItems, showAmounts }: TableProps) => {
	const { translations: i18n } = useTranslations()

	const styles: { [key: string]: Style } = {
		table: {},
		tableHeader: {
			fontWeight: 'bold',
		},
		tableRow: {
			display: 'flex',
			flexDirection: 'row',
		},
		tableRowOdd: {
			display: 'flex',
			flexDirection: 'row',
			backgroundColor: 'lightgrey',
		},
		itemNo: {
			width: '50px',
		},
		title: {
			flexGrow: 1,
		},
		quantity: {
			width: '75px',
		},
		unitPrice: {
			width: '75px',
		},
		amount: {
			textAlign: 'right',
			width: '75px',
		},
		total: {
			fontWeight: 'bold',
		},
	}

	// Amounts are in whole cents. The total adds up the rounded line amounts, so it matches the printed lines.
	const totalCents = lineItems.reduce((total, item) => total + getLineItemCents(item), 0)

	const vatClasses = lineItems //
		.map(item => item.vat)
		.filter((value): value is number => !!value)
		.filter((value, index, self) => self.indexOf(value) === index)

	const vatLines = vatClasses //
		.map(vatClass => {
			const grossCents = lineItems //
				.filter(item => item.vat === vatClass)
				.reduce((total, item) => total + getLineItemCents(item), 0)
			return {
				percent: vatClass,
				amountCents: roundHalfAwayFromZero(getTaxAmount(grossCents, vatClass)),
			}
		})

	return (
		<View style={styles.table}>
			<View style={{ ...styles.tableRow, ...styles.tableHeader }}>
				<View style={styles.itemNo}>
					<Text>{i18n.lineItems.itemNo}</Text>
				</View>
				<View style={styles.title}>
					<Text>{i18n.lineItems.title}</Text>
				</View>
				<View style={styles.quantity}>
					<Text>{i18n.lineItems.quantity}</Text>
				</View>
				{showAmounts && (
					<>
						<View style={styles.unitPrice}>
							<Text>{i18n.lineItems.unitPrice}</Text>
						</View>
						<View style={styles.amount}>
							<Text>{i18n.lineItems.amount}</Text>
						</View>
					</>
				)}
			</View>
			{lineItems.map((item, index) => (
				// Line items have no id, and the rows hold no state, so the position is a sufficient key
				// eslint-disable-next-line @eslint-react/no-array-index-key
				<View key={index} style={index % 2 === 0 ? styles.tableRowOdd : styles.tableRow}>
					<View style={styles.itemNo}>
						<Text>{index + 1}</Text>
					</View>
					<View style={styles.title}>
						<Text>{item.title}</Text>
					</View>
					<View style={styles.quantity}>
						<Text>{item.quantity}</Text>
					</View>
					{showAmounts && (
						<>
							<View style={styles.unitPrice}>
								<Text>{item.unitPrice.toFixed(2)} €</Text>
							</View>
							<View style={styles.amount}>
								<Text>{formatCents(getLineItemCents(item))} €</Text>
							</View>
						</>
					)}
				</View>
			))}
			{showAmounts && (
				<>
					<View style={styles.tableRow}>
						<Text> </Text>
					</View>
					<View style={{ ...styles.tableRow, ...styles.total }}>
						<View style={styles.title}>
							<Text> </Text>
						</View>
						<View style={styles.unitPrice}>
							<Text>{i18n.lineItems.total}:</Text>
						</View>
						<View style={styles.amount}>
							<Text>{formatCents(totalCents)} €</Text>
						</View>
					</View>
					{vatLines.map(vatLine => (
						<View key={vatLine.percent} style={{ ...styles.tableRow }}>
							<View style={styles.title}>
								<Text> </Text>
							</View>
							<View style={styles.unitPrice}>
								<Text>{i18n.lineItems.vatIncluded.replace('{percent}', String(vatLine.percent))}:</Text>
							</View>
							<View style={styles.amount}>
								<Text>{formatCents(vatLine.amountCents)} €</Text>
							</View>
						</View>
					))}
				</>
			)}
		</View>
	)
}
