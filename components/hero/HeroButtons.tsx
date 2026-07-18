"use client";

import { motion } from "framer-motion";
import { ArrowRight, Wifi } from "lucide-react";

export default function HeroButtons() {
  const scrollToServices = () => {
    const section = document.getElementById("services");

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 1.2,
        duration: 0.8,
      }}
      className="mt-12 flex flex-wrap gap-5"
    >
      {/* Primary Button */}
      <motion.button
        whileHover={{
          scale: 1.05,
          y: -3,
        }}
        whileTap={{
          scale: 0.97,
        }}
        onClick={scrollToServices}
        className="
          group
          relative
          overflow-hidden
          rounded-full
          bg-sky-500
          px-8
          py-4
          font-semibold
          text-white
          shadow-[0_0_35px_rgba(14,165,233,.45)]
          transition-all
          duration-300
        "
      >
        {/* Shine */}
        <span
          className="
            absolute
            left-[-120%]
            top-0
            h-full
            w-1/2
            rotate-12
            bg-white/30
            blur-xl
            transition-all
            duration-700
            group-hover:left-[130%]
          "
        />

        <span className="relative flex items-center gap-3">
          Xizmatlarni ko'rish

          <motion.span
            animate={{
              x: [0, 4, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
            }}
          >
            <ArrowRight size={18} />
          </motion.span>
        </span>
      </motion.button>

      {/* Secondary Button */}
      <motion.button
        whileHover={{
          scale: 1.05,
          y: -3,
        }}
        whileTap={{
          scale: 0.97,
        }}
        className="
          group
          rounded-full
          border
          border-sky-400/20
          bg-white/5
          px-8
          py-4
          text-white
          backdrop-blur-2xl
          transition-all
          duration-300
          hover:border-sky-400
          hover:bg-white/10
          hover:shadow-[0_0_30px_rgba(14,165,233,.25)]
        "
      >
        <span className="flex items-center gap-3">
          <Wifi
            size={18}
            className="
              text-sky-400
              transition-transform
              duration-300
              group-hover:rotate-12
            "
          />

          Internet tariflari
        </span>
      </motion.button>
    </motion.div>
  );
}