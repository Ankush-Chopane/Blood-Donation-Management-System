import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';

const Loader = () => {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#060C16]/90 backdrop-blur-xl px-6"
          role="status"
          aria-label="Loading Every Drop Counts"
          initial={shouldReduceMotion ? false : { opacity: 1 }}
          exit={shouldReduceMotion ? {} : { opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex min-w-[280px] flex-col items-center rounded-[2rem] border border-white/10 bg-[#111A29]/85 px-10 py-12 text-center shadow-[0_28px_70px_rgba(2,8,23,0.55)] backdrop-blur-2xl">
            <motion.div
              animate={shouldReduceMotion ? {} : { scale: [1, 1.12, 1], rotate: [0, -4, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="rounded-full bg-[#EF233C]/15 p-5 text-[#EF233C] shadow-[0_0_30px_rgba(239,35,60,0.45)]"
            >
              <FiHeart className="text-[2.5rem]" />
            </motion.div>
            <div className="my-6 h-[32px] w-[190px] text-[#EF233C]">
              <svg viewBox="0 0 100 20" className="h-full w-full" aria-hidden="true">
                <motion.path
                  d="M0,10 L35,10 L38,7 L42,13 L45,3 L49,17 L52,8 L56,12 L59,10 L100,10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.7 }}
                  animate={shouldReduceMotion ? {} : { pathLength: 1, opacity: 1 }}
                  transition={{ repeat: Infinity, duration: 1.35, ease: 'linear' }}
                />
              </svg>
            </div>
            <p className="text-[0.95rem] font-semibold uppercase tracking-[0.28em] text-[#E8F0F8]/85">
              Preparing Care Network
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Loader;
