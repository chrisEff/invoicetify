import React, { createContext, PropsWithChildren, use, useEffect, useState } from 'react'

import translationsDE from '../locales/de.json'
import translationsEN from '../locales/en.json'

export interface TranslationsContextInterface {
	language: string
	setLanguage: (language: string) => void
	translations: typeof translationsDE | typeof translationsEN
}

export const TranslationsContext = createContext<TranslationsContextInterface | undefined>(undefined)

export const useTranslations = () => {
	const context = use(TranslationsContext)
	if (context === undefined) {
		throw new Error('useTranslations must be used within TranslationsProvider')
	}

	return context
}

export const TranslationsProvider = ({ children }: PropsWithChildren) => {
	const [language, setLanguage] = useState('en')
	const translations = language === 'de' ? translationsDE : translationsEN

	useEffect(() => {
		async function loadLanguage() {
			const lang = (await window.electronAPI.storeGet('settings.language')) as string
			setLanguage(lang)
		}
		loadLanguage()
	})

	return <TranslationsContext value={{ language, setLanguage, translations }}>{children}</TranslationsContext>
}
