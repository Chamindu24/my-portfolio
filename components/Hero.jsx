"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { scrollToSection } from "../utils/smoothScroll";

// Applies only below 1024px, so the desktop layout is not affected.
const responsiveStyles = `
@media (max-width: 1023.98px) {
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(260px, 1fr) auto;
    min-height: 100vh;
    min-height: 100svh;
    padding-top: 5.5rem; /* room for the navbar */
  }
  .hero-overlay, .hero-container, .hero-content { display: contents; }

  .hero-tagline {
    grid-area: 1 / 1;
    position: relative;
    z-index: 50;
    justify-self: center;
    margin: 0;
    padding: 0 1.25rem;
    text-align: center;
  }
  .hero-tagline h2 { font-size: clamp(1.6rem, 7.2vw, 3rem); text-wrap: balance; }

  .hero-bg, .hero-image, .hero-fg {
    grid-area: 2 / 1;
    min-width: 0;
    min-height: 0;
  }
  .hero-bg, .hero-fg {
    position: relative;
    inset: auto;
    align-self: end;
    margin: 0;
  }
  /* turn off parallax so the stacked rows never overlap */
  .hero-bg, .hero-fg, .hero-image { transform: none !important; }
  .hero-image { position: relative; align-self: stretch; height: auto; }
  .hero-photo { position: absolute; inset: 0; width: auto; height: auto; }
  .hero-outline { -webkit-text-stroke-width: 2px !important; }

  .hero-info {
    grid-area: 3 / 1;
    position: relative;
    z-index: 50;
    align-items: center;
    text-align: center;
    padding: 1rem 1.25rem calc(1.75rem + env(safe-area-inset-bottom));
  }
  .hero-info p {
    font-size: clamp(0.875rem, 3.6vw, 1.125rem);
    max-width: 34ch;
    margin-bottom: 1.25rem;
  }
  .hero-button { height: 3rem !important; }
  .hero-button span { font-size: 10px !important; }
}

/* Tablets */
@media (min-width: 640px) and (max-width: 1023.98px) and (min-height: 601px) {
  .hero-photo img { object-fit: contain !important; }
  .hero-info { padding-bottom: 3rem; }
}

/* Phones: keep a small side margin around the name */
@media (max-width: 639.98px) {
  .hero-name { font-size: 16.5vw !important; }
}

/* Small, short phones */
@media (max-width: 639.98px) and (max-height: 700px) {
  .hero-photo img { object-fit: contain !important; } /* never crop the head */
  .hero { padding-top: 4.5rem; grid-template-rows: auto minmax(200px, 1fr) auto; }
  .hero-tagline h2 { font-size: clamp(1.35rem, 6.4vw, 1.9rem); }
  .hero-info { padding-top: 0.75rem; padding-bottom: 1rem; }
  .hero-info p { font-size: 0.8125rem; margin-bottom: 0.75rem; }
}

/* Phones in landscape: text on the left, photo and name on the right */
@media (max-width: 1023.98px) and (max-height: 600px) and (orientation: landscape) {
  .hero {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: 1fr auto auto 1fr;
    padding-top: 4rem;
  }
  .hero-tagline { grid-area: 2 / 1; justify-self: start; text-align: left; }
  .hero-tagline h2 { font-size: clamp(1.25rem, 3.6vw, 2.1rem); }
  .hero-info {
    grid-area: 3 / 1;
    align-items: flex-start;
    text-align: left;
    padding-top: 0.75rem;
    padding-bottom: 0;
  }
  .hero-info p { font-size: 0.8125rem; margin-bottom: 0.75rem; }
  .hero-bg, .hero-image, .hero-fg { grid-area: 1 / 2 / -1 / 3; }
  .hero-bg, .hero-fg { margin-bottom: 1rem; }
  .hero-name { font-size: 9vw !important; }
  .hero-fade { display: none; }
  .hero-photo img { object-fit: contain !important; }
}
`;

const Hero = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isHoveringText, setIsHoveringText] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgTextY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const overlayY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);
  const gradientOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const springCfg = { damping: 30, stiffness: 120 };
  const mouseXSpring = useSpring(0, springCfg);
  const mouseYSpring = useSpring(0, springCfg);

  const imageParallaxX = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-12px", "12px"],
  );
  const imageParallaxY = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["-8px", "8px"],
  );
  const bgTextParallaxX = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["8px", "-8px"],
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const onMove = (e) => {
      mouseXSpring.set(e.clientX / window.innerWidth - 0.5);
      mouseYSpring.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [isMobile, mouseXSpring, mouseYSpring]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="hero relative min-h-screen w-full flex items-center justify-center bg-[#ffffff] overflow-hidden"
    >
      <style>{responsiveStyles}</style>

      {/* LAYER 1 · BG SOLID TEXT */}
      <motion.div
        style={{ y: bgTextY, x: bgTextParallaxX }}
        className="hero-bg absolute inset-0 mb-8 sm:mb-12 md:mb-10 flex items-end justify-center select-none z-10 cursor-pointer"
        onMouseEnter={() => setIsHoveringText(true)}
        onMouseLeave={() => setIsHoveringText(false)}
      >
        <motion.h1
          className="hero-name font-black text-[#F97316] leading-none tracking-tighter whitespace-nowrap text-[16vw] min-[400px]:text-[17vw] sm:text-[18vw] md:text-[17.5vw]"
          transition={{ duration: 0.3 }}
        >
          CHAMINDU
        </motion.h1>
      </motion.div>

      {/* LAYER 2 · IMAGE */}
      <motion.div
        style={{ y: imageY, x: imageParallaxX }}
        className="hero-image relative z-20 w-full h-full flex items-end justify-center pointer-events-none translate-y-[3vh] md:translate-y-[5vh]"
      >
        <div className="hero-photo relative w-[100%] h-[65vh] xs:w-[88%] xs:h-[63vh] sm:w-[75%] sm:h-[72vh] md:w-[60%] md:h-[90vh]">
          <Image
            src="/mecover-Photoroom2.png"
            alt="Chamindu"
            fill
            className="object-cover object-bottom grayscale brightness-110 contrast-[0.85] opacity-85"
            priority
          />
        </div>
      </motion.div>

      {/* LAYER 3 · FG OUTLINE TEXT */}
      <motion.div
        style={{ y: bgTextY, x: bgTextParallaxX }}
        className="hero-fg absolute inset-0 mb-8 sm:mb-12 md:mb-11 flex items-end justify-center select-none z-30 cursor-pointer"
        onMouseEnter={() => setIsHoveringText(true)}
        onMouseLeave={() => setIsHoveringText(false)}
      >
        <motion.h1
          className="hero-name hero-outline font-black leading-none tracking-tighter whitespace-nowrap text-[16vw] min-[400px]:text-[17vw] sm:text-[18vw] md:text-[17.5vw]"
          style={{
            WebkitTextStroke: "clamp(4px, 0.78vw, 3px) #ffffff",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }}
          transition={{ duration: 0.3 }}
        >
          CHAMINDU
        </motion.h1>
      </motion.div>

      {/* LAYER 4 · UI OVERLAY */}
      <motion.div
        style={{ y: overlayY }}
        className="hero-overlay absolute inset-0 z-50 flex flex-col justify-end sm:justify-center pointer-events-none"
      >
        <div className="hero-container w-full max-w-8xl mx-auto px-5 sm:px-8 md:px-14 lg:px-16 pb-28 sm:pb-36 md:pb-0 md:mb-40">
          <div className="hero-content flex flex-col gap-7 sm:gap-9 md:flex-row md:items-start  md:justify-between md:gap-12">
            {/* Left · Tagline */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="hero-tagline pointer-events-auto ml-0 max-w-xl sm:ml-4"
            >
              <h2 className="font-semibold text-[#111111] leading-[1.05] tracking-tight text-[clamp(1.4rem,5vw,3.2rem)]">
                Turning Ideas Into <br />
                <span className="text-[#555555] font-light">
                  Creative Designs & Digital Solutions.
                </span>
              </h2>
            </motion.div>

            {/* Right · Description + CTA */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="hero-info flex flex-col items-start md:items-end md:text-right pointer-events-auto"
            >
              <p className="text-[#111111] leading-relaxed font-normal mb-6 sm:mb-8 text-[clamp(0.75rem,2vw,1.125rem)] max-w-[270px] sm:max-w-[300px]">
                Software engineer exploring modern technologies, building
                meaningful software, and solving real-world problems through
                engineering.
              </p>

              {/* CTA Button */}
              <button
                onClick={() => scrollToSection("projects")}
                className="hero-button group relative flex items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white transition-all duration-500 hover:border-[#F97316] hover:scale-[1.02]"
                style={{
                  height: "clamp(2.6rem, 4vw, 3.5rem)",
                  paddingLeft: "clamp(0.3rem, 0.8vw, 0.5rem)",
                  paddingRight: "clamp(1.2rem, 2.5vw, 2rem)",
                }}
              >
                {/* Liquid fill */}
                <div className="absolute inset-0 z-0 bg-[#F97316] translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500" />

                {/* Icon */}
                <div
                  className="relative z-10 rounded-full bg-[#F97316] bor flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover:scale-90 group-hover:rotate-[-10deg]"
                  style={{
                    width: "clamp(2rem, 3vw, 2.5rem)",
                    height: "clamp(2rem, 3vw, 2.5rem)",
                  }}
                >
                  <div className="flex items-center transition-transform duration-500 group-hover:translate-x-10">
                    <svg
                      className="w-3.5 h-3.5 text-white shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                    <svg
                      className="absolute w-3.5 h-3.5 text-white shrink-0 -translate-x-10"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </div>

                {/* Text */}
                <div className="relative z-20 ml-3 md:ml-6 h-4 overflow-hidden">
                  <div className="flex flex-col transition-transform duration-500 group-hover:-translate-y-1/2">
                    <span
                      className="h-4 flex items-center font-black uppercase text-[#111111]"
                      style={{
                        fontSize: "clamp(7px, 1vw, 10px)",
                        letterSpacing: "0.4em",
                      }}
                    >
                      Explore Work
                    </span>
                    <span
                      className="h-4 flex items-center font-black uppercase text-white"
                      style={{
                        fontSize: "clamp(7px, 1vw, 10px)",
                        letterSpacing: "0.4em",
                      }}
                    >
                      Explore Work
                    </span>
                  </div>
                </div>

                <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[#F97316]/10 blur-xl pointer-events-none" />
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Mobile vignette – subtle white-mode shadow */}
      <div
        className="absolute inset-0 z-25 pointer-events-none md:hidden"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(255,255,255,0.35) 100%)",
        }}
      />

      {/* Bottom gradient fade */}
      <motion.div
        style={{ opacity: gradientOpacity }}
        className="hero-fade absolute bottom-0 left-0 w-full h-28 sm:h-32 md:h-24 bg-gradient-to-t from-white to-transparent z-40 pointer-events-none"
      />
    </section>
  );
};

export default Hero;