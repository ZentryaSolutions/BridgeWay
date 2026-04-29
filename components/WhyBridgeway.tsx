"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { LEVEL_PILLS, WHY_FEATURES } from "@/lib/constants";

export default function WhyBridgeway() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="about" className="section-divider bg-[var(--black-2)] px-[5%] py-[60px] md:py-[100px]">
      <div className="section-inner">
        <div className="mt-16 grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-[60px]">
          <div>
            <div className="section-tag">Why BridgeWay</div>
            <h2 className="section-title">
              We are your <em>bridge</em> — not just a classroom
            </h2>
            <p className="section-sub">
              Most institutes teach words. We build pathways — to Germany, to careers, to exams that open real
              doors.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-7">
              {WHY_FEATURES.map((f, i) => (
                <motion.article
                  key={f.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="premium-surface premium-hover flex gap-5 rounded-md border border-[var(--border)] bg-[var(--black-3)] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[var(--border-2)] text-[22px]">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="mb-1.5 text-base font-semibold text-[var(--white)]">{f.title}</h3>
                    <p className="text-sm font-light leading-[1.7] text-[var(--muted)]">{f.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="premium-surface w-full max-w-[320px] rounded-lg border border-[var(--border-2)] bg-[var(--black-3)] px-9 pb-10 pt-10 text-center">
              <div className="mb-8 flex h-2 overflow-hidden rounded">
                <span className="flex-1 bg-[#222]" />
                <span className="flex-1 bg-[var(--red)]" />
                <span className="flex-1 bg-[var(--gold)]" />
              </div>
              <p className="mb-2 font-display text-[28px] font-bold text-[var(--white)]">
                Sprechen Sie Deutsch?
              </p>
              <p className="mb-7 text-[13px] text-[var(--muted)]">We&apos;ll make sure you can.</p>

              <div className="flex flex-wrap justify-center gap-2">
                {LEVEL_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[var(--border-2)] bg-[rgba(212,175,55,0.06)] px-3.5 py-1.5 text-xs font-semibold tracking-[0.06em] text-[var(--gold)]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="mt-7 border-t border-[rgba(212,175,55,0.12)] pt-6 text-xs font-light leading-relaxed text-[var(--muted)]">
                📍 BridgeWay Institute, Attock City, Punjab, Pakistan
                <br />
                Also available fully online — anywhere in the world
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
