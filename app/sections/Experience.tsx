"use client";

import { motion } from "motion/react";

const Experience = () => {
  return (
    <motion.section 
    className="relative w-full overflow-hidden px-6 md:px-10 py-10"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.7, ease: "easeOut"}}>
      <h2 className="w-full text-2xl md:text-3xl font-bold text-blue-300 mb-10">Work with me</h2>  
        
        <div className="w-full pt-4 px-0 md:px-4">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">
            Have a project{' '}
            <span className="text-xl md:text-2xl text-gray-400 dark:text-gray-500">in mind?</span>
          </h2>

        <div className="w-full">
          <div>
            <p className="text-base text-gray-500 dark:text-gray-200 md:text-base">
              Feel free to reach out through any of these platforms. Whether
              you have an idea, a project, or just want to connect, I&apos;d love
              to hear from you.
            </p>
          </div>
        </div>
        
      </div>
    </motion.section>
  );
}

export default Experience;