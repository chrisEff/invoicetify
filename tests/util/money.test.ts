import { describe, expect, it } from 'vitest'

import type { LineItem } from '../../src/types'
import { formatCents, getLineItemCents, roundHalfAwayFromZero } from '../../src/util/money'

const lineItem = (quantity: number, unitPrice: number): LineItem => ({ title: 'Item', quantity, unitPrice, vat: 19 })

describe(roundHalfAwayFromZero, () => {
	it.each([
		[2.4, 2],
		[2.5, 3],
		[2.6, 3],
		[-2.4, -2],
		[-2.5, -3],
		[-2.6, -3],
	])('rounds %s to %s', (value, expected) => {
		expect(roundHalfAwayFromZero(value)).toBe(expected)
	})

	it('ignores the error binary floating point adds to decimal amounts', () => {
		// Exactly 4747.5 in decimal, but 4747.499999999999 in binary
		expect(roundHalfAwayFromZero(2.5 * 18.99 * 100)).toBe(4748)
	})
})

describe(getLineItemCents, () => {
	it('multiplies quantity and unit price, in whole cents', () => {
		expect(getLineItemCents(lineItem(3, 9.95))).toBe(2985)
	})

	it.each([
		[1.5, 16.99, 2549],
		[2.5, 18.99, 4748],
		[1.005, 1, 101],
		[0.5, 12.35, 618],
	])('rounds %s × %s up to %s cents', (quantity, unitPrice, expected) => {
		expect(getLineItemCents(lineItem(quantity, unitPrice))).toBe(expected)
	})

	it('rounds discounts away from zero', () => {
		expect(getLineItemCents(lineItem(1.5, -16.99))).toBe(-2549)
	})

	it('keeps unit prices with more than two decimals', () => {
		expect(getLineItemCents(lineItem(10, 1.799))).toBe(1799)
	})

	it('handles large amounts', () => {
		expect(getLineItemCents(lineItem(1_000_000, 999.99))).toBe(99_999_000_000)
	})

	it('matches exact integer math for every unit price up to 100.00', () => {
		const mismatches: Array<string> = []
		for (const hundredths of [25, 50, 75, 150, 250, 750]) {
			for (let cents = 1; cents <= 10_000; cents++) {
				// Unit price in cents times quantity in hundredths, rounded half up, with integers only
				const expected = Math.floor((cents * hundredths + 50) / 100)
				const actual = getLineItemCents(lineItem(hundredths / 100, cents / 100))
				if (actual !== expected) {
					mismatches.push(`${hundredths / 100} × ${cents / 100}: ${actual} cents, expected ${expected}`)
				}
			}
		}
		expect(mismatches).toEqual([])
	})
})

describe(formatCents, () => {
	it.each([
		[2549, '25.49'],
		[5, '0.05'],
		[-5, '-0.05'],
		[0, '0.00'],
		[99_999_000_000, '999990000.00'],
	])('formats %s cents as %s', (cents, expected) => {
		expect(formatCents(cents)).toBe(expected)
	})

	it('prints an amount that rounds to zero as 0.00, not -0.00', () => {
		expect(formatCents(getLineItemCents(lineItem(1, -0.004)))).toBe('0.00')
	})
})
