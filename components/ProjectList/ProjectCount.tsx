import { ProjectCardProps } from "./ProjectCard";

const ProjectCount: ProjectCardProps[] = [
   {
    name: "Void UI",
    title: "AI-Powered UI Component Library",
    description:
      "Void UI — creates polished, animated interfaces from simple prompts, turning your ideas into interactive experiences with ready-to-use components and smooth motion.",
    image: "/Project5.png",
    tags: ["Nextjs", "Gemini", "Motion", "React Router", "Tailwind CSS", "Nodejs", "Express", "MongoDb"],
    liveLink: "https://voidui.space",
    gitHubLink: "https://github.com/holyarsenic/Void-AI",
    isLive: true,
  },
  {
    name: "Shuriken",
    title: "Full-Stack Social Web App",
    description:
      "A social platform for image discovery and community engagement, with protected routing, auth context, and push notifications.",
    image: "/Project4.png",
    tags: ["Node.js", "React", "React Router", "Tailwind CSS", "Express", "MongoDb"],
    liveLink: "https://shuriken-nine.vercel.app/", 
    gitHubLink: "https://github.com/holyarsenic/Shuriken",
    isLive: true,
  },
  {
    name: "Road-City",
    title: "Travel Landing Page",
    description:
      "A modern, responsive landing page for a travel/road-trip concept site.",
    image: "/Project3.png",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    liveLink: "https://road-city.vercel.app/", 
    gitHubLink: "https://github.com/holyarsenic/Road-City",
    isLive: true,
  },
  {
    name: "Snoopy",
    title: "AI-Powered Messaging Assistant",
    description:
      "An AI-powered chatbot that makes social conversations effortless with smart replies, context awareness, personalized tones, and automated messaging assistance.",
    image: "/Thumbnail.png",
    tags: ["TypeScript", "Node.js", "AI", "Chatbot"],
    liveLink: "",
    gitHubLink: "https://github.com/holyarsenic/Snoopy",
    isLive: false,
    isBuilding: true
  },
  {
    name: "AniStix",
    title: "AniStix — Anime Sticker Library",
    description:
      "An open-source anime sticker npm Package library featuring customizable React components, interactive previews, and SVG exports for modern web interfaces.",
    image: "/Thumbnail.png",
    tags: ["Next.js", "React", "TypeScript", "SVG"],
    liveLink: "",
    gitHubLink: "https://github.com/holyarsenic/AniStix",
    isLive: false,
    isBuilding: true
  },
];

export default ProjectCount;
   