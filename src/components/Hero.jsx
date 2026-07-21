import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-md px-5 pb-8 pt-7"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
        Коллекция SS26 &middot; 14 предметов
      </p>
      <h1 className="font-serif-display mt-3 text-[2.6rem] italic leading-[1.05] tracking-tight">
        Тишина
        <br />
        как форма.
      </h1>
      <p className="mt-4 max-w-[30ch] text-[13.5px] leading-relaxed text-neutral-500">
        Ограниченный выпуск вещей без лишних деталей. Плотные ткани, чистые
        линии, один цвет.
      </p>
    </motion.section>
  );
}
