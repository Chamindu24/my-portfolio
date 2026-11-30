import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects, ProjectCard } from "../../components/Projects";

export const metadata = {
  title: "Projects | Chamindu Sathsara",
  description: "Web, mobile and AI projects by Chamindu Sathsara.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white pb-24 pt-24 text-neutral-900 md:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-0">
        <Link
          href="/#projects"
          className="group/button relative inline-flex h-11 items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white pl-1 pr-5 transition-all duration-500 hover:scale-[1.02] hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
          <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
            <span className="flex items-center transition-transform duration-500 group-hover/button:-translate-x-8">
              <ArrowLeft size={14} className="shrink-0" />
              <ArrowLeft
                size={14}
                className="absolute translate-x-8 shrink-0"
                aria-hidden="true"
              />
            </span>
          </span>
          <span className="relative z-10 ml-3 h-4 overflow-hidden">
            <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
              <span className="flex h-4 items-center text-xs font-semibold text-[#111111]">
                Back to portfolio
              </span>
              <span
                aria-hidden="true"
                className="flex h-4 items-center text-xs font-semibold text-white"
              >
                Back to portfolio
              </span>
            </span>
          </span>
        </Link>

        <header className="relative mt-10 overflow-hidden rounded-[2rem] bg-[#f5f5f3] text-neutral-900 md:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-neutral-300/70 sm:h-96 sm:w-96"
          />

          <div className="relative grid gap-8 px-5 py-8 sm:gap-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-14">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-white/70 px-3.5 py-2 text-xs font-medium text-neutral-600">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                Project archive
              </p>
              <h1 className="mt-7 max-w-3xl text-3xl font-semibold leading-[1.04] tracking-[-0.05em] sm:text-5xl md:text-6xl lg:text-[4.5rem]">
                Ideas, engineered{" "}
                <span className="text-[#F97316]">to matter.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-md text-sm leading-7 text-neutral-600 sm:text-base">
                Explore web, mobile, and AI projects shaped around practical
                problems, thoughtful design, and reliable engineering.
              </p>
              <div className="mt-8 flex flex-col gap-3 border-t border-neutral-300 pt-5 min-[400px]:flex-row min-[400px]:items-end min-[400px]:justify-between">
                <span className="text-sm text-neutral-500">
                  Web · Mobile · AI
                </span>
                <span className="text-3xl font-semibold tracking-tight text-neutral-950">
                  {String(projects.length).padStart(2, "0")}
                  <span className="ml-2 text-sm font-normal text-neutral-500">
                    projects
                  </span>
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 md:gap-x-8 md:gap-y-14 md:mt-16">
          {projects.map((project, index) => (
            <ProjectCard
              key={`${project.title}-${index}`}
              project={project}
              index={index}
              heading="h2"
              imageSizes="(min-width: 1280px) 624px, (min-width: 1024px) calc(50vw - 16px), (min-width: 768px) calc(50vw - 36px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
