"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  FaArrowRight,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaWhatsapp,
  FaFacebookF,
  FaCheck,
  FaRegCopy,
  FaArrowUp,
} from "react-icons/fa";
import Link from "next/link";
import { scrollToSection, scrollToTop } from "../utils/smoothScroll";

const EMAIL = "chamindus.22@cse.mrt.ac.lk";

const NAVIGATION = [
  { label: "About", target: "about", index: "01" },
  { label: "Skills", target: "skills", index: "02" },
  { label: "Projects", target: "projects", index: "03" },
  { label: "Contact", target: "contact", index: "04" },
];

const SOCIALS = [
  {
    Icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/chamindu-sathsara-95a2402a3/",
    label: "LinkedIn",
    handle: "/in/chamindu-sathsara",
  },
  {
    Icon: FaGithub,
    href: "https://github.com/Chamindu24",
    label: "GitHub",
    handle: "@Chamindu24",
  },
  {
    Icon: FaInstagram,
    href: "https://instagram.com/chamindu_zathsara",
    label: "Instagram",
    handle: "@chamindu_zathsara",
  },
  {
    Icon: FaWhatsapp,
    href: "https://wa.me/94719278827",
    label: "WhatsApp",
    handle: "+94 71 927 8827",
  },
  {
    Icon: FaFacebookF,
    href: "https://www.facebook.com/chamindusathsara.hewamaddawaththa/",
    label: "Facebook",
    handle: "Chamindu Sathsara",
  },
];

const Footer = () => {
  const [localTime, setLocalTime] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setLocalTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Colombo",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MotionConfig reducedMotion="user">
      <footer className="bg-[#ffffff] text-[#111111]">
        <div className="container mx-auto px-5 sm:px-8 lg:px-16">
          {/* Top Closing Statement & Action Strip */}
          <div className=" py-12 md:py-16">
            <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-[#f5f5f3]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_65%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-neutral-300/70 sm:h-96 sm:w-96"
              />

              <div className="relative p-6 sm:p-8 lg:p-12">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-white/70 px-3.5 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                    <span className="text-xs font-medium text-neutral-700">
                      Open to software engineering opportunities
                    </span>
                  </div>

                  <span className="text-xs text-neutral-500">
                    Colombo, LK · UTC+5:30
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-neutral-950 sm:text-5xl xl:text-[3.25rem]">
                      Engineering software
                      <br />
                      that solves{" "}
                      <span className="text-[#F97316]">real problems.</span>
                    </h2>
                  </div>

                  <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-end">
                    <motion.a
                      href={`mailto:${EMAIL}`}
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.985 }}
                      aria-label="Let's work together"
                      className="group/button relative inline-flex h-12 items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white pl-1 pr-5 transition-all duration-500 hover:scale-[1.02] hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
                      <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
                        <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-8">
                          <FaArrowRight size={14} className="shrink-0" />
                          <FaArrowRight
                            size={14}
                            className="absolute -translate-x-8 shrink-0"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                      <span className="relative z-10 ml-3 h-4 overflow-hidden">
                        <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
                          <span className="flex h-4 items-center text-xs font-semibold text-[#111111]">
                            Let&apos;s work together
                          </span>
                          <span
                            aria-hidden="true"
                            className="flex h-4 items-center text-xs font-semibold text-white"
                          >
                            Let&apos;s work together
                          </span>
                        </span>
                      </span>
                    </motion.a>

                    <motion.button
                      type="button"
                      onClick={handleCopyEmail}
                      whileTap={{ scale: 0.985 }}
                      aria-label="Copy email address"
                      className="group inline-flex h-11 items-center justify-between gap-3 rounded-full border border-neutral-300 bg-white px-5 text-xs text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                    >
                      <span>{EMAIL}</span>
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold text-emerald-600"
                          >
                            <FaCheck size={10} />
                            Copied
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            className="text-neutral-400 group-hover:text-orange-500 transition-colors"
                          >
                            <FaRegCopy size={12} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Classic Editorial Footer Matrix */}
          <div className="py-14 md:py-16 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-neutral-200/90">
            {/* Col 1: Engineering Philosophy (4 Cols) */}
            <div className="sm:col-span-2 lg:col-span-4 lg:pr-8 flex flex-col justify-between gap-6">
              <div>

                <p className="text-sm leading-relaxed text-neutral-600">
                  I&apos;m a software engineer who turns ideas into dependable,
                  user-focused applications. I care about thoughtful
                  architecture, maintainable code, and solving problems that
                  make a practical difference.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>                Open to remote and hybrid opportunities</span>
              </div>
            </div>

            {/* Col 2: Navigation (3 Cols) */}
            <div className="lg:col-span-3 lg:pl-6">
              <p className="text-xs font-semibold text-neutral-400 mb-4">
                Navigation
              </p>
              <ul className="space-y-3">
                {NAVIGATION.map(({ label, target, index }) => (
                  <li key={target}>
                    <Link
                      href={`/#${target}`}
                      onClick={(event) => {
                        if (window.location.pathname === "/") {
                          event.preventDefault();
                          scrollToSection(target);
                        }
                      }}
                      className="group inline-flex items-baseline gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
                    >
                      <span className="text-xs text-neutral-400 group-hover:text-orange-500 transition-colors tabular-nums">
                        {index}
                      </span>
                      <span className="text-sm font-medium text-neutral-800 group-hover:text-orange-600 transition-colors">
                        {label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Social Channels (3 Cols) */}
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold text-neutral-400 mb-4">
                Connect
              </p>
              <ul className="space-y-3">
                {SOCIALS.map(({ Icon, href, label, handle }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="group inline-flex items-center gap-2.5 text-sm text-neutral-800 hover:text-orange-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
                    >
                      <Icon
                        size={13}
                        className="text-neutral-400 group-hover:text-orange-500 transition-colors"
                      />
                      <span className="font-medium">{label}</span>
                      <span className="text-xs text-neutral-400 group-hover:text-neutral-700 transition-colors">
                        ({handle})
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Live Local Time (2 Cols) */}
            <div className="lg:col-span-2 lg:text-right flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-neutral-400 mb-4">
                  Local Time
                </p>
                <p className="text-lg font-semibold tracking-tight tabular-nums text-neutral-950">
                  {localTime || "--:--:-- --"}
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Colombo, Sri Lanka
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Back-to-Top Row */}
          <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <span className="font-semibold text-neutral-900">
                © {new Date().getFullYear()} Chamindu Sathsara
              </span>
              <span className="w-1 h-1 rounded-full bg-orange-500" />
              <span>Designed &amp; developed with care.</span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2.5 text-xs font-medium text-neutral-600 hover:text-orange-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              <span>Back to top</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-700 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <FaArrowUp
                  size={10}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </span>
            </button>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
};

export default Footer;