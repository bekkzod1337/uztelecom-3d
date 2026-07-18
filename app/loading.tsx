"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FINAL_TEXT = "UZTELECOM";
const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*!?<>+-=";

export default function Loading() {
  const [text, setText] = useState("");
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let frame = 0;

    const decode = setInterval(() => {
      frame += 0.35;

      const output = FINAL_TEXT.split("")
        .map((letter, index) => {
          if (index < frame) return letter;

          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setText(output);

      if (frame >= FINAL_TEXT.length) {
        clearInterval(decode);
        setText(FINAL_TEXT);
      }
    }, 40);

    return () => clearInterval(decode);
  }, []);

  useEffect(() => {
    let value = 0;

    const timer = setInterval(() => {
      value += Math.random() * 7 + 2;

      if (value >= 100) {
        value = 100;
        clearInterval(timer);

        setTimeout(() => {
          setFinished(true);
        }, 700);
      }

      setProgress(Math.floor(value));
    }, 70);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!finished && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
            },
          }}
        >
          {/* Background Glow */}
          <div className="absolute h-[500px] w-[500px] rounded-full bg-sky-500/20 blur-[180px]" />

          <div className="relative flex flex-col items-center gap-8">
            <motion.h1
              className="
                text-5xl
                md:text-7xl
                font-black
                tracking-[0.4em]
                text-sky-400
                drop-shadow-[0_0_25px_rgba(0,170,255,0.8)]
                select-none
              "
            >
              {text}
            </motion.h1>

            <div className="w-[320px]">
              <div className="h-[4px] rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-sky-400"
                  animate={{
                    width: `${progress}%`,
                  }}
                  transition={{
                    ease: "easeOut",
                  }}
                />
              </div>

              <div className="mt-3 flex justify-between text-xs tracking-[0.3em] text-white/60">
                <span>LOADING</span>

                <motion.span
                  key={progress}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {progress}%
                </motion.span>
              </div>
            </div>

            <motion.div
              animate={{
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="text-white/30 text-sm tracking-[0.35em]"
            >
              CONNECTING FUTURE
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}