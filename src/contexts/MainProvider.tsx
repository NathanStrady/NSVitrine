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
    const [isClient, setIsClient] = useState(false);
    const [lang, setLang] = useState<Lang>(CURRENT_LANG)

    useEffect(() => {
        const storedLang = window.localStorage.getItem("portfolio-language")
        if (isSupportedLang(storedLang)) setLang(storedLang)
        setIsClient(true)
    }, [])

    useEffect(() => {
        if (!isClient) return

        const dictionary = getContent(lang)
        window.localStorage.setItem("portfolio-language", lang)
        document.documentElement.lang = lang
        document.title = dictionary.meta.title
        const description = document.querySelector('meta[name="description"]')
        description?.setAttribute("content", dictionary.meta.description)
    }, [isClient, lang])

    const languageContext = useMemo(
        () => ({lang, setLang, content: getContent(lang)}),
        [lang],
    )

    if (!isClient) return null;

    return <LanguageContext.Provider value={languageContext}>
        <HeroUIProvider navigate={router.push}>
            {children}
        </HeroUIProvider>
    </LanguageContext.Provider>;
}