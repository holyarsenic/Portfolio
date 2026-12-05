"use client";

import Image from "next/image";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <motion.footer
      initial="initial"
      whileHover="hover"
      className="relative w-full px-2 sm:px-4 md:px-6 overflow-hidden text-center text-base font-name"
    >
      <div className="relative w-full overflow-hidden">
        <motion.div
          variants={{
            initial: { y: 0 },
            hover: { y: 18 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Image
            src="/Footer.png"
            alt="Ocean waves background"
            width={1920}
            height={1080}
            className="w-full h-auto block opacity-85 dark:opacity-90 pointer-events-none select-none"
          />
        </motion.div>

        <div className="absolute inset-0 bg-linear-to-t from-blue-50/80 via-transparent to-transparent dark:from-black/80 dark:via-transparent dark:to-transparent pointer-events-none" />

        <div className="absolute bottom-0 inset-x-0 z-10 flex w-full items-center justify-between gap-10 px-4 md:px-6 pt-4 pb-8">
          <h2>@Holyarsenic</h2>
          <p className="text-sm md:text-base text-foreground/90">
            &copy; {new Date().getFullYear()} Rohan Kamat
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
