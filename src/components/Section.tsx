import React, { PropsWithChildren } from 'react'

import { Box, Typography } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'

interface SectionProps extends PropsWithChildren {
	title: string
	sx?: SxProps<Theme>
}

/** Space between the outline's left corner and the title's notch */
const NOTCH_OFFSET = '1rem'
/** Space between the title and the ends of its notch */
const NOTCH_PADDING = '0.5rem'

/**
 * A section whose title sits in a notch of its outline, like the label of an outlined input.
 * The notch is cut by a hidden copy of the title in a legend, as MUI does it for its inputs.
 */
export const Section = ({ title, sx, children }: SectionProps) => (
	<Box
		component="section"
		sx={[{ position: 'relative', p: '2rem', pt: '2.75rem' }, ...(Array.isArray(sx) ? sx : [sx])]}
	>
		<Box
			component="fieldset"
			aria-hidden
			sx={theme => ({
				position: 'absolute',
				inset: 0,
				m: 0,
				px: NOTCH_OFFSET,
				py: 0,
				minWidth: 0,
				pointerEvents: 'none',
				border: '1px solid',
				// The colour of the outlined inputs' outline
				borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.23)' : 'rgba(0, 0, 0, 0.23)',
				borderRadius: 2,
			})}
		>
			<Typography component="legend" variant="h5" sx={{ px: NOTCH_PADDING, visibility: 'hidden' }}>
				{title}
			</Typography>
		</Box>
		<Typography
			variant="h5"
			component="h2"
			sx={{ position: 'absolute', top: 0, left: `calc(${NOTCH_OFFSET} + ${NOTCH_PADDING})` }}
		>
			{title}
		</Typography>
		{children}
	</Box>
)
