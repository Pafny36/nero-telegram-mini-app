import { AnimatePresence, motion } from "framer-motion";
import BottomSheet from "./BottomSheet";
import { formatPrice } from "../data/products";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon } from "./icons";
import GarmentIcon from "./GarmentIcon";
import { useCart } from "../context/CartContext";

function CartRow({ line }) {
  const { setQty, removeItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-3 border-b border-black/[0.06] py-4 first:pt-0"
    >
      <div className="relative flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F7F6F4]">
        <GarmentIcon type={line.icon} className="h-[85%] text-neutral-800" />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[13px] leading-tight">{line.name}</p>
            <p className="mt-0.5 text-[11.5px] text-neutral-400">Размер {line.size}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(line.key)}
            aria-label="Удалить товар"
            className="text-neutral-300 active:text-neutral-600"
          >
            <CloseIcon width={14} height={14} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full border border-black/10 px-1 py-1">
            <button
              type="button"
              onClick={() => setQty(line.key, line.qty - 1)}
              aria-label="Уменьшить количество"
              className="flex h-5 w-5 items-center justify-center active:opacity-50"
            >
              <MinusIcon width={12} height={12} />
            </button>
            <span className="w-3 text-center text-[12px] tabular-nums">{line.qty}</span>
            <button
              type="button"
              onClick={() => setQty(line.key, line.qty + 1)}
              aria-label="Увеличить количество"
              className="flex h-5 w-5 items-center justify-center active:opacity-50"
            >
              <PlusIcon width={12} height={12} />
            </button>
          </div>
          <p className="text-[13px] tabular-nums">{formatPrice(line.price * line.qty)}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { lines, subtotal } = useCart();

  return (
    <BottomSheet open={open} onClose={onClose}>
      <div className="flex items-center justify-between px-5 pb-4">
        <h2 className="text-[15px] tracking-tight">Корзина</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть корзину"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 active:bg-neutral-100"
        >
          <CloseIcon />
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-5 pb-10 pt-4 text-center">
          <BagIcon width={28} height={28} className="text-neutral-300" />
          <p className="text-[13px] text-neutral-400">Корзина пуста</p>
        </div>
      ) : (
        <>
          <div className="px-5">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <CartRow key={line.key} line={line} />
              ))}
            </AnimatePresence>
          </div>

          <div className="px-5 pb-6 pt-2">
            <div className="flex items-center justify-between border-t border-black/[0.06] py-3 text-[13.5px]">
              <span className="text-neutral-500">Доставка</span>
              <span>Бесплатно</span>
            </div>
            <div className="flex items-center justify-between pb-5 text-[15px]">
              <span>Итого</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full rounded-lg bg-black py-3.5 text-[13.5px] font-medium tracking-wide text-white transition-transform active:scale-[0.98]"
            >
              Оформить заказ
            </button>
          </div>
        </>
      )}
    </BottomSheet>
  );
}
