"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Mail, Phone } from "lucide-react";

const jobs = [
  {
    company: "Keen Mind Mobile Solutions",
    role: "Software Engineer Intern",
    active: true,
    desc: "Delivered mobile-centric infrastructure and optimized backend response times.",
  },
  {
    company: "LushWare Organization",
    role: "Full Stack Developer",
    active: true,
    desc: "Architected end-to-end web platforms, custom client workflows, and scalable APIs.",
  },
  {
    company: "Construx Solutions",
    role: "Full Stack Developer",
    active: true,
    desc: "Engineered reliable production web applications with clean frontend execution and structured backend architecture.",
  },
];

const education = [
  {
    school: "University of Moratuwa",
    detail: "BSc (Hons) Computer Science & Engineering",
    meta: "Level 04 Undergraduate · Faculty of Engineering",
  },
  {
    school: "Beliatta Central College",
    detail: "Secondary Education · Physical Science",
    meta: "Distinction",
  },
];

const skillCategories = [
  {
    group: "Languages",
    skills: ["Python", "Java", "TypeScript", "JavaScript", "C#", "C++", "SQL"],
  },
  {
    group: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "ASP.NET Core",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "JWT & OAuth",
      "Microservices",
    ],
  },
  {
    group: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    group: "Mobile",
    skills: ["Flutter", "React Native", "Dart", "Responsive Design"],
  },
  {
    group: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Firebase", "Redis"],
  },
  {
    group: "AI & Machine Learning",
    skills: [
      "Python (AI/ML)",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "OpenAI API",
      "Prompt Engineering",
      "Model Fine-tuning",
      "Data Preprocessing",
    ],
  },
  {
    group: "DevOps & Tools",
    skills: ["Git", "GitHub", "Docker", "CI/CD", "Linux", "Vercel", "Netlify"],
  },
  {
    group: "Design & Architecture",
    skills: [
      "UI/UX Design",
      "System Design",
      "Scalable Architecture",
      "Performance Optimization",
      "Clean Code",
    ],
  },
];

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "chamindus.22@cse.mrt.ac.lk",
    href: "mailto:chamindus.22@cse.mrt.ac.lk",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 71 927 8827",
    href: "tel:+94719278827",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Chamindu24",
    href: "https://github.com/Chamindu24",
  },
];

const ease = [0.22, 1, 0.36, 1];

const About = () => {
  const [copied, setCopied] = useState(false);
  const [activeTier, setActiveTier] = useState("all");

  const coreGroups = ["Languages", "Frontend", "Backend", "Mobile"];
  const visibleSkills =
    activeTier === "all"
      ? skillCategories
      : activeTier === "core"
      ? skillCategories.filter((c) => coreGroups.includes(c.group))
      : skillCategories.filter((c) => !coreGroups.includes(c.group));

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("chamindus.22@cse.mrt.ac.lk");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="about"
      className="bg-[#ffffff] py-20 text-neutral-900 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Gallery Plinth Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease }}
          className="group relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-[#f5f5f3] p-7 transition-colors duration-300 hover:bg-[#FFF7ED] sm:p-11 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-0 w-2/3 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 z-0 h-72 w-72 rounded-full border border-neutral-300/70 sm:h-96 sm:w-96"
          />

          <div className="relative z-10">
            {/* Top Index Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-white/70 px-3.5 py-2 text-xs font-medium text-neutral-600">
                <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                About · Chamindu Sathsara
              </p>
            </div>

            {/* Statement */}
            <div className="mt-8 max-w-4xl">
              <h2 className="text-3xl font-semibold leading-[1.13] tracking-tight text-neutral-900 sm:text-5xl lg:text-[3rem]">
                I’m Chamindu Sathsara, a{" "}
                <span className="text-[#F97316]">software engineer</span>{" "}
                building AI-ready products from idea to production.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                I’m a Computer Science &amp; Engineering undergraduate at the
                University of Moratuwa, Sri Lanka. I work across web, mobile,
                backend and AI tools to solve real problems, with a focus on
                system design, performance and thoughtful user experience.
              </p>
            </div>

            {/* Bottom Contact Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-neutral-300/70 pt-7">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#F97316] sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    chamindus.22@cse.mrt.ac.lk
                  </>
                )}
              </button>

              {contacts.slice(1).map((item) => {
                const Icon = item.icon;
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group/link inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-medium text-neutral-800 transition-colors hover:text-[#F97316] sm:text-sm"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#F97316]" />
                    <span>{item.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#F97316]" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* 01 · Experience Plinth List */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease }}
          className="mt-20 grid gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold text-[#F97316]">
              01 / EXPERIENCE
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">
              Work History
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
              Engineering roles across mobile infrastructure and full-stack web
              applications.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {jobs.map((job, idx) => (
              <div
                key={job.company}
                className="group rounded-2xl bg-[#F5F5F7]/80 p-6 transition-colors duration-200 hover:bg-[#FFF7ED] sm:p-7"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold text-[#F97316]">
                      0{idx + 1}
                    </span>
                    <h4 className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
                      {job.company}
                    </h4>
                  </div>

                  {job.active && (
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-neutral-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                      Present
                    </span>
                  )}
                </div>

                <p className="mt-1.5 pl-7 text-sm font-medium text-neutral-700 sm:text-base">
                  {job.role}
                </p>

                {job.desc && (
                  <p className="mt-3 max-w-2xl pl-7 text-sm leading-relaxed text-neutral-600">
                    {job.desc}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* 02 · Education Plinths */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease }}
          className="mt-20 grid gap-8 border-t border-neutral-200 pt-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold text-[#F97316]">
              02 / EDUCATION
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">
              Academic Record
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
              Foundations in computer science engineering and physical sciences.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {education.map((item, idx) => (
              <div
                key={item.school}
                className="flex flex-col justify-between rounded-2xl bg-[#F5F5F7]/80 p-7 transition-colors duration-200 hover:bg-[#FFF7ED]"
              >
                <div>
                  <span className="text-xs font-semibold text-[#F97316]">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-4 text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">
                    {item.school}
                  </h4>
                  <p className="mt-1.5 text-sm font-medium text-neutral-700">
                    {item.detail}
                  </p>
                </div>

                <p className="mt-8 border-t border-neutral-300/70 pt-3.5 text-xs text-neutral-500">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 03 · Skills Plinth Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease }}
          className="mt-20 grid gap-8 border-t border-neutral-200 pt-16 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold text-[#F97316]">
              03 / SKILLS
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900">
              Technical Stack
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
              Browse everything, core development, or AI, data and
              engineering tools.
            </p>

            {/* Layer Toggle */}
            <div className="mt-5 inline-flex rounded-full bg-[#F5F5F7]/40 p-1">
              {[
                { id: "all", label: "All (08)" },
                { id: "core", label: "Core Dev" },
                { id: "systems", label: "AI & Systems" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTier(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeTier === tab.id
                      ? "bg-[#F97316] text-white"
                      : "text-neutral-600 hover:text-neutral-950"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {visibleSkills.map((cat) => (
              <div
                key={cat.group}
                className="rounded-2xl bg-[#F5F5F7]/80 p-6 transition-colors duration-200 hover:bg-[#FFF7ED]"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-neutral-900">
                    {cat.group}
                  </h4>
                  <span className="text-xs font-semibold text-[#F97316]">
                    0{cat.skills.length}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:bg-[#F97316] hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;