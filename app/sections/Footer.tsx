"use client";

import Image from "next/image";

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden text-center text-base font-name px-6 pt-4">
      <Image
        src="/Footer.png"
        alt="Ocean waves background"
        width={1920}
        height={1080}
        className="w-full h-auto block opacity-85 dark:opacity-60 pointer-events-none select-none"
      />

      <div className="absolute inset-0 bg-linear-to-t from-blue-50/80 via-transparent to-transparent dark:from-black/80 dark:via-transparent dark:to-transparent pointer-events-none" />

      <div className="absolute bottom-0 inset-x-0 z-10 flex w-full items-center justify-between gap-10 px-6 md:px-10 pt-4 pb-8">
        <h2>@Holyarsenic</h2>
        <p className="text-sm md:text-base text-foreground/90">
          &copy; {new Date().getFullYear()} Rohan Kamat
        </p>
      </div>
    </footer>
  );
};

export default Footer;
