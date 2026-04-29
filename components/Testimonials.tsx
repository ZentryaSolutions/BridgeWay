"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="testimonials" className="section-divider bg-[var(--black)] px-[5%] py-[60px] md:py-[100px]">
      <div className="section-inner">
        <div className="max-w-[480px]">
          <div className="section-tag">Student Reviews</div>
          <h2 className="section-title">
            What our students <em>say</em>
          </h2>
        </div>

        <div className="mt-[60px] grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, index) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="premium-surface premium-hover rounded-lg border border-[var(--border)] bg-[var(--black-3)] px-7 py-8"
            >
              <div className="mb-[18px] text-sm tracking-[2px] text-[var(--gold)] [text-shadow:0_0_16px_rgba(212,175,55,0.35)]">
                {"★".repeat(t.stars)}
              </div>
              <p className="mb-6 font-display text-lg italic leading-relaxed text-[var(--white)]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--border-2)] bg-[rgba(212,175,55,0.08)] font-display text-lg font-bold text-[var(--gold)]">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--white)]">{t.name}</div>
                  <div className="mt-0.5 text-xs text-[var(--muted)]">{t.level}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
