import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Toast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDismiss, 2200);
    return () => clearTimeout(t);
  }, [message, onDismiss]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[72px] z-50 flex justify-center px-5">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-full bg-black px-4 py-2 text-[12.5px] text-white shadow-[0_4px_16px_rgba(0,0,0,0.18)]"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
