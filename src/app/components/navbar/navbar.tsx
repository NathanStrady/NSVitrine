'use client'

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {usePathname} from "next/navigation";
import {useLanguage} from "@/contexts/MainProvider";

export const Navbar = () => {
    const [activeSection, setActiveSection] = useState("Home");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const {content, lang, setLang} = useLanguage();
    const navItems = useMemo(() => [
        { name: content.ui.navigation.home, id: "Home" },
        { name: content.ui.navigation.skills, id: "Compétences" },
        { name: content.ui.navigation.pathway, id: "Parcours" },
    ], [content.ui.navigation]);
    const projectsActive = pathname === "/autres-projets"
        || pathname.startsWith("/projets/")
        || (pathname === "/" && activeSection === "Projets");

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

    // Scroll spy
    useEffect(() => {
        if (window.location.pathname !== "/") return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
        );

        ["Home", "Compétences", "Parcours", "Projets"].forEach((sectionId) => {
            const el = document.getElementById(sectionId);
            if (el) observer.observe(el);
        });

        return () => {
            observer.disconnect();
        };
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
        <div className="site-nav fixed inset-x-0 top-0 z-50 border-b border-[var(--line)]">
            <nav className="mx-auto flex max-w-screen-xl items-center justify-between px-5 py-4 md:px-10 lg:px-12">
                <Link href="/" className="flex items-center gap-3 text-sm font-bold tracking-wide md:text-base">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">NS</span>
                    <span>STRADY <span className="text-[var(--muted)]">/ PORTFOLIO</span></span>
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
                        <li className="py-2">
                            <details className="projects-dropdown projects-dropdown-mobile">
                                <summary className={`nav-link rounded-md px-3 py-2 text-sm transition-colors duration-200 ${projectsActive ? "nav-link-active font-semibold" : "text-[var(--muted)] hover:text-foreground"}`}>
                                    {content.ui.navigation.projects}
                                </summary>
                                <div className="projects-dropdown-panel">
                                    <Link href="/#Projets" className="projects-dropdown-link" onClick={(event) => {
                                        setIsMobileMenuOpen(false);
                                        const menu = event.currentTarget.closest("details");
                                        if (menu) menu.open = false;
                                    }}>
                                        {content.ui.sections.featuredProjects}
                                    </Link>
                                    <Link href="/autres-projets" className="projects-dropdown-link" onClick={(event) => {
                                        setIsMobileMenuOpen(false);
                                        const menu = event.currentTarget.closest("details");
                                        if (menu) menu.open = false;
                                    }}>
                                        {content.ui.sections.miscProjects}
                                    </Link>
                                </div>
                            </details>
                        </li>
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
                        <li>
                            <details className="projects-dropdown">
                                <summary className={`nav-link rounded-md px-3 py-2 text-sm transition-colors duration-200 ${projectsActive ? "nav-link-active font-semibold" : "text-[var(--muted)] hover:text-foreground"}`}>
                                    {content.ui.navigation.projects}
                                </summary>
                                <div className="projects-dropdown-panel">
                                    <Link href="/#Projets" className="projects-dropdown-link" onClick={(event) => {
                                        const menu = event.currentTarget.closest("details");
                                        if (menu) menu.open = false;
                                    }}>
                                        {content.ui.sections.featuredProjects}
                                    </Link>
                                    <Link href="/autres-projets" className="projects-dropdown-link" onClick={(event) => {
                                        const menu = event.currentTarget.closest("details");
                                        if (menu) menu.open = false;
                                    }}>
                                        {content.ui.sections.miscProjects}
                                    </Link>
                                </div>
                            </details>
                        </li>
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