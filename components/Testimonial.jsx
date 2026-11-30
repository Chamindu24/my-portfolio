"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/*
  Add only real reviews, with the person's permission. Shape:
  { name: "", role: "", company: "", review: "", avatar: "/reviews/file.jpg" }
  (company and avatar are optional)
*/
const reviews = [];

const email = "chamindus.22@cse.mrt.ac.lk";

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const Testimonial = () => {
  const hasReviews = reviews.length > 0;

  return (
    <section id="testimonials" className="bg-white py-20 text-neutral-900 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {hasReviews ? (
          <>
            <motion.div
              {...reveal}
              className="grid gap-8 border-t border-neutral-200 pt-12 md:pt-16 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-[#f5f5f3] px-3.5 py-2 text-xs font-medium text-neutral-600">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  Testimonials
                </p>
              </div>

              <div className="lg:col-span-8">
                <h2 className="text-3xl/[1.2] font-semibold tracking-tight sm:text-4xl/[1.2] lg:text-[2.75rem]/[1.2]">
                  What people say about working with me.
                </h2>
              </div>
            </motion.div>

            <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((item) => (
                <motion.li key={item.name} {...reveal}>
                  <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-neutral-200 bg-[#f5f5f3] p-6 sm:p-8">
                    <blockquote className="text-lg leading-relaxed text-neutral-800">
                      “{item.review}”
                    </blockquote>
                    <figcaption className="flex items-center gap-4">
                      {item.avatar && (
                        <img
                          src={item.avatar}
                          alt=""
                          className="h-12 w-12 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-neutral-500">
                          {[item.role, item.company].filter(Boolean).join(", ")}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </motion.li>
              ))}
            </ul>

            <motion.div
              {...reveal}
              className="mt-10 lg:grid lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-8 lg:col-start-5">
                <a
                  href={`mailto:${email}?subject=Project%20enquiry`}
                  className="group/button relative inline-flex h-11 items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white pl-1 pr-5 transition-all duration-500 hover:scale-[1.02] hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
                    <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-8">
                      <ArrowUpRight size={15} className="shrink-0" />
                      <ArrowUpRight
                        size={15}
                        className="absolute -translate-x-8 shrink-0"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                  <span className="relative z-10 ml-3 h-4 overflow-hidden">
                    <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
                      <span className="flex h-4 items-center text-xs font-semibold text-[#111111]">
                        Start a conversation
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-4 items-center text-xs font-semibold text-white"
                      >
                        Start a conversation
                      </span>
                    </span>
                  </span>
                </a>
              </div>
            </motion.div>
          </>
        ) : (
          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-[#f5f5f3]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.12),transparent_65%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-neutral-300/70 sm:h-96 sm:w-96"
            />

            <div className="relative grid gap-8 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-14">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-white/70 px-3.5 py-2 text-xs font-medium text-neutral-600">
                  <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  Work with me
                </p>
                <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-4xl lg:text-[3.5rem]">
                  Have a project in mind?
                </h2>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                <p className="max-w-md text-sm leading-7 text-neutral-600 sm:text-base">
                  Tell me what you want to build. I can help shape the idea,
                  plan a practical approach, and work with you through to
                  launch.
                </p>
                <a
                  href={`mailto:${email}?subject=Project%20enquiry`}
                  className="group/button relative mt-6 inline-flex h-11 items-center overflow-hidden rounded-full border-2 border-[#111111] bg-white pl-1 pr-5 transition-all duration-500 hover:scale-[1.02] hover:border-[#F97316] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span className="absolute inset-0 z-0 translate-y-full bg-[#F97316] transition-transform duration-500 group-hover/button:translate-y-0" />
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-transform duration-500 group-hover/button:scale-90 group-hover/button:rotate-[-10deg]">
                    <span className="flex items-center transition-transform duration-500 group-hover/button:translate-x-8">
                      <ArrowUpRight size={15} className="shrink-0" />
                      <ArrowUpRight
                        size={15}
                        className="absolute -translate-x-8 shrink-0"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                  <span className="relative z-10 ml-3 h-4 overflow-hidden">
                    <span className="flex flex-col transition-transform duration-500 group-hover/button:-translate-y-1/2">
                      <span className="flex h-4 items-center text-xs font-semibold text-[#111111]">
                        Start a conversation
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-4 items-center text-xs font-semibold text-white"
                      >
                        Start a conversation
                      </span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Testimonial;