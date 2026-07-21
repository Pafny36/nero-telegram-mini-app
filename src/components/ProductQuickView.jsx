import { useEffect, useState } from "react";
import BottomSheet from "./BottomSheet";
import { formatPrice } from "../data/products";
import { CloseIcon } from "./icons";
import GarmentIcon from "./GarmentIcon";
import { hapticSelect } from "../lib/telegram";

export default function ProductQuickView({ product, onClose, onAdd }) {
  const [size, setSize] = useState(product?.sizes?.[0] ?? null);

  useEffect(() => {
    if (product) setSize(product.sizes[0]);
  }, [product]);

  return (
    <BottomSheet open={Boolean(product)} onClose={onClose}>
      {product && (
        <div className="px-5 pb-6">
          <div className="flex items-start justify-between">
            <div className="pr-6">
              <h2 className="text-lg tracking-tight">{product.name}</h2>
              <p className="mt-1 text-[13px] text-neutral-500">{formatPrice(product.price)}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 active:bg-neutral-100"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="relative mt-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl bg-[#F7F6F4]">
            <div
              aria-hidden="true"
              className="absolute h-[65%] w-[45%] rounded-full bg-black/[0.03] blur-2xl"
            />
            <GarmentIcon type={product.icon} className="relative h-[80%] text-neutral-800" />
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-neutral-500">{product.description}</p>

          <div className="mt-5">
            <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-neutral-400">Размер</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    hapticSelect();
                    setSize(s);
                  }}
                  className={`min-w-11 rounded-lg border px-3 py-2 text-[12.5px] transition-colors ${
                    s === size
                      ? "border-black bg-black text-white"
                      : "border-black/10 text-neutral-600 active:bg-neutral-100"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAdd(product, size)}
            className="mt-6 w-full rounded-lg bg-black py-3.5 text-[13.5px] font-medium tracking-wide text-white transition-transform active:scale-[0.98]"
          >
            Добавить в корзину &middot; {formatPrice(product.price)}
          </button>
        </div>
      )}
    </BottomSheet>
  );
}
