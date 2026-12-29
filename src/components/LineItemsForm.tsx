import React, { FormEvent, useRef, useState } from 'react'

import {
	AddCircle,
	ArrowCircleDown,
	ArrowCircleUp,
	AutoAwesome as AutoAwesomeIcon,
	RemoveCircle,
} from '@mui/icons-material'
import { Box, Button, Fab, Table, TableBody, TableCell, TableHead, TableRow, TextField, Tooltip } from '@mui/material'

import { useTranslations } from '../context/TranslationsContext'
import { getRandomItems } from '../demoData/items'
import type { LineItem } from '../types'
import { formatCents, getLineItemCents } from '../util/money'

interface LineItemsFormProps {
	lineItems: Array<LineItem>
	setLineItems: (cb: ((existing: Array<LineItem>) => Array<LineItem>) | Array<LineItem>) => void
	devMode?: boolean
}

const numberColumnWidth = { xs: '7em', md: '10em' }

export const LineItemsForm = function ({ lineItems, setLineItems, devMode }: LineItemsFormProps) {
	const { translations: i18n, language } = useTranslations()

	const [dataComplete, setDataComplete] = useState(false)
	const titleRef = useRef<HTMLInputElement>(null)
	const quantityRef = useRef<HTMLInputElement>(null)
	const unitPriceRef = useRef<HTMLInputElement>(null)
	const vatRef = useRef<HTMLInputElement>(null)

	const addLineItem = () => {
		const titleInput = titleRef.current
		const quantityInput = quantityRef.current
		const unitPriceInput = unitPriceRef.current
		const vatInput = vatRef.current
		if (!titleInput || !quantityInput || !unitPriceInput || !vatInput) return

		const newItem = {
			title: titleInput.value,
			quantity: parseFloat(quantityInput.value),
			unitPrice: parseFloat(unitPriceInput.value),
			vat: vatInput.value === '' ? null : parseFloat(vatInput.value),
		}

		setLineItems((existing: Array<LineItem>) => [...existing, newItem])

		titleInput.value = ''
		quantityInput.value = ''
		unitPriceInput.value = ''
		vatInput.value = ''
		onInputChange()
	}

	const removeLineItem = (index: number) => {
		setLineItems((existing: Array<LineItem>) => existing.filter((item, i) => i !== index))
	}

	const moveLineItem = (from: number, to: number) => {
		setLineItems((existing: Array<LineItem>) => {
			if (to < 0 || to >= existing.length) return existing
			const items = [...existing]
			const [item] = items.splice(from, 1)
			items.splice(to, 0, item)
			return items
		})
	}

	const onInputChange = () => {
		const titleInput = titleRef.current
		const quantityInput = quantityRef.current
		const unitPriceInput = unitPriceRef.current
		setDataComplete(
			Boolean(
				titleInput &&
					quantityInput &&
					unitPriceInput &&
					titleInput.value !== '' &&
					quantityInput.value !== '' &&
					unitPriceInput.value !== '',
			),
		)
	}

	const fillDummyData = () => {
		setLineItems(getRandomItems(language))
	}

	return (
		<>
			<Box sx={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
				<Box sx={{ position: 'absolute', top: '0px', right: '0px', zIndex: 1 }}>
					{devMode && (
						<Tooltip title="Auto-fill with dummy data">
							<Button onClick={fillDummyData}>
								<AutoAwesomeIcon />
							</Button>
						</Tooltip>
					)}
				</Box>
				<form
					onSubmit={(e: FormEvent<HTMLFormElement>) => {
						e.preventDefault()
						dataComplete && addLineItem()
					}}
				>
					<Box sx={{ overflowX: 'auto' }}>
						<Table>
							<TableHead>
								<TableRow>
									<TableCell>{i18n.lineItems.itemNo}</TableCell>
									<TableCell sx={{ minWidth: '10em' }}>{i18n.lineItems.title}</TableCell>
									<TableCell sx={{ width: numberColumnWidth }}>{i18n.lineItems.quantity}</TableCell>
									<TableCell sx={{ width: numberColumnWidth }}>{i18n.lineItems.unitPrice}</TableCell>
									<TableCell sx={{ width: numberColumnWidth }}>{i18n.lineItems.vat}</TableCell>
									<TableCell sx={{ width: numberColumnWidth }}>{i18n.lineItems.amount}</TableCell>
									<TableCell></TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{lineItems.map((item, index) => (
									// Line items have no id, and the rows hold no state, so the position is a sufficient key
									// eslint-disable-next-line @eslint-react/no-array-index-key
									<TableRow key={index}>
										<TableCell>{index + 1}</TableCell>
										<TableCell>{item.title}</TableCell>
										<TableCell>{item.quantity}</TableCell>
										<TableCell>{item.unitPrice.toFixed(2)}</TableCell>
										<TableCell>{item.vat ?? '-'}</TableCell>
										<TableCell>{formatCents(getLineItemCents(item))}</TableCell>
										<TableCell>
											<Box sx={{ display: 'flex', gap: '5px' }}>
												<Tooltip title={i18n.lineItems.moveUp}>
													<span>
														<Fab
															onClick={() => moveLineItem(index, index - 1)}
															size="small"
															disabled={index === 0}
															aria-label={i18n.lineItems.moveUp}
														>
															<ArrowCircleUp />
														</Fab>
													</span>
												</Tooltip>
												<Tooltip title={i18n.lineItems.moveDown}>
													<span>
														<Fab
															onClick={() => moveLineItem(index, index + 1)}
															size="small"
															disabled={index === lineItems.length - 1}
															aria-label={i18n.lineItems.moveDown}
														>
															<ArrowCircleDown />
														</Fab>
													</span>
												</Tooltip>
												<Fab onClick={() => removeLineItem(index)} size="small">
													<RemoveCircle />
												</Fab>
											</Box>
										</TableCell>
									</TableRow>
								))}
								<TableRow>
									<TableCell></TableCell>
									<TableCell>
										<TextField sx={{ width: '100%' }} onChange={onInputChange} inputRef={titleRef} />
									</TableCell>
									<TableCell>
										<TextField onChange={onInputChange} inputRef={quantityRef} type="number" />
									</TableCell>
									<TableCell>
										<TextField onChange={onInputChange} inputRef={unitPriceRef} type="number" />
									</TableCell>
									<TableCell>
										<TextField onChange={onInputChange} inputRef={vatRef} type="number" />
									</TableCell>
									<TableCell></TableCell>
									<TableCell>
										<Fab onClick={addLineItem} size="small" disabled={!dataComplete}>
											<AddCircle />
										</Fab>
									</TableCell>
								</TableRow>
							</TableBody>
						</Table>
					</Box>
				</form>
			</Box>
		</>
	)
}
