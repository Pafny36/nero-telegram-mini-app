import { motion } from "framer-motion";
import { BagIcon } from "./icons";

export default function Header({ cartCount, onCartClick }) {
  return (
    <header className="safe-top sticky top-0 z-30 border-b border-black/[0.06] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-center justify-between px-5 py-4">
        <span className="font-serif-display text-2xl tracking-tight">NERO</span>

        <button
          type="button"
          onClick={onCartClick}
          aria-label="Открыть корзину"
          className="relative -mr-2 flex h-10 w-10 items-center justify-center rounded-full transition-transform active:scale-90"
        >
          <BagIcon />
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-medium text-white"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </div>
    </header>
  );
}
