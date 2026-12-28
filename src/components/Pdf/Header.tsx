import React from 'react'

import { Image, View } from '@react-pdf/renderer'
import { Style } from '@react-pdf/types/style'

import type { HeaderImages } from '../../types'

interface HeaderProps {
	images: HeaderImages
}

export const Header = ({ images: { left: leftImage, right: rightImage } }: HeaderProps) => {
	const styles: { [key: string]: Style } = {
		letterhead: {
			display: 'flex',
			flexDirection: 'row',
			height: '3cm',
		},
		logoContainerLeft: {
			alignItems: 'flex-start',
		},
		logoContainerRight: {
			alignItems: 'flex-end',
			flexGrow: 1,
		},
		logo: {
			height: '3cm',
			objectFit: 'scale-down',
		},
	}

	return (
		<View style={styles.letterhead}>
			{leftImage && (
				<View style={styles.logoContainerLeft}>
					<Image src={'data:image/png;base64,' + leftImage} style={styles.logo} />
				</View>
			)}
			{rightImage && (
				<View style={styles.logoContainerRight}>
					<Image src={'data:image/png;base64,' + rightImage} style={styles.logo} />
				</View>
			)}
		</View>
	)
}
