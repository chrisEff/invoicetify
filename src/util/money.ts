import type { LineItem } from '../types'

/**
 * Rounds to the nearest integer, halves away from zero (commercial rounding).
 *
 * The value is cut to 15 significant digits first. That removes the error binary floating point adds to decimal
 * amounts: 1.5 * 16.99 * 100 is 2548.4999999999995, which Math.round alone would round down to 2548.
 */
export const roundHalfAwayFromZero = (value: number): number => {
	const cleaned = Number(value.toPrecision(15))
	return Math.sign(cleaned) * Math.round(Math.abs(cleaned))
}

/** A line item's amount in whole cents. Totals add up these rounded amounts, so they match the printed lines. */
export const getLineItemCents = (item: LineItem): number => roundHalfAwayFromZero(item.quantity * item.unitPrice * 100)

/** Formats whole cents with two decimals, e.g. 2549 as "25.49". */
export const formatCents = (cents: number): string => (cents / 100).toFixed(2)
