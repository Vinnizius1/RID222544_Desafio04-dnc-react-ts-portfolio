import React from "react";
import { FadeIn } from "../ui/FadeIn";

export const Hero = () => (
  <section
    id="home"
    className="min-h-screen flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto pt-20"
  >
    <FadeIn>
      <div className="text-left">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 md:mb-8 tracking-tight max-w-4xl leading-[1.1]">
          Lorem ipsum dolor sit <br className="hidden lg:block" /> amet
        </h1>
        <div className="mb-8 md:mb-12 max-w-2xl">
          <p className="text-[#a5a5a5] text-lg md:text-xl leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <a
          href="#projects"
          className="inline-block px-10 md:px-12 py-3.5 md:py-4 rounded-full bg-custom-gradient text-white font-bold text-base md:text-lg hover:scale-105 transition-transform shadow-lg shadow-cyan-500/20"
        >
          Saber mais
        </a>
      </div>
    </FadeIn>
  </section>
);
