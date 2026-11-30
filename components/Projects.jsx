import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const profile = "https://github.com/Chamindu24";

// The first four appear on the home page, so keep your strongest work at the top
export const projects = [
  {
    title: "Creator Boost",
    tech: ["Spring Boot", "Kafka", "WebSocket"],
    description: [
      "Creator Boost helps social media creators manage bookings and connect with clients in one place.",
      "Real-time messaging and secure payments support each booking. The platform is built with Spring Boot, Kafka, and WebSockets.",
    ],
    image: "/work2/creatorboost.jpg",
    hoverImage: "/works/creatorboost.png",
    link: "https://github.com/Creator-Boost",
  },
  {
    title: "Real-time Chat App",
    tech: ["Firebase", "Expo", "React Native"],
    description: [
      "A cross-platform chat app for keeping conversations and shared images in sync.",
      "Authentication protects accounts while Firebase synchronizes messages across React Native clients built with Expo.",
    ],
    image: "/work2/app.jpg",
    hoverImage: "/works/chat.jpg",
    link: `${profile}/chat-app`,
  },
  {
    title: "Shopzy E-Commerce",
    tech: ["Next.js", "MySQL"],
    description: [
      "An online storefront for a retail business selling electronics and toys.",
      "Customers can explore the catalog and purchase products through a full-stack application built with Next.js and MySQL.",
    ],
    image: "/work2/ecommece.jpg",
    hoverImage: "/works/ecommerce.png",
    link: `${profile}/E_commerce_29`,
  },
  {
    title: "Face Recognition Attendance",
    tech: ["Python", "AI", "Computer Vision"],
    description: [
      "An attendance tool that uses computer vision to identify people through facial recognition.",
      "It records attendance in real time and provides voice notifications, using Python and AI.",
    ],
    image: "/work2/face.jpg",
    hoverImage: "/works/face.png",
    link: `${profile}/face_recognition`,
  },
  {
    title: "Real-time Chat App",
    tech: ["Firebase", "Expo", "React Native"],
    description: [
      "A cross-platform chat app for keeping conversations and shared images in sync.",
      "Authentication protects accounts while Firebase synchronizes messages across React Native clients built with Expo.",
    ],
    image: "/work2/app.jpg",
    hoverImage: "/works/chat.jpg",
    link: `${profile}/chat-app`,
  },
  {
    title: "Shopzy Admin Dashboard",
    tech: ["Next.js", "Analytics", "MySQL"],
    description: [
      "Shopzy's admin dashboard gives staff a place to manage products, orders, and customer records.",
      "Analytics help monitor store activity. The dashboard is built with Next.js and MySQL.",
    ],
    image: "/work2/ecommerceadmin.jpg",
    hoverImage: "/works/ecommerceadmin.png",
    link: `${profile}/E_commerce_29_admin_web`,
  },
  {
    title: "AI-Powered Notepad",
    tech: ["Gemini API", "Next.js"],
    description: [
      "A digital notepad for capturing and organizing written notes.",
      "The Gemini API can summarize and improve text, bringing AI-assisted editing into a Next.js app.",
    ],
    image: "/work2/calc.jpg",
    hoverImage: "/works/calc.jpg",
    link: `${profile}/calculator_ai`,
  },
  {
    title: "Celestia25",
    tech: ["Next.js", "MongoDB", "Cloudinary"],
    description: [
      "A seat-booking experience for Celestia25's candlelight dinner event.",
      "Guests can reserve places online in an application built with Next.js, MongoDB, and Cloudinary.",
    ],
    image: "/work2/cel.jpg",
    hoverImage: "/works/Screenshot%20(370).png",
    link: `${profile}/admin-page`,
  },
  {
    title: "Travel Management System",
    tech: ["Next.js", "Node.js", "MongoDB"],
    description: [
      "A travel management app for organizing trip bookings and itinerary planning.",
      "It also includes user-management features, built with Next.js, Node.js, and MongoDB.",
    ],
    image: "/work2/travel.png",
    hoverImage: "/works/travel.png",
    link: profile,
  },
  {
    title: "Restaurant Website",
    tech: ["React", "Tailwind CSS", "Firebase"],
    description: [
      "A restaurant website that presents the menu and gives customers a way to make reservations.",
      "Firebase supports dynamic content alongside a front end built with React and Tailwind CSS.",
    ],
    image: "/work2/res.jpg",
    hoverImage: "/works/res.png",
    link: profile,
  },
  {
    title: "Real Estate Management System",
    tech: ["Next.js", "PostgreSQL", "Prisma"],
    description: [
      "A platform for organizing property listings and agent information.",
      "Analytics add operational insights, with a Next.js front end and PostgreSQL data managed through Prisma.",
    ],
    image: "/work2/real.jpg",
    hoverImage: "/works/real.png",
    link: profile,
  },
  {
    title: "Healthcare Management System",
    tech: ["Spring Boot", "React", "MySQL"],
    description: [
      "A healthcare system for maintaining patient records and coordinating appointments.",
      "Doctor-facing dashboards present relevant information in an application built with Spring Boot, React, and MySQL.",
    ],
    image: "/work2/medi.jpg",
    hoverImage: "/works/medi.png",
    link: profile,
  },
  {
    title: "LushWare Decision Intelligence",
    tech: ["Spring Boot", "React", "MySQL"],
    description: [
      "A LushWare website introducing its autonomous decision-intelligence services to organizations across several industries.",
      "It highlights predictive analytics, process automation, decision optimization, and real-time monitoring.",
    ],
    image: "/work2/lush.jpg",
    link: profile,
  },
];

export const ProjectCard = ({
  project,
  index = 0,
  heading: Heading = "h3",
  imageSizes = "(min-width: 1296px) 536px, (min-width: 1024px) calc(50vw - 64px), (min-width: 640px) calc(50vw - 48px), calc(100vw - 40px)",
}) => (
  <article className="group h-full overflow-hidden rounded-2xl border-0 border-neutral-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] focus-within:ring-2 focus-within:ring-red-600">
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col focus-visible:outline-none"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes={imageSizes}
          quality={90}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {project.hoverImage && (
          <Image
            src={project.hoverImage}
            alt=""
            fill
            sizes={imageSizes}
            quality={90}
            className="pointer-events-none object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/80 bg-white/95 text-xs font-semibold text-neutral-900 shadow-sm backdrop-blur"
        >
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Heading className="text-xl font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-red-600 sm:text-2xl">
          {project.title}
        </Heading>
        <div className="mt-3 space-y-3 text-sm leading-6 text-neutral-600 sm:text-[15px]">
          {project.description.map((paragraph, paragraphIndex) => (
            <p key={`${project.title}-description-${paragraphIndex}`}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto border-t border-neutral-100 pt-4">
          <span className="group/button relative inline-flex h-10 items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white pl-1 pr-5 transition-all duration-300 hover:border-[#F97316] group-hover:border-[#F97316] group-focus-visible:border-[#F97316]">
            <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0 group-focus-visible/button:translate-y-0" />
            <span className="relative z-10 flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg] group-focus-visible/button:scale-90">
              <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-7 group-focus-visible/button:translate-x-7">
                <ArrowUpRight size={14} className="shrink-0" />
                <ArrowUpRight
                  size={14}
                  className="absolute -translate-x-7 shrink-0"
                />
              </span>
            </span>
            <span className="relative z-10 ml-3 h-4 overflow-hidden">
              <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2 group-focus-visible/button:-translate-y-1/2">
                <span className="flex h-4 items-center text-xs font-semibold text-[#111111]">
                  {project.link === profile
                    ? "Explore GitHub profile"
                    : "View on GitHub"}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-4 items-center text-xs font-semibold text-white"
                >
                  {project.link === profile
                    ? "Explore GitHub profile"
                    : "View on GitHub"}
                </span>
              </span>
            </span>
          </span>
        </div>
      </div>
    </a>
  </article>
);

// Home Page Projects Section
const Projects = () => (
  <section id="projects" className="bg-white py-20 text-neutral-900 md:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-0">
      <div className="flex flex-col gap-6 border-t border-neutral-100 pt-12 md:pt-16 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold leading-[1] tracking-[-0.04em] sm:text-4xl lg:text-[3.5rem]">
            Software designed to solve real problems.
          </h2>
        </div>

        <div className="max-w-md lg:shrink-0">
          <p className="text-sm leading-7 text-neutral-600 sm:text-base">
            A selection of web, mobile, and AI projects built with a focus on
            useful features, thoughtful design, and maintainable engineering.
          </p>
          <Link
            href="/projects"
            className="group/button relative mt-5 inline-flex h-11 items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white pl-1 pr-5 transition-all duration-500 hover:scale-[1.02] hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
            <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
              <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-8">
                <ArrowRight size={14} className="shrink-0" />
                <ArrowRight
                  size={14}
                  className="absolute -translate-x-8 shrink-0"
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="relative z-10 ml-3 h-4 overflow-hidden">
              <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
                <span className="flex h-4 items-center text-xs font-semibold text-[#111111]">
                  View all projects
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-4 items-center text-xs font-semibold text-white"
                >
                  View all projects
                </span>
              </span>
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-16">
        {projects.slice(0, 2).map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            imageSizes="(min-width: 1296px) 536px, (min-width: 1024px) calc(50vw - 64px), (min-width: 640px) calc(50vw - 48px), calc(100vw - 40px)"
          />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
