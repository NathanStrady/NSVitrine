'use client'

import * as React from 'react'

import { HeroUIProvider} from "@heroui/react";
import {createContext, PropsWithChildren, useContext, useEffect, useMemo, useState} from "react";
import {useRouter} from "next/navigation";
import {CURRENT_LANG, getContent, isSupportedLang, type Lang} from "@/content";

type LanguageContextValue = {
    lang: Lang
    setLang: (lang: Lang) => void
    content: ReturnType<typeof getContent>
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export const useLanguage = () => {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error("useLanguage must be used within MainProvider")
    }
    return context
}

export default function MainProvider({children}: PropsWithChildren) {
    const router = useRouter()
    const [lang, setLang] = useState<Lang>(CURRENT_LANG)

    useEffect(() => {
        const storedLang = window.localStorage.getItem("portfolio-language")
        if (isSupportedLang(storedLang)) setLang(storedLang)
    }, [])

    useEffect(() => {
        const dictionary = getContent(lang)
        window.localStorage.setItem("portfolio-language", lang)
        document.documentElement.lang = lang
        document.title = dictionary.meta.title
        const description = document.querySelector('meta[name="description"]')
        description?.setAttribute("content", dictionary.meta.description)
        document.querySelector('meta[property="og:title"]')?.setAttribute("content", dictionary.meta.title)
        document.querySelector('meta[property="og:description"]')?.setAttribute("content", dictionary.meta.description)
        document.querySelector('meta[property="og:locale"]')?.setAttribute("content", lang === "fr" ? "fr_FR" : "en_US")
        document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", dictionary.meta.title)
        document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", dictionary.meta.description)
    }, [lang])

    const languageContext = useMemo(
        () => ({lang, setLang, content: getContent(lang)}),
        [lang],
    )

    return <LanguageContext.Provider value={languageContext}>
        <HeroUIProvider navigate={router.push}>
            {children}
        </HeroUIProvider>
    </LanguageContext.Provider>;
}