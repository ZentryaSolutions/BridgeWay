"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HOW_STEPS } from "@/lib/constants";

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="how" className="section-divider bg-[var(--black-2)] px-[5%] py-[60px] md:py-[100px]">
      <div className="section-inner">
        <div className="mx-auto max-w-[540px] text-center">
          <div className="section-tag justify-center">How It Works</div>
          <h2 className="section-title">
            Start in <em>3 simple steps</em>
          </h2>
          <p className="section-sub mx-auto">
            No complicated processes. Just message us, pick your course, and start learning.
          </p>
        </div>

        <div className="premium-surface mt-[60px] overflow-hidden rounded-2xl">
          <div className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:divide-[var(--border)]">
          {HOW_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.15 }}
              className="group relative px-8 py-10 transition-colors duration-300 hover:bg-[rgba(212,175,55,0.04)] lg:px-8 lg:py-10"
            >
              <span className="mb-3 block font-display text-2xl font-bold text-[var(--gold)] md:hidden">
                {step.number}
              </span>

              <span
                aria-hidden
                className="pointer-events-none absolute right-6 top-5 hidden select-none font-display text-[72px] font-bold leading-none text-[rgba(212,175,55,0.08)] md:block"
              >
                {step.number}
              </span>

              <div className="relative z-[1] mb-5 flex h-[52px] w-[52px] items-center justify-center rounded-md border border-[var(--border-2)] bg-[rgba(0,0,0,0.2)] text-2xl shadow-[inset_0_0_24px_rgba(212,175,55,0.09)] transition-transform duration-300 group-hover:scale-[1.06]">
                {step.icon}
              </div>
              <h3 className="relative z-[1] mb-2.5 text-lg font-semibold text-[var(--white)]">{step.title}</h3>
              <p className="relative z-[1] text-sm font-light leading-[1.7] text-[var(--muted)]">
                {step.description}
              </p>
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
