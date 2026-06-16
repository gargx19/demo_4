import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-[120] grid place-items-center bg-night"
          aria-live="polite"
          aria-busy="true"
        >
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(216,139,145,0.16),transparent_34%),linear-gradient(260deg,rgba(187,167,255,0.14),transparent_40%)]" />
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative px-8 text-center"
          >
            <p className="font-display text-6xl font-semibold text-gradient sm:text-7xl">demo 4</p>
            <div className="mx-auto mt-7 h-px w-64 origin-center animate-lineGlow bg-gradient-to-r from-transparent via-champagne to-transparent" />
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.24em] text-pearl/58">
              Preparing your luxury beauty experience
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
