"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section ref={ref} id="faq" className="section-divider bg-[var(--black-2)] px-[5%] py-[60px] md:py-[100px]">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-[480px] text-center"
        >
          <div className="section-tag justify-center">FAQ</div>
          <h2 className="section-title">
            Common <em>questions</em>
          </h2>
        </motion.div>

        <div className="premium-surface mx-auto mt-[60px] max-w-[760px] rounded-2xl px-4 py-2 md:px-8 md:py-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="border-b border-[var(--border)] last:border-b-0 last:pb-0"
              >
                <button
                  type="button"
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-[22px] text-left text-base font-medium text-[var(--white)] transition-all duration-200 hover:pl-1 hover:text-[var(--gold)]"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  {item.question}
                  <motion.span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-2)] bg-[rgba(212,175,55,0.06)] text-base text-[var(--gold)] shadow-[0_0_20px_rgba(212,175,55,0.12)]"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-[22px] text-sm font-light leading-[1.75] text-[var(--muted)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
