"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { NAV_LINKS, WHATSAPP_BASE } from "@/lib/constants";

const waIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.554 4.122 1.524 5.854L0 24l6.335-1.511A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.937 0-3.746-.522-5.303-1.432l-.38-.224-3.76.897.942-3.671-.247-.396A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

function BridgeLogoSvg() {
  return (
    <svg
      className="h-[42px] w-[42px] shrink-0"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 28 Q10 12 21 12 Q32 12 38 28"
        stroke="#D4AF37"
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
      <line x1="2" y1="28" x2="40" y2="28" stroke="#D4AF37" strokeWidth={2.5} strokeLinecap="round" />
      <line x1="12" y1="28" x2="12" y2="19" stroke="#CC0000" strokeWidth={1.8} strokeLinecap="round" />
      <line x1="21" y1="28" x2="21" y2="13" stroke="#CC0000" strokeWidth={1.8} strokeLinecap="round" />
      <line x1="30" y1="28" x2="30" y2="19" stroke="#CC0000" strokeWidth={1.8} strokeLinecap="round" />
      <rect x="2" y="28" width="5" height="8" rx="1" fill="#D4AF37" opacity="0.7" />
      <rect x="35" y="28" width="5" height="8" rx="1" fill="#D4AF37" opacity="0.7" />
    </svg>
  );
}

function LogoText() {
  return (
    <div className="flex flex-col leading-none">
      <div className="flex">
        <span className="font-display text-[22px] font-bold tracking-[0.02em] text-[var(--gold)]">Bridge</span>
        <span className="font-display text-[22px] font-normal tracking-[0.12em] text-[var(--red)]">Way</span>
      </div>
      <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
        German Language Institute
      </span>
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.1, 0.25, 0.5, 1] },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const navBg = scrolled
    ? "border-[rgba(212,175,55,0.22)] backdrop-blur-[24px]"
    : "border-[var(--border)] backdrop-blur-[20px]";

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[100] flex h-[76px] items-center justify-between px-[5%] shadow-[inset_0_-1px_0_0_rgba(212,175,55,0.15),0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 ease-in-out ${navBg} premium-surface`}
        style={{ background: "rgba(10,10,10,0.76)" }}
      >
        <Link href="#" className="flex items-center gap-3 no-underline" onClick={closeMobile}>
          <BridgeLogoSvg />
          <LogoText />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex" aria-label="Primary">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.replace("#", "");
            const active = activeId === id;
            return (
              <Link
                key={href}
                href={href}
                className={`group text-sm font-normal tracking-wide transition-colors duration-200 ${active ? "text-[var(--gold)]" : "text-[var(--white-2)] hover:text-[var(--gold)]"}`}
              >
                {label}
                <span
                  className={`mt-1 block h-px transition-all duration-300 ${active ? "w-full bg-[var(--gold)]" : "w-0 bg-[var(--gold)] group-hover:w-full"}`}
                />
              </Link>
            );
          })}
        </nav>

        <a
          href={WHATSAPP_BASE}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,211,102,0.25)] transition hover:-translate-y-px hover:bg-[#1ebe5a] md:flex"
        >
          {waIcon}
          Chat on WhatsApp
        </a>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <span className="h-0.5 w-7 bg-[var(--white)]" />
          <span className="h-0.5 w-7 bg-[var(--white)]" />
          <span className="h-0.5 w-7 bg-[var(--white)]" />
        </button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal
            aria-label="Navigation menu"
            className="fixed inset-0 z-[200]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col bg-[rgba(10,10,10,0.97)] px-8 pb-12 pt-16 backdrop-blur-[20px]"
            >
              <button
                type="button"
                className="absolute right-6 top-6 p-2 text-3xl leading-none text-[var(--white)]"
                aria-label="Close menu"
                onClick={closeMobile}
              >
                ×
              </button>

              <div className="mb-16 flex shrink-0 items-center gap-3">
                <BridgeLogoSvg />
                <LogoText />
              </div>

              <nav className="flex flex-1 flex-col items-center justify-center gap-8">
                {NAV_LINKS.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    className="font-display text-[28px] font-semibold text-[var(--white)]"
                    onClick={closeMobile}
                  >
                    {label}
                  </Link>
                ))}
              </nav>

              <a
                href={WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 text-base font-semibold text-white"
                onClick={closeMobile}
              >
                {waIcon}
                Chat on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
