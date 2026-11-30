"use client";
import { useEffect, useState } from "react";
import { FaReact, FaNodeJs, FaGitAlt, FaSass } from "react-icons/fa";
import {
  SiNextdotjs,
  SiMysql,
  SiMongodb,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiExpress,
  SiDocker,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import dynamic from "next/dynamic";

const VelocityScroll = dynamic(
  () => import("./magicui/scroll-based-velocity"),
  { ssr: false },
);

const Skills = () => {
  const [setVisibleCards] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.getAttribute("data-index");
            if (index) {
              setVisibleCards((prev) => [...new Set([...prev, index])]);
            }
          }
        });
      },
      { threshold: 0.1 },
    );

    const cards = document.querySelectorAll(".skill-card");
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [setVisibleCards]);

  const skills = [
    {
      icon: <SiNextdotjs className="text-gray-900 text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Next.js",
      color: "bg-black",
      proficiency: 90,
    },
    {
      icon: <FaReact className="text-[#61DAFB] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "React",
      color: "bg-[#61DAFB]",
      proficiency: 95,
    },
    {
      icon: <SiTypescript className="text-[#3178C6] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "TypeScript",
      color: "bg-[#3178C6]",
      proficiency: 85,
    },
    {
      icon: <SiJavascript className="text-[#F7DF1E] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "JavaScript",
      color: "bg-[#F7DF1E]",
      proficiency: 95,
    },
    {
      icon: <FaNodeJs className="text-[#68A063] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Node.js",
      color: "bg-[#68A063]",
      proficiency: 85,
    },
    {
      icon: <TbBrandReactNative className="text-[#61DAFB] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "React Native",
      color: "bg-[#61DAFB]",
      proficiency: 80,
    },
    {
      icon: <SiTailwindcss className="text-[#06B6D4] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Tailwind CSS",
      color: "bg-[#06B6D4]",
      proficiency: 90,
    },
    {
      icon: <SiRedux className="text-[#764ABC] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Redux",
      color: "bg-[#764ABC]",
      proficiency: 80,
    },
    {
      icon: <SiExpress className="text-gray-900 text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Express",
      color: "bg-black",
      proficiency: 80,
    },
    {
      icon: <SiMongodb className="text-[#47A248] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "MongoDB",
      color: "bg-[#47A248]",
      proficiency: 85,
    },
    {
      icon: <SiPostgresql className="text-[#4169E1] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "PostgreSQL",
      color: "bg-[#4169E1]",
      proficiency: 75,
    },
    {
      icon: <SiMysql className="text-[#4479A1] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "MySQL",
      color: "bg-[#4479A1]",
      proficiency: 70,
    },
    {
      icon: <SiDocker className="text-[#2496ED] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Docker",
      color: "bg-[#2496ED]",
      proficiency: 65,
    },
    {
      icon: <FaGitAlt className="text-[#F05032] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Git",
      color: "bg-[#F05032]",
      proficiency: 90,
    },
    {
      icon: <SiFirebase className="text-[#FFCA28] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Firebase",
      color: "bg-[#FFCA28]",
      proficiency: 70,
    },
    {
      icon: <FaSass className="text-[#CC6699] text-3xl sm:text-5xl md:text-5xl lg:text-6xl" />,
      label: "Sass",
      color: "bg-[#CC6699]",
      proficiency: 85,
    },
  ];

  return (
    <section id="skills" className="py-2 bg-white">
      {isMounted && (
        <div className="relative flex w-full mt-4 flex-col items-center justify-center overflow-hidden py-6 sm:py-8 md:py-12">
          <VelocityScroll defaultVelocity={0.3} className="text-gray-900">
            <div className="flex items-center space-x-6 sm:space-x-8 md:space-x-12">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-1.5 sm:space-x-2"
                >
                  <div>{skill.icon}</div>
                  <span className="text-sm sm:text-xl md:text-2xl lg:text-2xl font-light whitespace-nowrap">
                    {skill.label}
                  </span>
                </div>
              ))}
            </div>
          </VelocityScroll>

          {/* White gradient overlays for light mode */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-white to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-white to-transparent z-20" />
        </div>
      )}
    </section>
  );
};

export default Skills;