"use client";

import confetti from "canvas-confetti";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Magnet from "@/components/ui/Magnet";
import ContactExperience from "../components/models/ContactExperience";

const PROJECT_SCOPES = [
  "Web Platform",
  "Product Design",
  "Full-Stack Build",
  "Brand & Web",
  "AI Integration",
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Clarify the goal",
    detail: "Define the problem, users, and constraints.",
  },
  {
    step: "02",
    title: "Plan the solution",
    detail: "Agree on scope and technical direction.",
  },
  {
    step: "03",
    title: "Build and refine",
    detail: "Develop, test, and improve the software.",
  },
];

const CONTACT_EMAIL = "chamindus.22@cse.mrt.ac.lk";

const Contact = () => {
  const containerRef = useRef(null);

  const [selectedScope, setSelectedScope] = useState("Web Platform");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  const handleConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 85,
      origin: { y: 0.88 },
      colors: ["#F97316", "#FB923C", "#FDBA74", "#171717", "#FFFFFF"],
      shapes: ["square"],
      disableForReducedMotion: true,
    });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    handleConfetti();

    const subject = encodeURIComponent(
      `[${selectedScope}] New Project Inquiry — ${name}`
    );

    const body = encodeURIComponent(
      `Scope: ${selectedScope}\nName: ${name}\nEmail: ${email}\nWhatsApp: ${whatsapp || "Not provided"}\n\nProject Brief:\n${message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative flex flex-col items-center justify-center overflow-hidden bg-white px-4 py-20 text-neutral-900 sm:px-8 sm:py-32 lg:px-20 lg:py-40"
    >
      {/* Subtle top-left orange ambient light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[680px] max-w-full h-[540px] bg-[radial-gradient(circle,rgba(249,115,22,0.06)_0%,transparent_70%)]" />
      </div>

      {/* =====================================
          MAIN EDITORIAL GRID
      ====================================== */}

      <motion.div
        style={{ opacity }}
        className="relative z-10 grid w-full max-w-7xl grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16"
      >
        {/* =====================================
            LEFT COLUMN — HEADLINE & ROADMAP
        ====================================== */}

        <div className="min-w-0 flex flex-col justify-between gap-8 sm:gap-12 lg:sticky lg:top-28 lg:col-span-5 lg:gap-12">
          <div>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full  border border-orange-200/70 mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full " />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] ">
                Get in touch
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-neutral-900 sm:text-5xl lg:text-[3.4rem]"
            >
              Let&apos;s build software that solves real problems.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.85,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 text-sm sm:text-base text-neutral-500 leading-relaxed max-w-md"
            >
              Have an idea or software challenge? Share a few details, and
              I&apos;ll be in touch to discuss the next steps.
            </motion.p>
          </div>

          {/* 3-Step Engagement Roadmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.85,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-6 pt-8 border-t border-neutral-200/80"
          >
            <p className="text-sm font-semibold text-neutral-500">
              What happens next
            </p>

            <div className="space-y-5">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="flex items-start gap-4">

                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-neutral-500">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>


        </div>

        {/* =====================================
            RIGHT COLUMN — WARM STONE BRIEF SHEET
        ====================================== */}

        <motion.div
          style={{ y: y1 }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full min-w-0 lg:col-span-7"
        >
          <div className="relative rounded-2xl border border-neutral-200/90 bg-[#F7F7F5]/50 p-4 shadow-[0_24px_70px_-24px_rgba(15,23,42,0.07)] min-[400px]:p-6 sm:rounded-3xl sm:p-10 md:p-12">
            {/* Sheet Header */}
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-neutral-200/80">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-neutral-900">
                  Project Brief
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-neutral-500">
                  Tell me about your goals, users, and requirements.
                </p>
              </div>


            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Interactive Scope Selector */}
              <div>
                <label className="block text-sm font-medium text-neutral-600 mb-3.5">
                  What kind of work do you need?
                </label>

                <div className="flex flex-wrap gap-2">
                  {PROJECT_SCOPES.map((scope) => {
                    const active = selectedScope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setSelectedScope(scope)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 border ${
                          active
                            ? "bg-neutral-900 text-white border-neutral-900 shadow-xs"
                            : "bg-white text-neutral-600 border-neutral-200 hover:border-orange-400 hover:text-neutral-900"
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact & Project Inputs */}
              <div className="space-y-6 pt-2 border-t border-neutral-200/70">
                <span className="block text-sm font-medium text-neutral-600 pt-2">
                  Your details and project
                </span>

                {/* Name & Email */}
                <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600 mb-2"
                    >
                      Name <span className="text-orange-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-w-0 rounded-xl border border-neutral-200/90 bg-white px-4 py-3.5 text-sm font-medium text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-orange-500 focus:ring-3 focus:ring-orange-500/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600 mb-2"
                    >
                      Email <span className="text-orange-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-w-0 rounded-xl border border-neutral-200/90 bg-white px-4 py-3.5 text-sm font-medium text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-orange-500 focus:ring-3 focus:ring-orange-500/10"
                    />
                  </div>
                </div>

                {/* WhatsApp */}
                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600 mb-2"
                  >
                    WhatsApp{" "}
                    <span className="normal-case font-normal tracking-normal text-neutral-400">
                      (optional, for quick follow-ups)
                    </span>
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+94 71 234 5678"
                    className="w-full min-w-0 rounded-xl border border-neutral-200/90 bg-white px-4 py-3.5 text-sm font-medium text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-orange-500 focus:ring-3 focus:ring-orange-500/10"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600 mb-2"
                  >
                    Project Details <span className="text-orange-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, key features, timeline, or any technical details..."
                    className="w-full min-w-0 resize-none rounded-xl border border-neutral-200/90 bg-white px-4 py-3.5 text-sm font-medium text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-orange-500 focus:ring-3 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              {/* Submit Row */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  {/* Mobile CTA */}
                  <div className="block sm:hidden w-full">
                    <button
                      type="submit"
                      className="group/button relative flex h-11 w-full items-center justify-center overflow-hidden rounded-full border border-neutral-900 bg-white pl-1 pr-5 transition-all duration-500 hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
                      <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
                        <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-8">
                          <FaArrowRight size={13} className="shrink-0" />
                          <FaArrowRight
                            size={13}
                            className="absolute -translate-x-8 shrink-0"
                          />
                        </span>
                      </span>
                      <span className="relative z-10 ml-3 h-4 overflow-hidden">
                        <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
                          <span className="flex h-4 items-center text-xs font-medium text-neutral-900">
                            Send project details
                          </span>
                          <span className="flex h-4 items-center text-xs font-medium text-white">
                            Send project details
                          </span>
                        </span>
                      </span>
                    </button>
                  </div>

                  {/* Desktop Magnet CTA */}
                  <div className="hidden sm:block">
                    <Magnet padding={20} magnetStrength={0}>
                      <button
                        type="submit"
                        className="group/button relative flex h-11 items-center overflow-hidden rounded-full border border-neutral-900 bg-white pl-1 pr-5 transition-all duration-500 hover:scale-[1.02] hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                      >
                        <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
                        <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
                          <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-8">
                            <FaArrowRight size={13} className="shrink-0" />
                            <FaArrowRight
                              size={13}
                              className="absolute -translate-x-8 shrink-0"
                            />
                          </span>
                        </span>
                        <span className="relative z-10 ml-3 h-4 overflow-hidden">
                          <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
                            <span className="flex h-4 items-center text-xs font-medium text-neutral-900">
                              Send project details
                            </span>
                            <span className="flex h-4 items-center text-xs font-medium text-white">
                              Send project details
                            </span>
                          </span>
                        </span>
                      </button>
                    </Magnet>
                  </div>
                </div>


              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>

      {/* =====================================
          3D BACKGROUND EXPERIENCE
      ====================================== */}

      <div className="absolute bottom-[-15%] sm:bottom-[-25%] lg:bottom-[-25%] right-[-15%] sm:right-[-10%] lg:left-[-15%] w-full sm:w-[85%] lg:w-[80%] h-[45%] sm:h-[60%] lg:h-[70%] opacity-20 pointer-events-none overflow-hidden">
        <ContactExperience />
      </div>

      {/* =====================================
          AUTOFILL STYLE — LIGHT MODE
      ====================================== */}

      <style jsx>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        textarea:-webkit-autofill {
          -webkit-text-fill-color: #171717;
          -webkit-box-shadow: 0 0 0px 1000px #ffffff inset;
          caret-color: #171717;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>
    </section>
  );
};

export default Contact;