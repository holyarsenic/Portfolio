"use client";

import MagneticButton from "@/components/ui/magnetic-button"
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {FaReact, FaNodeJs, FaGitAlt, FaGithub, FaHtml5, FaCss3Alt, FaDocker } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiJavascript, SiShadcnui, SiExpress, SiMongodb, SiCloudinary, SiC, SiCplusplus, SiVite, SiVercel, SiPostman, SiGreensock, SiFramer, SiPrisma  } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { IoIosArrowDown } from "react-icons/io";
import { motion } from "motion/react";
interface StackItem {
  title: string;
  icon: React.ReactNode;
  type: "language" | "frontend" | "backend" | "tool";
}

const stackItems: StackItem[] = [
  {
    title: "C",
    icon: <SiC />,
    type: "language",
  },
  {
    title: "C++",
    icon: <SiCplusplus />,
    type: "language",
  },
  {
    title: "JavaScript",
    icon: <SiJavascript />,
    type: "language",
  },
  {
    title: "TypeScript",
    icon: <SiTypescript />,
    type: "language",
  },
  {
    title: "HTML5",
    icon: <FaHtml5 />,
    type: "frontend",
  },
  {
    title: "CSS3",
    icon: <FaCss3Alt />,
    type: "frontend",
  },
  {
    title: "Tailwind CSS",
    icon: <SiTailwindcss />,
    type: "frontend",
  },
  {
    title: "GSAP",
    icon: <SiGreensock />,
    type: "frontend"
  },
  {
    title: "Motion",
    icon: <SiFramer />,
    type: "frontend"
  },
  {
    title: "React",
    icon: <FaReact />,
    type: "frontend",
  },
  {
    title: "Next.js",
    icon: <SiNextdotjs />,
    type: "frontend",
  },
  {
    title: "Vite",
    icon: <SiVite />,
    type: "frontend",
  },
  {
    title: "Node.js",
    icon: <FaNodeJs />,
    type: "backend",
  },
  {
    title: "Express",
    icon: <SiExpress />,
    type: "backend",
  },
  {
    title: "MongoDB",
    icon: <SiMongodb />,
    type: "backend",
  },
  {
    title: "Postgresql",
    icon: <BiLogoPostgresql />,
    type: "backend",
  },
  {
    title: "Prisma",
    icon: <SiPrisma />,
    type: "backend",
  },
  {
    title: "Docker",
    icon: <FaDocker />,
    type: "backend"
  },
  {
    title: "Cloudinary",
    icon: <SiCloudinary />,
    type: "backend",
  },
  {
    title: "Shadcn UI",
    icon: <SiShadcnui />,
    type: "frontend",
  },
  {
    title: "Vercel",
    icon: <SiVercel />,
    type: "tool",
  },
  {
    title: "Postman",
    icon: <SiPostman />,
    type: "tool",
  },
  {
    title: "Git",
    icon: <FaGitAlt />,
    type: "tool",
  },
  {
    title: "GitHub",
    icon: <FaGithub />,
    type: "tool",
  }
];

const filters = [
  { label: "All", value: "all" },
  { label: "Languages", value: "language" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "Tools", value: "tool" },
];

const TechStack = () => {

  const [activeFilter, setActiveFilter] = useState("all");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <motion.section 
    className="min-h-h-110 md:min-h-67 relative w-full overflow-hidden px-6 md:px-10 py-10"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.25, ease: "easeOut"}}>
      <div className="relative w-full flex justify-between items-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-blue-400 dark:text-blue-300">
          Tech Stack
        </h2>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-2 py-2 md:px-4 md:py-4 text-xs md:text-sm font-semibold">
              
          <span>{filters.find((f) => f.value === activeFilter)?.label}</span>
          <span className="text-sm md:text-lg">
            <IoIosArrowDown />
          </span>

        </Button>

        {dropdownOpen && (
          <div className="absolute right-0 top-11 z-50 w-40 h-47 overflow-hidden rounded-xl border border-white/20 bg-gray-50 dark:bg-[#111] p-1.5 shadow-xl">
            {filters.map((filter, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveFilter(filter.value);
                  setDropdownOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-sm transition-colors ${
                  activeFilter === filter.value
                    ? "bg-blue-300/10 text-blue-300"
                    : "text-black/70 dark:text-white/70 dark:hover:bg-white/5 hover:bg-black/5 dark:hover:text-white hover:text-black/60"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 py-5">
        {stackItems.filter((stack) => activeFilter === "all" || stack.type === activeFilter).map((stack, i) => (
          <MagneticButton
            key={i}
            variant="outline"
            className="h-8 md:h-10 px-4 bg-blue-100 text-black/70 dark:text-white/70 transition-all hover:text-blue-300 rounded-none">
            <div className="flex items-center gap-2">
              <span className="text-sm md:text-lg">
                {stack.icon}
              </span>

              <span className="text-xs md:text-sm font-medium whitespace-nowrap">
                {stack.title}
              </span>
            </div>
          </MagneticButton>
        ))}
      </div>
    </motion.section>
  );
};

export default TechStack
