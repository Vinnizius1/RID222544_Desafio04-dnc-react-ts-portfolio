import React from "react";
import { TIMELINE_DATA } from "../../data/timeline";
import { FadeIn } from "../ui/FadeIn";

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
            {TIMELINE_DATA.map((item) => (
              <div
                key={item.year}
                className="flex flex-col items-center text-center px-4 w-[200px]"
              >
                {/* Ano com altura e margem fixas */}
                <span className="text-2xl font-bold mb-8 h-8 flex items-center justify-center leading-none">
                  {item.year}
                </span>

                {/* Bolinha Branca Sólida Centralizada na linha */}
                <div className="w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)] mb-10 ring-4 ring-[#0c0d12]"></div>

                {/* Texto Descritivo */}
                <p className="text-sm md:text-base text-[#a5a5a5] leading-relaxed font-medium">
                  {item.description}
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
