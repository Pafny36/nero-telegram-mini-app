import { AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";

export default function BentoGrid({ products, onOpen, onQuickAdd }) {
  if (products.length === 0) {
    return (
      <div className="px-5 py-20 text-center text-[13px] text-neutral-400">
        В этой категории пока пусто.
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-md grid-cols-2 gap-3 px-5 pb-8">
      <AnimatePresence>
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onOpen={onOpen}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
