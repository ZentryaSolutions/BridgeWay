"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { COURSES, WHATSAPP_INQUIRY } from "@/lib/constants";

export default function Courses() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="courses" className="section-divider bg-[var(--black)] px-[5%] py-[60px] md:py-[100px]">
      <div className="section-inner">
        <div className="mb-14">
          <div className="section-tag">Our Courses</div>
          <h2 className="section-title">
            From zero to <em>fluent</em> — every step covered
          </h2>
          <p className="section-sub">
            Structured courses from A1 to B2, with dedicated exam preparation. Pick your level and your format.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, index) => {
            let accentBg =
              "linear-gradient(90deg, var(--red), var(--gold))";
            if (course.accentClass === "exam") accentBg = "linear-gradient(90deg, var(--gold), #ffffff)";
            if (course.accentClass === "online")
              accentBg = "linear-gradient(90deg, #25D366, var(--gold))";

            return (
              <motion.article
                key={`${course.level}-${course.name}`}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`group premium-surface premium-hover relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--black-3)] ${
                  course.featured ? "border-[var(--gold-2)]" : ""
                }`}
              >
                <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.09)_50%,transparent_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {course.featured ? (
                  <div className="absolute right-4 top-4 z-[2] rounded-full bg-[var(--gold)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--black)]">
                    Most Popular
                  </div>
                ) : null}
                <div className="h-1 rounded-none" style={{ background: accentBg }} />
                <div className="relative z-[2] p-7">
                  <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold)]">
                    {course.level}
                  </div>
                  <h3 className="mb-2 font-display text-2xl font-bold text-[var(--white)]">{course.name}</h3>
                  <p className="mb-5 text-[13px] font-light leading-[1.65] text-[var(--muted)]">{course.description}</p>
                  <div className="mb-6 flex flex-wrap gap-1.5">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-[var(--border)] bg-[rgba(212,175,55,0.07)] px-2.5 py-1 text-[11px] font-medium text-[var(--white-2)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={WHATSAPP_INQUIRY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[13px] font-semibold tracking-wide text-[var(--gold)] no-underline transition-colors duration-200 hover:text-[var(--gold-3)]"
                  >
                    Enroll Now →
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
