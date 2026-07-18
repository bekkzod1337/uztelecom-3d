"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* Base Gradient */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Main Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-1/2
          top-1/2
          h-[850px]
          w-[850px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-sky-500/20
          blur-[220px]
        "
      />

      {/* Secondary Glow */}
      <motion.div
        animate={{
          x: [-40, 40, -40],
          y: [-20, 30, -20],
        }}
        transition={{
          repeat: Infinity,
          duration: 16,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[-200px]
          top-[-120px]
          h-[550px]
          w-[550px]
          rounded-full
          bg-cyan-400/10
          blur-[180px]
        "
      />

      {/* Left Glow */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 14,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-[-180px]
          left-[-160px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-blue-600/10
          blur-[180px]
        "
      />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.08]
          [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)]
          [background-size:80px_80px]
        "
      />

      {/* Top Fade */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent" />

      {/* Bottom Fade */}
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#030712] to-transparent" />

      {/* Left Fade */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#030712] to-transparent" />

      {/* Right Fade */}
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#030712] to-transparent" />

      {/* Floating Orbs */}
      <motion.div
        animate={{
          y: [-20, 25, -20],
          x: [-10, 15, -10],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[18%]
          top-[28%]
          h-4
          w-4
          rounded-full
          bg-sky-400
          shadow-[0_0_40px_rgba(56,189,248,.9)]
        "
      />

      <motion.div
        animate={{
          y: [20, -30, 20],
          x: [10, -15, 10],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[22%]
          bottom-[25%]
          h-3
          w-3
          rounded-full
          bg-cyan-300
          shadow-[0_0_35px_rgba(103,232,249,.8)]
        "
      />

      {/* Noise */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          mix-blend-soft-light
          bg-[url('/textures/noise.png')]
        "
      />
    </div>
  );
}