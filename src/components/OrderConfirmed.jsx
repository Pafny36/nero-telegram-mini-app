import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon } from "./icons";
import { formatPrice } from "../data/products";

export default function OrderConfirmed({ open, orderNumber, total, onContinue }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex w-full max-w-xs flex-col items-center px-6 text-center"
          >
            <CheckIcon />
            <h2 className="font-serif-display mt-6 text-3xl italic">Готово</h2>
            <p className="mt-2 text-[13px] text-neutral-500">
              Заказ №{orderNumber} принят. Мы напишем в этот чат, когда он будет готов к отправке.
            </p>
            <p className="mt-4 text-[13px] tabular-nums text-neutral-400">
              Сумма заказа &middot; {formatPrice(total)}
            </p>

            <button
              type="button"
              onClick={onContinue}
              className="mt-8 w-full rounded-lg bg-black py-3.5 text-[13.5px] font-medium tracking-wide text-white transition-transform active:scale-[0.98]"
            >
              Продолжить покупки
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
