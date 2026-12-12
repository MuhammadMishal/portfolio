import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";

export function BackToTop() {
  const visible = useScrolled(900);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          whileHover={{ y: -3 }}
          className="glass fixed bottom-6 right-5 z-40 grid size-11 place-items-center rounded-full text-fg shadow-lg shadow-black/20 sm:right-8"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
