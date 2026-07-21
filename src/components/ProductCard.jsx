import { motion } from "framer-motion";
import { formatPrice } from "../data/products";
import { PlusIcon } from "./icons";
import GarmentIcon from "./GarmentIcon";
import { haptic } from "../lib/telegram";

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] },
  }),
};

const tagStyles = {
  NEW: "bg-black text-white",
  SALE: "bg-white text-black border border-black",
};

export default function ProductCard({ product, index, onOpen, onQuickAdd }) {
  const isWide = product.shape === "wide";

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      className={`group relative ${isWide ? "col-span-2" : "col-span-1"}`}
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="block w-full overflow-hidden rounded-xl border border-black/[0.07] bg-neutral-50 text-left transition-shadow active:shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
      >
        <div
          className={`relative flex w-full items-center justify-center overflow-hidden bg-[#F7F6F4] ${isWide ? "aspect-[21/10]" : "aspect-[3/4]"}`}
        >
          <div
            aria-hidden="true"
            className="absolute h-[70%] w-[70%] rounded-full bg-black/[0.03] blur-2xl"
          />
          <GarmentIcon
            type={product.icon}
            className={`relative text-neutral-800 transition-transform duration-500 ease-out group-active:scale-95 ${isWide ? "h-[78%]" : "h-[62%]"}`}
          />
          {product.tag && (
            <span
              className={`absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] ${tagStyles[product.tag]}`}
            >
              {product.tag}
            </span>
          )}

          <span
            role="button"
            tabIndex={0}
            aria-label={`Быстро добавить ${product.name} в корзину`}
            onClick={(e) => {
              e.stopPropagation();
              haptic("light");
              onQuickAdd(product);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.stopPropagation();
                onQuickAdd(product);
              }
            }}
            className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-black shadow-[0_1px_4px_rgba(0,0,0,0.12)] transition-transform active:scale-90"
          >
            <PlusIcon />
          </span>
        </div>

        <div className="px-3 py-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[13px] leading-tight tracking-tight">{product.name}</h3>
          </div>
          <p className="mt-1 text-[12.5px] text-neutral-500">{formatPrice(product.price)}</p>
        </div>
      </button>
    </motion.article>
  );
}
