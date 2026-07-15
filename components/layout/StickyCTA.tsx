"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall } from "lucide-react";
import Button from "@/components/ui/Button";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
        >
          <div className="glass border-t border-white/10 px-4 py-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">Ready to grow your business?</p>
              <p className="text-white/50 text-[11px] truncate">Free consultation, no obligation.</p>
            </div>
            <Button href="/contact" size="sm" icon={false} className="shrink-0 !px-5">
              <PhoneCall className="w-4 h-4" /> Book Now
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
