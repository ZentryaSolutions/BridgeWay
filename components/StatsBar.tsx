"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "@/lib/constants";

export default function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <div ref={containerRef} className="section-divider border-y border-[var(--border)] bg-[var(--black-3)] px-[5%]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 md:grid-cols-4">
        {STATS.map((stat, index) => (
          <StatCell key={stat.label} stat={stat} index={index} animate={isInView} />
        ))}
      </div>
    </div>
  );
}

function StatCell({
  stat,
  index,
  animate,
}: {
  stat: (typeof STATS)[number];
  index: number;
  animate: boolean;
}) {
  const end = parseInt(stat.number, 10);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;

    let start = 0;
    const duration = 2000;
    const steps = duration / 16;
    const step = end / steps;
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [animate, end]);

  const suffixContent =
    stat.suffix === "+" ? (
      <span style={{ color: "var(--red)" }}>+</span>
    ) : stat.suffix === "%" ? (
      <span className="text-[32px] text-[var(--red)]">%</span>
    ) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`py-9 text-center ${
        index % 2 === 0 ? "border-r border-[var(--border)]" : ""
      } ${index < 2 ? "border-b border-[var(--border)] md:border-b-0" : ""} ${
        index < 3 ? "md:border-r md:border-[var(--border)] md:border-b-0" : ""
      } md:last:border-r-0`}
    >
      <span className="font-display leading-none text-[52px] font-bold text-[var(--gold)] [text-shadow:0_0_18px_rgba(212,175,55,0.2)]">
        {animate ? count : 0}
        {suffixContent}
      </span>
      <span className="mt-2 block text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
        {stat.label}
      </span>
    </motion.div>
  );
}
