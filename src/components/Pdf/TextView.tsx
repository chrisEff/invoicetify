import React, { PropsWithChildren } from 'react'

import { Text, View } from '@react-pdf/renderer'

interface TextViewProps {
	emptyLinesBefore?: number
	emitEmptyLinesAfter?: number
}

export const TextView = ({
	children,
	emptyLinesBefore = 0,
	emitEmptyLinesAfter = 0,
}: PropsWithChildren<TextViewProps>) => {
	// The empty lines are identical, so their position is the only possible key
	/* eslint-disable @eslint-react/no-array-index-key */
	return (
		<View>
			{emptyLinesBefore > 0 && Array.from({ length: emptyLinesBefore }).map((_, index) => <Text key={index}> </Text>)}
			<Text>{children}</Text>
			{emitEmptyLinesAfter > 0 &&
				Array.from({ length: emitEmptyLinesAfter }).map((_, index) => <Text key={index}> </Text>)}
		</View>
	)
	/* eslint-enable @eslint-react/no-array-index-key */
}
