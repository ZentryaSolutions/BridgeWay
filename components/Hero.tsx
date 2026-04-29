"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { WHATSAPP_BASE } from "@/lib/constants";

const waIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.554 4.122 1.524 5.854L0 24l6.335-1.511A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.937 0-3.746-.522-5.303-1.432l-.38-.224-3.76.897.942-3.671-.247-.396A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function Hero() {
  return (
    <section id="home" className="section-divider relative flex min-h-screen items-center overflow-hidden px-[5%] pb-20 pt-[120px]">
      <span className="hero-glow-under absolute left-1/2 top-[22%] h-[56vmin] w-[115vmin] max-w-none -translate-x-1/2 rounded-[50%]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 70% 40%, rgba(204,0,0,0.08) 0%, transparent 60%), radial-gradient(ellipse 50% 80% at 20% 80%, rgba(212,175,55,0.06) 0%, transparent 60%), linear-gradient(180deg, var(--black) 0%, #0c0805 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-[1] max-w-[700px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="premium-surface mb-8 inline-flex items-center gap-2 rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-3)] [box-shadow:0_0_0_1px_rgba(212,175,55,0.25),0_14px_40px_rgba(0,0,0,0.45)]"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]"
            style={{ animation: "pulse 2s infinite" }}
          />
          Now Enrolling — A1 to B2 Levels
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="mb-7 font-display text-[clamp(44px,7vw,88px)] font-bold leading-[1.08] text-[var(--white)] [text-shadow:0_16px_40px_rgba(0,0,0,0.45)]"
        >
          Your Bridge to<br />
          <em className="gold-shimmer italic">Mastering</em>
          <br />
          <span className="headline-accent not-italic">Deutsch</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.55 }}
          className="mb-11 max-w-[520px] text-[17px] font-light leading-[1.75] text-[var(--white-2)] [opacity:0.85]"
        >
          BridgeWay is Attock&apos;s premier German language institute — offering structured in-person
          classes, live online sessions, and self-paced courses for students, professionals, and dreamers
          going to Germany.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.55 }}
          className="flex flex-wrap items-center gap-4"
        >
          <Link
            href="#courses"
            className="inline-flex items-center gap-2 rounded bg-[var(--gold)] px-[30px] py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-[var(--black)] no-underline shadow-[0_12px_30px_rgba(212,175,55,0.28)] transition hover:-translate-y-0.5 hover:bg-[var(--gold-3)]"
          >
            Explore Courses
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-[var(--border-2)] premium-surface px-[30px] py-3.5 text-sm font-medium tracking-wide text-[var(--white)] no-underline transition hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            {waIcon}
            Free Consultation
          </a>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute right-[5%] top-1/2 hidden max-h-[380px] max-w-[380px] -translate-y-1/2 [filter:drop-shadow(0_22px_44px_rgba(0,0,0,0.55))] lg:flex lg:items-center lg:justify-center"
        aria-hidden
      >
        <svg width={380} height={380} viewBox="0 0 380 380" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="190" cy="190" r="175" stroke="rgba(212,175,55,0.08)" strokeWidth="1" />
          <circle cx="190" cy="190" r="140" stroke="rgba(212,175,55,0.06)" strokeWidth="1" />
          <rect
            x="80"
            y="100"
            width="220"
            height="180"
            rx="10"
            fill="#1a1a1a"
            stroke="rgba(212,175,55,0.25)"
            strokeWidth="1"
          />
          <rect x="80" y="100" width="220" height="8" rx="10" fill="#1a1a1a" />
          <rect x="80" y="100" width="220" height="6" fill="#333" />
          <rect x="80" y="106" width="220" height="6" fill="#CC0000" />
          <rect x="80" y="112" width="220" height="6" fill="#D4AF37" />
          <text
            x="190"
            y="152"
            fontFamily="'Cormorant Garamond', serif"
            fontSize="42"
            fontWeight="700"
            fill="#D4AF37"
            textAnchor="middle"
          >
            Deutsch
          </text>
          <text
            x="190"
            y="175"
            fontFamily="'Outfit', sans-serif"
            fontSize="11"
            fill="rgba(212,175,55,0.5)"
            textAnchor="middle"
            letterSpacing="4"
          >
            GERMAN LANGUAGE
          </text>
          <rect
            x="96"
            y="192"
            width="40"
            height="22"
            rx="11"
            fill="rgba(212,175,55,0.1)"
            stroke="rgba(212,175,55,0.3)"
            strokeWidth="1"
          />
          <text
            x="116"
            y="207"
            fontFamily="'Outfit', sans-serif"
            fontSize="10"
            fontWeight="600"
            fill="#D4AF37"
            textAnchor="middle"
          >
            A1
          </text>
          <rect
            x="143"
            y="192"
            width="40"
            height="22"
            rx="11"
            fill="rgba(212,175,55,0.1)"
            stroke="rgba(212,175,55,0.3)"
            strokeWidth="1"
          />
          <text
            x="163"
            y="207"
            fontFamily="'Outfit', sans-serif"
            fontSize="10"
            fontWeight="600"
            fill="#D4AF37"
            textAnchor="middle"
          >
            A2
          </text>
          <rect
            x="190"
            y="192"
            width="40"
            height="22"
            rx="11"
            fill="rgba(204,0,0,0.15)"
            stroke="rgba(204,0,0,0.4)"
            strokeWidth="1"
          />
          <text
            x="210"
            y="207"
            fontFamily="'Outfit', sans-serif"
            fontSize="10"
            fontWeight="600"
            fill="#CC0000"
            textAnchor="middle"
          >
            B1
          </text>
          <rect
            x="237"
            y="192"
            width="40"
            height="22"
            rx="11"
            fill="rgba(204,0,0,0.15)"
            stroke="rgba(204,0,0,0.4)"
            strokeWidth="1"
          />
          <text
            x="257"
            y="207"
            fontFamily="'Outfit', sans-serif"
            fontSize="10"
            fontWeight="600"
            fill="#CC0000"
            textAnchor="middle"
          >
            B2
          </text>
          <line x1="96" y1="238" x2="284" y2="238" stroke="rgba(212,175,55,0.1)" strokeWidth="1" />
          <text
            x="190"
            y="258"
            fontFamily="'Outfit', sans-serif"
            fontSize="11"
            fill="rgba(136,128,112,0.7)"
            textAnchor="middle"
          >
            Attock · Online · Goethe Prep
          </text>
          <circle cx="60" cy="140" r="3" fill="rgba(212,175,55,0.2)" />
          <circle cx="320" cy="240" r="3" fill="rgba(204,0,0,0.3)" />
          <circle
            cx="60"
            cy="240"
            r="5"
            fill="rgba(212,175,55,0.08)"
            stroke="rgba(212,175,55,0.2)"
            strokeWidth="1"
          />
          <circle
            cx="320"
            cy="140"
            r="5"
            fill="rgba(204,0,0,0.08)"
            stroke="rgba(204,0,0,0.2)"
            strokeWidth="1"
          />
        </svg>
      </div>
    </section>
  );
}
