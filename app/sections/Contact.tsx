"use client";

import { FaEnvelope, FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { GrDocumentText } from "react-icons/gr";
import GithubGraph from "@/components/Github/GithubGraph";
import { motion } from "motion/react";
import ContactButton from "@/components/ui/contact-button";

const contactItems = [
  {
    icon: <FaGithub className="text-[17px] shrink-0" />,
    text: "GitHub",
    url: "https://github.com/holyarsenic",
    layoutClass: "col-span-1",
  },
  {
    icon: <FaLinkedin className="text-[17px] shrink-0" />,
    text: "LinkedIn",
    url: "https://www.linkedin.com/in/rohankt4/",
    layoutClass: "col-span-1",
  },
  {
    icon: <FaXTwitter className="text-[17px] shrink-0" />,
    text: "Twitter",
    url: "https://x.com/holyarsenic",
    layoutClass: "col-span-1",
  },
  {
    icon: <FaEnvelope className="text-[17px] shrink-0" />,
    text: "Email",
    url: "mailto:rohankamat7986@gmail.com",
    layoutClass: "col-span-1",
  },
  {
    icon: <GrDocumentText className="text-[17px] shrink-0" />,
    text: "Resume",
    url: "https://docs.google.com/document/d/1hQSUhnqf73h3YUt0tmuuhuZhJH08YVwI/edit?usp=sharing&ouid=116198069867170641290&rtpof=true&sd=true",
    layoutClass: "col-span-2 md:col-span-1",
  },
];

const Contact = () => {
  return (
    <motion.section className="relative w-full px-6 md:px-10 pt-4 pb-10" id="contact"
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.25, ease: "easeOut"}}>
      
      <h2 className="w-full text-2xl md:text-3xl font-bold text-blue-400 dark:text-blue-300">Contact</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 w-full gap-2 pt-4 pb-8">

        {contactItems.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full ${item.layoutClass}`}>
            <ContactButton>
              {item.icon}
              <span>{item.text}</span>
            </ContactButton> 
          </a>
        ))}

      </div>

      <GithubGraph />
    </motion.section>
  )
}

export default Contact
