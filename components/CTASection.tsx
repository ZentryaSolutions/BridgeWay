"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { WHATSAPP_INQUIRY } from "@/lib/constants";

const waIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.554 4.122 1.524 5.854L0 24l6.335-1.511A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.937 0-3.746-.522-5.303-1.432l-.38-.224-3.76.897.942-3.671-.247-.396A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="contact"
      className="section-divider border-y border-[var(--border)] bg-[var(--black-2)] px-[5%] py-[60px] text-center md:py-[100px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="premium-surface mx-auto max-w-[680px] rounded-2xl border border-[var(--border)] px-6 py-12 md:px-10"
      >
        <div className="section-tag justify-center">Start Your Journey</div>
        <h2 className="section-title mx-auto text-[clamp(36px,4vw,60px)] leading-tight">
          Ready to speak
          <br />
          <em>Deutsch?</em>
        </h2>
        <p className="section-sub mx-auto mb-11 max-w-[460px]">
          One WhatsApp message is all it takes. Tell us your level, your goal, and we&apos;ll take it from
          there. Free consultation — no pressure.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={WHATSAPP_INQUIRY}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded bg-[#25D366] px-[34px] py-4 text-[15px] font-bold uppercase tracking-[0.06em] text-white no-underline shadow-[0_14px_30px_rgba(37,211,102,0.3)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5a]"
          >
            {waIcon}
            Chat on WhatsApp Now
          </a>
          <Link
            href="#courses"
            className="inline-flex items-center rounded border border-[var(--border-2)] bg-[rgba(255,255,255,0.01)] px-[34px] py-4 text-[15px] font-medium text-[var(--white)] no-underline transition hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            Browse All Courses
          </Link>
        </div>
        <p className="mt-7 text-[13px] font-light text-[var(--muted)]">
          📍 Attock City, Punjab, Pakistan &nbsp;·&nbsp; Also available fully online
        </p>
      </motion.div>
    </section>
  );
}
