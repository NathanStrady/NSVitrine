'use client'

import React from "react"
import Image from "next/image";
import {contact} from "./contactMe"
import {useLanguage} from "@/contexts/MainProvider";

const PHONE_DISPLAY = "06 16 37 62 30"
const PHONE_HREF = "tel:+33616376230"
const EMAIL = "nathan.strady.tra@gmail.com"

const Footer = () => {
    const {content} = useLanguage();
    const t = content.footer;

    return (
        <footer className="site-footer relative w-full overflow-hidden border-t border-[var(--line)]">
            <div className="footer-glow pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full" aria-hidden="true" />
            <div className="relative mx-auto w-full max-w-[1720px] px-5 py-12 md:px-12 md:py-16 2xl:px-20">
                <div className="mb-9">
                    <p className="section-eyebrow mb-2">CONTACT</p>
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
                        {t.title} <span className="text-primary">↗</span>
                    </h2>
                </div>

                <div className="footer-inline-content">
                    <section className="footer-contact-list" aria-label={t.title}>
                        <a href={PHONE_HREF} className="footer-contact-link">
                            <span className="footer-subtitle">{t.phone}</span>
                            <span>{PHONE_DISPLAY}</span>
                        </a>
                        <a href={`mailto:${EMAIL}`} className="footer-contact-link">
                            <span className="footer-subtitle">{t.email}</span>
                            <span className="break-all">{EMAIL}</span>
                        </a>
                    </section>

                    <section className="footer-socials">
                        <h3 className="footer-subtitle">{t.socials}</h3>
                        <div className="flex flex-wrap gap-3">
                            {contact.map((item) => (
                                <a
                                    className="footer-social-link"
                                    href={item.link}
                                    key={item.name}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={item.name}
                                    title={item.name}
                                >
                                    <Image src={item.src} alt="" width={32} height={32} />
                                    <span className="footer-social-name">{item.name}</span>
                                </a>
                            ))}
                        </div>
                    </section>
                </div>

                <hr className="my-9 border-[var(--line)]" />

                <p className="flex flex-wrap justify-center text-sm font-semibold text-[var(--muted)] md:justify-end md:text-base">
                    {t.copyright(new Date().getFullYear())}
                </p>
            </div>
        </footer>
    )
}

export default Footer;