"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { WHATSAPP_INQUIRY } from "@/lib/constants";

const waIcon = (
  <svg viewBox="0 0 24 24" fill="white" className="h-7 w-7" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.554 4.122 1.524 5.854L0 24l6.335-1.511A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.937 0-3.746-.522-5.303-1.432l-.38-.224-3.76.897.942-3.671-.247-.396A9.938 9.938 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

export default function FloatingWhatsApp() {
  const [hover, setHover] = useState(false);

  return (
    <motion.a
      href={WHATSAPP_INQUIRY}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[190] flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#25D366] transition-transform duration-200 [animation:wa-float_3s_ease-in-out_infinite] hover:scale-110 md:bottom-[30px] md:right-[30px] md:h-[58px] md:w-[58px]"
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
    >
      <motion.span
        className="pointer-events-none absolute right-[calc(100%+12px)] top-1/2 z-[191] hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-[var(--black-3)] px-3 py-1.5 text-xs font-medium text-[var(--white)] shadow-lg md:block"
        initial={false}
        animate={{ opacity: hover ? 1 : 0, x: hover ? 0 : 4 }}
        transition={{ duration: 0.2 }}
      >
        Chat on WhatsApp
      </motion.span>
      {waIcon}
    </motion.a>
  );
}
