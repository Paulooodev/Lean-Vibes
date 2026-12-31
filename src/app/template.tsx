"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function Template({ children }: { children: ReactNode }) {
    return (
     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}>
      {children}
    </motion.div>   
    )
}