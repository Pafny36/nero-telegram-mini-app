import { AnimatePresence, motion } from "framer-motion";
import { formatPrice } from "../data/products";

export default function CheckoutBar({ count, subtotal, onOpenCart, onCheckout }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.06] bg-white/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-md items-center gap-3 px-5 py-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="flex flex-1 flex-col items-start active:opacity-60"
            >
              <span className="text-[11px] uppercase tracking-[0.12em] text-neutral-400">
                {count} {count === 1 ? "товар" : "товара"}
              </span>
              <span className="text-[14px] tabular-nums">{formatPrice(subtotal)}</span>
            </button>
            <button
              type="button"
              onClick={onCheckout}
              className="rounded-lg bg-black px-6 py-3 text-[13px] font-medium tracking-wide text-white transition-transform active:scale-[0.97]"
            >
              Оформить
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
