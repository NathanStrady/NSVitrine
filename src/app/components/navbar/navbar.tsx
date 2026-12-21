'use client'

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {usePathname} from "next/navigation";
import {useLanguage} from "@/contexts/MainProvider";

export const Navbar = () => {
    const pathname = usePathname();
    const [activeSection, setActiveSection] = useState("Home");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isOverDarkSection, setIsOverDarkSection] = useState(
        pathname === "/" || pathname === "/autres-projets",
    );
    const {content, lang, setLang} = useLanguage();
    const navItems = useMemo(() => [
        { name: content.ui.navigation.home, id: "Home" },
        { name: content.ui.navigation.projects, id: "Projets" },
        { name: content.ui.navigation.pathway, id: "Parcours" },
        { name: content.ui.navigation.about, id: "About" },
    ], [content.ui.navigation]);
    const toggleLanguage = () => {
        setIsMobileMenuOpen(false);
        setLang(lang === "fr" ? "en" : "fr");
    };

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

    useEffect(() => {
        const targetSection = sessionStorage.getItem("targetSection");
        if (!targetSection) return;

        sessionStorage.removeItem("targetSection");
        const section = document.getElementById(targetSection);
        if (section) {
            setTimeout(() => section.scrollIntoView({ behavior: "smooth" }), 100);
        }
    }, []);

    useEffect(() => {
        if (!isMobileMenuOpen) return;

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsMobileMenuOpen(false);
        };

        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [isMobileMenuOpen]);

    useEffect(() => {
        if (window.location.pathname !== "/") return;

        const sectionIds = ["Home", "Projets", "Parcours", "About"];
        let frame: number | null = null;

        const updateActiveSection = () => {
            if (frame !== null) return;

            frame = window.requestAnimationFrame(() => {
                frame = null;
                const marker = window.innerHeight * 0.3;
                let currentSection = sectionIds[0];

                for (const sectionId of sectionIds) {
                    const section = document.getElementById(sectionId);
                    if (section && section.getBoundingClientRect().top <= marker) {
                        currentSection = sectionId;
                    }
                }

                setActiveSection((active) => active === currentSection ? active : currentSection);
            });
        };

        updateActiveSection();
        window.addEventListener("scroll", updateActiveSection, {passive: true});
        window.addEventListener("resize", updateActiveSection);

        return () => {
            window.removeEventListener("scroll", updateActiveSection);
            window.removeEventListener("resize", updateActiveSection);
            if (frame !== null) window.cancelAnimationFrame(frame);
        };
    }, [pathname]);

    useEffect(() => {
        const darkSections = document.querySelectorAll("[data-nav-theme='dark']");
        const intersectingSections = new Set<Element>();
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) intersectingSections.add(entry.target);
                else intersectingSections.delete(entry.target);
            });
            setIsOverDarkSection(intersectingSections.size > 0);
        }, {rootMargin: "-72px 0px 0px 0px"});

        darkSections.forEach((section) => observer.observe(section));
        if (darkSections.length === 0) setIsOverDarkSection(false);

        return () => observer.disconnect();
    }, [pathname]);

    const scrollToSection = useCallback((sectionId: string) => {
        setIsMobileMenuOpen(false);

        if (window.location.pathname !== "/") {
            sessionStorage.setItem("targetSection", sectionId);
            window.location.href = "/";
            return;
        }
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, []);

    const itemClass = (id: string) =>
        `nav-link cursor-pointer rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
            pathname === "/" && activeSection === id
                ? "nav-link-active font-semibold"
                : "text-[var(--muted)] hover:text-foreground"
        }`;

    return (
        <div className={`site-nav fixed inset-x-0 top-0 z-50 border-b border-[var(--line)]${isOverDarkSection ? " site-nav-over-dark-section" : ""}`}>
            <nav aria-label={content.ui.navigation.navigationLabel} className="mx-auto flex max-w-screen-xl items-center justify-between px-5 py-4 md:px-10 lg:px-12">
                <Link href="/" className="flex items-center gap-3 text-lg font-bold tracking-wide md:text-xl">
                    <span>Nathan Strady</span>
                </Link>
                <div className="ml-auto flex items-center gap-2 lg:hidden">
                    <button
                        className="language-toggle"
                        onClick={toggleLanguage}
                        type="button"
                        aria-label={`${content.ui.navigation.languageLabel}: ${lang === "fr" ? "English" : "Français"}`}
                    >
                        {lang === "fr" ? "EN" : "FR"}
                    </button>
                    <button
                        className="relative h-10 w-10 border border-[var(--line)] text-foreground transition-colors hover:border-primary/50"
                        onClick={toggleMobileMenu}
                        type="button"
                        aria-controls="mobile-navigation"
                        aria-label={isMobileMenuOpen ? content.ui.navigation.closeMenu : content.ui.navigation.openMenu}
                        aria-expanded={isMobileMenuOpen}
                    >
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d={isMobileMenuOpen ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </span>
                    </button>
                </div>

                <div className="lg:hidden">
                    <ul
                        id="mobile-navigation"
                        aria-hidden={!isMobileMenuOpen}
                        inert={!isMobileMenuOpen}
                        className={`site-nav-menu absolute left-0 top-full flex w-full flex-col items-center border-b border-[var(--line)] py-2 transition-all duration-200 ${
                            isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 pointer-events-none opacity-0"
                        }`}
                    >
                        {navItems.map((item) => (
                            <li key={item.id} className="py-2">
                                <button onClick={() => scrollToSection(item.id)} className={itemClass(item.id)}>
                                    {item.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="hidden items-center gap-3 lg:flex">
                    <ul className="flex flex-row items-center gap-1">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button onClick={() => scrollToSection(item.id)} className={itemClass(item.id)}>
                                    {item.name}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <button
                        className="language-toggle"
                        onClick={toggleLanguage}
                        type="button"
                        aria-label={`${content.ui.navigation.languageLabel}: ${lang === "fr" ? "English" : "Français"}`}
                    >
                        {lang === "fr" ? "EN" : "FR"}
                    </button>
                </div>
            </nav>
        </div>
    );
};