'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type ReactNode, useLayoutEffect, useState } from 'react';
import { isFirstLoad, markMotionReady } from '@/components/home/motion';

/**
 * Route content enter for /, /modding and /agents. The App Router mounts a new template on
 * every navigation while the layout (and its header) persists. The first load of a document
 * renders as-is, so the server HTML never starts hidden; the hero intro covers that case.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const [enter] = useState(() => !isFirstLoad());

  useLayoutEffect(() => {
    markMotionReady();
  }, []);

  return (
    <motion.div
      className="flex flex-1 flex-col"
      initial={enter && !reduceMotion ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
