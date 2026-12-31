"use client";

import Image from "next/image";
import Profile from "@/public/profile.jpg";
import ProfileLite from "@/public/Profile-lite.png";
import Banner from "@/public/banner.png";
import { motion } from "motion/react"
import { FlipWords } from "@/components/ui/flip-words";
import { Meteors } from "@/components/ui/meteors";
import { NahLarp } from "anistix";

const Intro = () => {
  return (
    <motion.section 
    className="relative w-full overflow-hidden px-6 md:px-10 pt-20 pb-4"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.25, ease: "easeOut"}}>

      <div className="relative h-full md:h-60 w-full overflow-hidden">
      
        <div className="absolute -top-10 inset-x-0 bottom-0 z-0">
          <Meteors
            className="absolute inset-0"
            angle={250}
            number={10}
            maxDelay={2.5}
          />
        </div>
        
        <Image
          src={Banner}
          alt="Rohan Kamat portfolio banner"
          loading="eager"
          className="z-10 w-full h-full object-cover"
        />
      
        <div className="absolute inset-0 z-20 bg-linear-to-t from-blue-50 via-blue-50/10 dark:from-black/95 dark:via-black/10 to-transparent" />
      </div>

      <div className="relative -mt-22 z-30">

        <div className="flex flex-col md:flex-row items-center md:items-end gap-5 px-8">

          <div className="relative rounded-full border-4 border-blue-300 p-1">
            <motion.div
              whileHover={{ scale: 1.15, rotate: 6, y: -4 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="absolute -top-8 -right-12 z-10 cursor-pointer select-none md:-top-10 md:-right-14"
            >
              <NahLarp
                size={64}
                aria-hidden="true"
                className="drop-shadow-md md:h-20 md:w-20"
              />
            </motion.div>
            <Image
              src={ProfileLite}
              alt="Rohan Kamat"
              width={120}
              height={120}
              priority
              loading="eager"
              className="h-25 w-25 md:h-30 md:w-30 rounded-full object-cover dark:hidden"
            />

            <Image
              src={Profile}
              alt="Rohan Kamat"
              width={120}
              height={120}
              priority
              loading="eager"
              className="hidden h-25 w-25 md:h-30 md:w-30 rounded-full object-cover dark:block"
            />
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-3xl md:text-5xl font-name text-black dark:text-white">
              Rohan Kamat
            </h1>

            <FlipWords
              className="text-xl md:text-2xl text-blue-400 dark:text-blue-300"
              words={[
                "Full-Stack Web Developer",
                "Backend Developer",
                "Building Scalable Web Apps",
              ]}
            />
          </div>

        </div>
        <p className="mt-4 w-full text-base md:text-lg leading-relaxed md:leading-8 text-gray-800 dark:text-gray-100 text-justify">
          What&apos;s good, I&apos;m Rohan, a 2nd-year CS student who spends way
          too much time building things on the web. I work with{" "}
          <span className="text-blue-400 dark:text-blue-300 font-medium">
            React and Next.js
          </span>{" "}
          on the frontend and{" "}
          <span className="text-blue-400 dark:text-blue-300 font-medium">
            Node.js, Express, and MongoDB
          </span>{" "}
          on the backend, mostly chasing whatever idea sounds fun enough to
          actually build out.
          <br />
          <br />
          Lately I&apos;ve been deep into open source with orgs like AOSSIE and
          RocketChat, shipping my own UI packages like AniStix, and messing
          around with clean animations and retro pixel vibes. Still learning new
          stuff every week, breaking a few things on the way, and trying to make
          the web feel a little less boring.
        </p>
      </div>
    </motion.section>
  );
};

export default Intro;
