"use client";

import { motion } from "framer-motion";
import HeroCanvas from "./HeroCanvas";
import HeroTitle from "./HeroTitle";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-[#030712]"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0B4D8C_0%,transparent_65%)] opacity-30" />

      {/* Blue Glow */}
      <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/20 blur-[180px]" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center justify-between px-8">

        {/* Left */}
        <motion.div
          initial={{
            opacity: 0,
            x: -80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="max-w-xl"
        >
          <HeroTitle />

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: .4,
              duration: .8,
            }}
            className="mt-8 text-lg leading-8 text-gray-300"
          >
            Zamonaviy aloqa texnologiyalari,
            yuqori tezlikdagi internet,
            ishonchli mobil xizmatlar va
            butun O'zbekiston bo'ylab barqaror
            tarmoq.
          </motion.p>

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
              delay: .7,
              duration: .8,
            }}
            className="mt-10 flex gap-5"
          >
            <button
              className="
              rounded-full
              bg-sky-500
              px-8
              py-4
              text-white
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              hover:bg-sky-400
              hover:shadow-[0_0_30px_rgba(0,170,255,.6)]
              "
            >
              Xizmatlarni ko'rish
            </button>

            <button
              className="
              rounded-full
              border
              border-sky-500/40
              bg-white/5
              backdrop-blur-xl
              px-8
              py-4
              text-white
              transition-all
              duration-300
              hover:border-sky-400
              hover:bg-white/10
              "
            >
              Batafsil
            </button>
          </motion.div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{
            opacity: 0,
            x: 80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            delay: .2,
          }}
          className="relative h-full w-[55%]"
        >
          <HeroCanvas />
        </motion.div>
      </div>

      {/* Bottom Blur */}
      <div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-[#030712] to-transparent" />

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
        className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="text-xs tracking-[0.4em] text-gray-400">
            SCROLL
          </span>

          <div className="flex h-12 w-7 justify-center rounded-full border border-white/20">
            <motion.div
              animate={{
                y: [2, 22, 2],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
              className="mt-2 h-2 w-2 rounded-full bg-sky-400"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}