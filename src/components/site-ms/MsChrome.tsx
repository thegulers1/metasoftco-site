"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useChatStore } from "@/components/AIChat/useChatStore";
import { trackEvent } from "@/lib/analytics";
import { phase2LocaleFromPath, phase2SiblingPath, phase2Routes } from "@/lib/phase2";
import { msChromeCopy, msClosingFor } from "@/lib/ms-chrome";

/**
 * Locale switch: the static screens map one-to-one, so the sibling href is
 * known at render time. Detail pages declare their sibling as an hreflang
 * alternate; once mounted, the link's href is upgraded to that page so
 * middle-click and Cmd/Ctrl-click land on the equivalent page too.
 */
function useLocaleSwitch(pathname: string | null) {
    const locale = phase2LocaleFromPath(pathname);
    const target = locale === "tr" ? "en" : "tr";
    const fallback = phase2SiblingPath(pathname, locale);
    const [alternate, setAlternate] = useState<{ from: string | null; path: string } | null>(null);

    useEffect(() => {
        const read = () => {
            const href = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${target}"]`)?.getAttribute("href");
            const path = href ? new URL(href, window.location.origin).pathname : null;
            setAlternate((prev) => {
                if (!path) return prev === null ? prev : null;
                return prev?.path === path && prev.from === pathname ? prev : { from: pathname, path };
            });
        };
        read();
        const observer = new MutationObserver(read);
        observer.observe(document.head, { childList: true, subtree: true, attributes: true });
        return () => observer.disconnect();
    }, [pathname, target]);

    const href = alternate && alternate.from === pathname ? alternate.path : fallback;
    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        const live = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${target}"]`)?.getAttribute("href");
        if (!live) return;
        const path = new URL(live, window.location.origin).pathname;
        if (path === href) return;
        event.preventDefault();
        window.location.assign(path);
    };
    return { locale, target, href, onClick };
}

/** Navigation for every page except the homepage, which draws its own. */
export function MsNav() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 24);
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);
    // The menu remembers the page it was opened on, so navigating closes it.
    const [openAt, setOpenAt] = useState<string | null>(null);
    const open = openAt !== null && openAt === pathname;
    const setOpen = (value: boolean | ((current: boolean) => boolean)) => {
        const next = typeof value === "function" ? value(open) : value;
        setOpenAt(next ? pathname : null);
    };
    const sw = useLocaleSwitch(pathname);
    const copy = msChromeCopy(sw.locale);
    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenAt(null);
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open]);

    const active = copy.nav
        .map((item) => item.href)
        .filter((href) => pathname === href || pathname?.startsWith(`${href}/`))
        .sort((a, b) => b.length - a.length)[0];
    const home = phase2Routes[sw.locale].home;
    const contact = phase2Routes[sw.locale].contact;
    const trHref = sw.locale === "tr" ? (pathname ?? "/") : sw.href;
    const enHref = sw.locale === "en" ? (pathname ?? "/en") : sw.href;

    return (
        <>
            <a href="#main-content" className="ms-skip">{copy.skipLink}</a>
            <header className={`ms-nav${scrolled ? " ms-nav--scrolled" : ""}`}>
                <Link href={home} className="ms-nav__logo" aria-label={copy.homeAria} data-cursor={copy.cursor.home}>
                    {/* 400 px copy of blackLogo.png (1803 px, 30 KB): the nav shows it at most 160 px wide. */}
                    <Image src="/blackLogo-nav.webp" alt="MetasoftCo" width={160} height={63} priority unoptimized />
                    <span className="ms-nav__holiday" aria-hidden="true"><span className="ms-nav__hat">❄</span><span className="ms-nav__snowcap">✦</span></span>
                </Link>
                <span className="ms-nav__spacer" />
                <nav className="ms-nav__links" aria-label={copy.navAria}>
                    {copy.nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={item.href === active ? "is-active" : undefined}
                            aria-current={item.href === active ? "page" : undefined}
                            data-cursor={copy.cursor.go}>
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <span className="ms-nav__locale">
                    <a href={trHref} onClick={sw.locale === "tr" ? undefined : sw.onClick} className={sw.locale === "tr" ? "is-on" : undefined} aria-label={copy.localeAria.tr}>TR</a>
                    <span aria-hidden="true">/</span>
                    <a href={enHref} onClick={sw.locale === "en" ? undefined : sw.onClick} className={sw.locale === "en" ? "is-on" : undefined} aria-label={copy.localeAria.en}>EN</a>
                </span>
                <Link href={contact} className="ms-nav__cta" data-cursor={copy.cursor.write}>{copy.quote}</Link>
                <button
                    type="button"
                    className="ms-nav__toggle"
                    aria-expanded={open}
                    aria-controls="ms-mobile-menu"
                    aria-label={open ? copy.menuClose : copy.menuOpen}
                    onClick={() => setOpen((value) => !value)}>
                    {open ? "×" : copy.menuLabel}
                </button>
            </header>
            {open && (
                <nav id="ms-mobile-menu" className="ms-menu" aria-label={copy.navAria}>
                    {copy.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
                    <Link href={contact} className="ms-menu__cta">{copy.quote}</Link>
                    <span className="ms-menu__locale">
                        <a href={trHref} onClick={sw.locale === "tr" ? undefined : sw.onClick} className={sw.locale === "tr" ? "is-on" : undefined}>TR</a> / <a href={enHref} onClick={sw.locale === "en" ? undefined : sw.onClick} className={sw.locale === "en" ? "is-on" : undefined}>EN</a>
                    </span>
                </nav>
            )}
        </>
    );
}

/** The closing block every inner page ends with; it doubles as the footer. */
export function MsClosing() {
    const pathname = usePathname();
    const magRef = useRef<HTMLAnchorElement>(null);

    const locale = phase2LocaleFromPath(pathname);
    const copy = msChromeCopy(locale);
    const closing = msClosingFor(pathname ?? "/", locale);
    const contact = phase2Routes[locale].contact;

    const onMagMove = (event: MouseEvent<HTMLDivElement>) => {
        const m = magRef.current;
        if (!m || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const r = event.currentTarget.getBoundingClientRect();
        m.style.transform = `translate(${(event.clientX - r.left - r.width / 2) * 0.35}px,${(event.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const onMagLeave = () => {
        if (magRef.current) magRef.current.style.transform = "";
    };

    return (
        <footer className="ms-closing">
            <div className="ms-closing__top">
                <span className="ms-mono">{copy.closingKicker}</span>
                <p>{closing.lede}</p>
            </div>
            <div className="ms-closing__mid">
                <Link href={contact} className="ms-closing__big" data-cursor={copy.cursor.write}>{closing.word}</Link>
                <div className="ms-closing__mag" onMouseMove={onMagMove} onMouseLeave={onMagLeave}>
                    <Link ref={magRef} href={contact} className="ms-closing__btn" data-cursor="">{copy.quote}</Link>
                </div>
            </div>
            <div className="ms-closing__grid">
                <div>
                    <span className="ms-mono">{copy.labels.email}</span>
                    <a href="mailto:info@metasoftco.com" onClick={() => trackEvent("email_click", { location: "footer" })}>info@metasoftco.com</a>
                </div>
                <div>
                    <span className="ms-mono">{copy.labels.phone}</span>
                    <a href="tel:+905342334051" onClick={() => trackEvent("phone_click", { location: "footer" })}>+90 534 233 40 51</a>
                </div>
                <div>
                    <span className="ms-mono">{copy.labels.address}</span>
                    <span>{copy.address}</span>
                </div>
                <div>
                    <span className="ms-mono">{copy.labels.follow}</span>
                    <div className="ms-closing__links">
                        <a href="https://instagram.com/metasoftco" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://www.linkedin.com/company/metasoftco" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://www.youtube.com/@MetasoftCo" target="_blank" rel="noopener noreferrer">YouTube</a>
                    </div>
                </div>
                <div>
                    <span className="ms-mono">{copy.labels.explore}</span>
                    <div className="ms-closing__links">
                        {copy.more.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
                    </div>
                </div>
            </div>
            <div className="ms-closing__base ms-mono">
                <span>© 2026 METASOFTCO</span>
                <span className="ms-closing__legal">
                    {copy.legal.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
                </span>
                <span>{copy.baseline}</span>
            </div>
        </footer>
    );
}

/**
 * Site-wide behaviour on every page, the homepage included: scroll reveals
 * and the floating WhatsApp / AI actions. (The custom cursor was removed in
 * the calm redesign of November 2026.)
 */
export function MsBehaviour() {
    const pathname = usePathname();
    const { open: openChat, isOpen: chatOpen } = useChatStore();
    const locale = phase2LocaleFromPath(pathname);
    const copy = msChromeCopy(locale);

    // Reveals: observe every [data-reveal] now and whenever the page swaps content.
    useEffect(() => {
        const root = document.querySelector(".ms");
        if (!root) return;
        const io = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add("is-in");
                io.unobserve(entry.target);
            }
        }, { rootMargin: "0px 0px -8% 0px" });
        const scan = () => root.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
        scan();
        const mo = new MutationObserver(scan);
        mo.observe(root, { childList: true, subtree: true });
        return () => {
            io.disconnect();
            mo.disconnect();
        };
    }, [pathname]);

    useEffect(() => {
        document.querySelector(".ms")?.classList.toggle("ms--chat", chatOpen);
    }, [chatOpen]);

    // On phones the two round actions sit over the right edge of CTAs and text,
    // so they slide away while the page scrolls down and return on scroll up or
    // once the page rests. The CSS only acts under 760px.
    useEffect(() => {
        const root = document.querySelector(".ms");
        if (!root) return;
        let lastY = window.scrollY;
        let rest: ReturnType<typeof setTimeout> | undefined;
        const onScroll = () => {
            const y = window.scrollY;
            if (y > lastY + 6 && y > 80) root.classList.add("ms--floats-away");
            else if (y < lastY - 6) root.classList.remove("ms--floats-away");
            lastY = y;
            clearTimeout(rest);
            rest = setTimeout(() => root.classList.remove("ms--floats-away"), 1400);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            clearTimeout(rest);
            root.classList.remove("ms--floats-away");
        };
    }, [pathname]);


    return (
        <>
            {/* Soft ambient light behind every page; static on touch devices and under reduced motion. */}
            <div className="ms-ambient" aria-hidden="true">
                <span />
                <span />
                <span />
            </div>
            <a
                href={`https://wa.me/905342334051?text=${encodeURIComponent(copy.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ms-float ms-float--wa"
                aria-label="WhatsApp"
                data-cursor={copy.cursor.write}
                onClick={() => trackEvent("whatsapp_click", { location: "floating_pill" })}>
                <span className="ms-float__dot" />
                <svg className="ms-float__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                <span className="ms-float__label">WHATSAPP</span>
            </a>
            <button type="button" className="ms-float ms-float--ai" aria-label={copy.ai.replace("✶", "").trim()} data-cursor={copy.cursor.ask} onClick={() => openChat(locale)}>
                <svg className="ms-float__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3c.6 4.6 2.9 7.4 9 9-6.1 1.6-8.4 4.4-9 9-.6-4.6-2.9-7.4-9-9 6.1-1.6 8.4-4.4 9-9z" fill="currentColor" /></svg>
                <span className="ms-float__label">{copy.ai}</span>
            </button>
        </>
    );
}
