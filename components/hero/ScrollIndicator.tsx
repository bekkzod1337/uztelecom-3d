"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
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
        delay: 2,
        duration: 1,
      }}
      className="absolute bottom-8 left-1/2 z-40 -translate-x-1/2"
    >
      <div className="flex flex-col items-center gap-5">

        {/* Text */}
        <motion.p
          animate={{
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            text-xs
            uppercase
            tracking-[0.45em]
            text-sky-300
          "
        >
          Scroll To Explore
        </motion.p>

        {/* Circle */}
        <motion.div
          animate={{
            boxShadow: [
              "0 0 15px rgba(14,165,233,.15)",
              "0 0 35px rgba(14,165,233,.5)",
              "0 0 15px rgba(14,165,233,.15)",
            ],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            relative
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            border
            border-sky-400/20
            bg-white/5
            backdrop-blur-xl
          "
        >
          {/* Rotating Ring */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Infinity,
            }}
            className="
              absolute
              inset-0
              rounded-full
              border
              border-dashed
              border-sky-400/30
            "
          />

          {/* Mouse */}
          <div
            className="
              relative
              flex
              h-11
              w-6
              justify-center
              rounded-full
              border
              border-white/40
            "
          >
            <motion.div
              animate={{
                y: [4, 16, 4],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.4,
              }}
              className="
                mt-2
                h-2
                w-2
                rounded-full
                bg-sky-400
              "
            />
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
        >
          <ChevronDown
            size={24}
            className="text-sky-400"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}