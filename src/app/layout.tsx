// app/layout.tsx
import type { Metadata } from "next";
import "@/app/assets/styles/globals.css";
import {Navbar} from "@/app/components/navbar/navbar";
import MainProvider from "@/contexts/MainProvider"
import {Oxanium} from "next/font/google"
import Footer from "@/app/components/Footer/Footer";
import {content, CURRENT_LANG} from "@/content"

const display = Oxanium({
    subsets: ["latin"],
    variable: "--font-display",
})

export const metadata: Metadata = {
    title: content.meta.title,
    description: content.meta.description,
};

export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang={CURRENT_LANG}>
        <body
            className={`${display.variable} antialiased dark`}
        >
        <MainProvider>
            <Navbar />
            {children}
            <Footer/>
        </MainProvider>
        </body>
        </html>
    );
}