import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Splash } from "@/components/Splash";
import { ToastProvider } from "@/components/Toast";
import { HomePage } from "@/pages/HomePage";

export default function App() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  // Short branded splash, then fade the page in.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), reduce ? 150 : 950);
    return () => window.clearTimeout(id);
  }, [reduce]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <AnimatePresence mode="wait">
            {ready ? (
              <motion.div
                key="page"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <HomePage />
              </motion.div>
            ) : (
              <Splash key="splash" />
            )}
          </AnimatePresence>
        </ToastProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
