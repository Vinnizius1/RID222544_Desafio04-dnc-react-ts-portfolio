import React from "react";
import { PROJECTS } from "../constants";
import { FadeIn } from "./ui/FadeIn";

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

export const ProjectGrid = () => (
  <section
    id="projects"
    className="pt-6 pb-6 md:pt-8 md:pb-12 px-6 md:px-20 max-w-7xl mx-auto"
  >
    <FadeIn>
      <div className="mb-12 md:mb-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          Projetos
        </h2>
      </div>
    </FadeIn>
    <div className="grid md:grid-cols-2 gap-x-12 md:gap-x-16 gap-y-16 md:gap-y-24">
      {PROJECTS.map((p, i) => (
        <FadeIn key={p.id} delay={i * 100}>
          <div className="group flex flex-col h-full max-w-full md:max-w-[550px] mx-auto md:mx-0">
            <div className="relative bg-[#13141c] p-7 md:p-12 rounded-tl-[50px] md:rounded-tl-[60px] rounded-br-[50px] md:rounded-br-[60px] border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.03)] transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,255,255,0.06)] h-full">
              <div className="rounded-2xl overflow-hidden mb-8 border border-white/5 bg-[#1a1b25]">
                <img
                  src={p.image}
                  className="w-full h-[220px] md:h-[280px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-5 md:mb-6 uppercase tracking-[0.2em] break-words">
                {p.title}
              </h3>
              <p className="text-[#a5a5a5] text-base md:text-lg text-left mb-10 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <button className="w-full py-4 rounded-full bg-custom-gradient text-white font-bold text-base md:text-lg hover:brightness-110 transition-all transform active:scale-95 shadow-md shadow-purple-500/10">
                Clique aqui
              </button>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  </section>
);

export const TimelineSection = () => (
  <section
    id="about"
    className="py-12 md:py-20 px-6 md:px-20 max-w-7xl mx-auto"
  >
    <FadeIn>
      <h2 className="text-4xl md:text-5xl font-bold mb-24 md:mb-32 tracking-tight">
        Sobre mim
      </h2>

      <div className="relative overflow-x-auto pb-12 no-scrollbar scroll-smooth">
        <div className="min-w-[800px] relative pt-2 px-4">
          {/* 
            BARRA HORIZONTAL PERFEITA: 
            Cálculo: Ano (h-8 = 32px) + Margem (mb-8 = 32px) + Metade da Bolinha (h-6/2 = 12px) 
            Total = 32 + 32 + 12 = 76px.
          */}
          <div className="absolute top-[76px] left-0 w-full h-[15px] bg-white rounded-full"></div>

          <div className="relative z-10 flex justify-between items-start">
            {[2018, 2019, 2020, 2021].map((year) => (
              <div
                key={year}
                className="flex flex-col items-center text-center px-4 w-[200px]"
              >
                {/* Ano com altura e margem fixas */}
                <span className="text-2xl font-bold mb-8 h-8 flex items-center justify-center leading-none">
                  {year}
                </span>

                {/* Bolinha Branca Sólida Centralizada na linha */}
                <div className="w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)] mb-10 ring-4 ring-[#0c0d12]"></div>

                {/* Texto Descritivo */}
                <p className="text-sm md:text-base text-[#a5a5a5] leading-relaxed font-medium">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Swipe hint for mobile */}
      <div className="flex md:hidden justify-center mt-6 text-[#a5a5a5] text-xs gap-3 items-center animate-pulse">
        <div className="h-[1px] w-8 bg-[#333]"></div>
        <span>deslize para ver a trajetória</span>
        <div className="h-[1px] w-8 bg-[#333]"></div>
      </div>
    </FadeIn>
  </section>
);

export const Footer = () => (
  <footer className="py-20 md:py-24 bg-[#0c0d12] border-t border-white/5 mt-10">
    <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
      <div className="flex flex-col gap-2">
        <span className="text-xl font-bold">Meu contato:</span>
        <span className="text-xl font-medium text-[#a5a5a5]">12 988888888</span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xl font-bold">Email:</span>
        <span className="text-xl font-medium text-[#a5a5a5]">xxx@xyz.com</span>
      </div>

      <div className="flex items-center gap-8 md:gap-10">
        <a
          href="#"
          className="text-white hover:text-cyan-400 transition-all hover:scale-110"
        >
          <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.412-4.041-1.412-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </a>
        <a
          href="#"
          className="text-white hover:text-cyan-400 transition-all hover:scale-110"
        >
          <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>
      </div>
    </div>
  </footer>
);
