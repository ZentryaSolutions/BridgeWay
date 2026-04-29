"use client";

import Link from "next/link";
import { FOOTER_COPYRIGHT, FOOTER_LINKS } from "@/lib/constants";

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

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--black-2)] px-[5%] pb-8 pt-[60px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-[60px]">
        <div className="premium-surface rounded-xl border border-[var(--border)] p-5 md:p-6">
          <Link href="#" className="inline-flex items-center gap-3 no-underline">
            <BridgeLogoSvg />
            <LogoText />
          </Link>
          <p className="mt-4 max-w-[280px] text-sm font-light leading-[1.75] text-[var(--muted)]">
            Your bridge to the German language — from complete beginner to university-ready. Located in Attock
            City, available worldwide online.
          </p>
        </div>

        <div>
          <h4 className="mb-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
            Courses
          </h4>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.courses.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-light text-[var(--muted)] no-underline transition-colors duration-200 hover:text-[var(--white)] hover:tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
            Institute
          </h4>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.institute.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-light text-[var(--muted)] no-underline transition-colors duration-200 hover:text-[var(--white)] hover:tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
            Contact
          </h4>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.contact.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm font-light text-[var(--muted)] no-underline transition-colors duration-200 hover:text-[var(--white)] hover:tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1200px] flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
        <p className="text-[13px] font-light text-[var(--muted)]">{FOOTER_COPYRIGHT}</p>
        <div className="flex gap-1" aria-hidden>
          <span className="inline-block h-2.5 w-4 rounded-sm bg-[#222]" />
          <span className="inline-block h-2.5 w-4 rounded-sm bg-[var(--red)]" />
          <span className="inline-block h-2.5 w-4 rounded-sm bg-[var(--gold)]" />
        </div>
      </div>
    </footer>
  );
}
