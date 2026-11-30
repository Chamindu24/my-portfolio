
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const lenis = window["__lenis"];

    if (!menuOpen) {
      lenis?.start?.();
      return;
    }

    const scrollY = window.scrollY;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyPosition = document.body.style.position;
    const originalBodyTop = document.body.style.top;
    const originalBodyWidth = document.body.style.width;
    const originalBodyTouchAction = document.body.style.touchAction;
    const originalBodyOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.touchAction = "none";
    document.body.style.overscrollBehavior = "none";
    lenis?.stop?.();

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.position = originalBodyPosition;
      document.body.style.top = originalBodyTop;
      document.body.style.width = originalBodyWidth;
      document.body.style.touchAction = originalBodyTouchAction;
      document.body.style.overscrollBehavior = originalBodyOverscroll;
      lenis?.start?.();
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/projects" },
    { name: "Skills", href: "/#skills" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-[999]">
        <div className="flex justify-end mt-8 items-center px-6 py-2 md:px-16">



          {/* Navigation Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="group/menu flex items-center gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
          >
            <div className="text-right hidden md:block">
              <p className="text-[12px] font-bold uppercase tracking-[0.4em] text-[#111111]">
                Navigation
              </p>
            </div>

            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-[#111111]/80 transition-all duration-500 group-hover/menu:border-[#F97316]">
              <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/menu:translate-y-0 group-focus-visible/menu:translate-y-0" />
              <div className="relative z-10 flex flex-col gap-1.5">
                <motion.span
                  animate={
                    menuOpen
                      ? { rotate: 45, y: 3.5 }
                      : { rotate: 0, y: 0 }
                  }
                  className="h-[1.5px] w-6 bg-[#111111] transition-colors duration-500 group-hover/menu:bg-white group-focus-visible/menu:bg-white"
                />

                <motion.span
                  animate={
                    menuOpen
                      ? { rotate: -45, y: -3.5 }
                      : { rotate: 0, y: 0 }
                  }
                  className="h-[1.5px] w-6 bg-[#111111] transition-colors duration-500 group-hover/menu:bg-white group-focus-visible/menu:bg-white"
                />
              </div>
            </div>
          </button>
        </div>
      </header>

      {/* OVERLAY: ORANGE STRIP REVEAL */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-white flex overflow-hidden"
          >
            {/* Left Decorative Section */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
              className="hidden lg:flex w-1/4 bg-[#F97316] relative overflow-hidden"
            >

            </motion.div>

            {/* Main Links Section */}
            <div className="flex-1 flex flex-col justify-center px-10 md:px-24">
              <nav className="flex flex-col mt-20 gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.2 + i * 0.1,
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group relative py-2 text-left"
                    >
                      {/* Orange Line */}
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-[2px] bg-[#F97316] group-hover:w-12 transition-all duration-500" />

                      {/* Link Text */}
                      <span className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-[#111111] group-hover:pl-16 group-hover:text-[#F97316] transition-all duration-500">
                        {link.name}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Footer inside menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-4 flex flex-col md:flex-row items-start md:items-end justify-between gap-12 border-t border-black/10 pt-10 text-[11px] uppercase tracking-[0.3em] text-zinc-500"
              >
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="space-y-1">
                    <p className="text-[#F97316] font-bold">Let's Talk</p>

                    <a
                      href="mailto:chamindus.22@cse.mrt.ac.lk"
                      className="text-[#222222] normal-case tracking-normal font-semibold text-lg transition-colors cursor-pointer hover:text-[#F97316]"
                    >
                      chamindus.22@cse.mrt.ac.lk
                    </a>
                  </div>
                </div>

                {/* Social Icons */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    {[
                      {
                        Icon: FaLinkedinIn,
                        href: "https://www.linkedin.com/in/chamindu-sathsara-95a2402a3/",
                        label: "LinkedIn",
                      },
                      {
                        Icon: FaGithub,
                        href: "https://github.com/Chamindu24",
                        label: "GitHub",
                      },
                      {
                        Icon: FaInstagram,
                        href: "https://instagram.com/chamindu_zathsara",
                        label: "Instagram",
                      },
                      {
                        Icon: FaWhatsapp,
                        href: "https://wa.me/94719278827",
                        label: "WhatsApp",
                      },
                      {
                        Icon: FaFacebookF,
                        href: "https://www.facebook.com/chamindusathsara.hewamaddawaththa/",
                        label: "Facebook",
                      },
                    ].map((soc, idx) => (
                      <a
                        key={idx}
                        href={soc.href}
                        aria-label={soc.label}
                        target={
                          soc.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          soc.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group relative flex items-center justify-center w-11 h-11 border-2 border-black/15 rounded-lg overflow-hidden transition-all duration-500 hover:border-[#F97316]"
                      >
                        {/* Sliding Orange Fill */}
                        <div className="absolute inset-0 bg-[#F97316] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

                        <soc.Icon
                          size={18}
                          className="relative z-10 text-zinc-600 group-hover:text-white transition-colors duration-500"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Geometric Accent */}
            <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#F97316] to-transparent opacity-30" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
