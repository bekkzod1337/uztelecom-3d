"use client";

import { motion } from "framer-motion";

const title = "UZTELECOM";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const letter = {
  hidden: {
    opacity: 0,
    y: 80,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function HeroTitle() {
  return (
    <div className="relative">
      {/* Top Label */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 backdrop-blur-xl"
      >
        <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />

        <span className="text-xs font-medium uppercase tracking-[0.4em] text-sky-300">
          Future Network
        </span>
      </motion.div>

      {/* Title */}
      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="
          text-6xl
          md:text-8xl
          font-black
          leading-none
          tracking-[0.12em]
          uppercase
        "
      >
        {title.split("").map((char, index) => (
          <motion.span
            key={index}
            variants={letter}
            className="
              inline-block
              bg-gradient-to-b
              from-white
              via-sky-200
              to-sky-500
              bg-clip-text
              text-transparent
              drop-shadow-[0_0_20px_rgba(0,170,255,.45)]
            "
          >
            {char}
          </motion.span>
        ))}
      </motion.h1>

      {/* Decorative Line */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 160 }}
        transition={{
          delay: 1,
          duration: 0.8,
        }}
        className="mt-8 h-[4px] rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-transparent"
      />

      {/* Subtitle */}
      <motion.p
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.2,
          duration: 0.8,
        }}
        className="
          mt-8
          max-w-lg
          text-lg
          leading-8
          text-gray-300
        "
      >
        Eng sifatli mobil aloqa, yuqori tezlikdagi internet,
        WiFi routerlar va zamonaviy telekommunikatsiya
        yechimlari bir platformada.
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.4,
          duration: 0.8,
        }}
        className="mt-10 flex flex-wrap gap-8"
      >
        <div>
          <h3 className="text-3xl font-bold text-white">99.9%</h3>
          <p className="mt-1 text-sm text-gray-400">
            Network Stability
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white">24/7</h3>
          <p className="mt-1 text-sm text-gray-400">
            Support
          </p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white">5G</h3>
          <p className="mt-1 text-sm text-gray-400">
            Ready Infrastructure
          </p>
        </div>
      </motion.div>

      {/* Glow */}
      <div className="pointer-events-none absolute -left-10 top-10 h-72 w-72 rounded-full bg-sky-500/20 blur-[120px]" />
    </div>
  );
}