"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Yuqori tezlikdagi internet",
  "Barqaror mobil aloqa",
  "WiFi Router va modemlar",
  "Respublika bo'ylab qamrov",
];

export default function HeroDescription() {
  return (
    <div className="mt-10 max-w-xl">

      {/* Description */}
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
          delay: 0.8,
          duration: 0.8,
        }}
        className="
          text-lg
          leading-9
          text-slate-300
        "
      >
        Uztelecom sizga zamonaviy telekommunikatsiya
        xizmatlarini taqdim etadi. Mobil aloqa,
        optik internet, WiFi routerlar va
        professional tarmoq yechimlari orqali
        har doim tez va ishonchli ulanishni
        ta'minlaymiz.
      </motion.p>

      {/* Feature List */}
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
          delay: 1.1,
          duration: 0.8,
        }}
        className="mt-10 grid gap-5"
      >
        {features.map((item, index) => (
          <motion.div
            key={item}
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 1.2 + index * 0.15,
            }}
            whileHover={{
              x: 6,
            }}
            className="
              group
              flex
              items-center
              gap-4
            "
          >
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-sky-400/20
                bg-sky-500/10
                transition-all
                duration-300
                group-hover:bg-sky-500/20
                group-hover:shadow-[0_0_20px_rgba(14,165,233,.4)]
              "
            >
              <CheckCircle2
                size={18}
                className="text-sky-400"
              />
            </div>

            <span
              className="
                text-base
                text-slate-300
                transition-colors
                duration-300
                group-hover:text-white
              "
            >
              {item}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Info */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 2,
        }}
        className="
          mt-12
          flex
          flex-wrap
          gap-8
        "
      >
        <div>
          <p className="text-4xl font-bold text-sky-400">
            20+
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Yillik tajriba
          </p>
        </div>

        <div>
          <p className="text-4xl font-bold text-sky-400">
            99.9%
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Tarmoq barqarorligi
          </p>
        </div>

        <div>
          <p className="text-4xl font-bold text-sky-400">
            24/7
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Texnik yordam
          </p>
        </div>
      </motion.div>
    </div>
  );
}