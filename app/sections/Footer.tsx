"use client";

import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.footer 
    className="text-foreground/90 relative flex w-full flex-col items-center justify-center text-center text-base font-name"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.7, ease: "easeOut"}}>
      <div className="w-full px-6 md:px-10 pt-4 pb-10 flex justify-between gap-10">
        <h2>@Holyarsenic</h2>
        <p className="text-sm md:text-base text-foreground/90">
          &copy; {new Date().getFullYear()} Rohan Kamat
        </p>
      </div>
    </motion.footer>
  )
}

export default Footer
