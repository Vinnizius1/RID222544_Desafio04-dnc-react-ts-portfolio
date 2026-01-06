import React from "react";
import { PROJECTS } from "../../data/projects";
import { FadeIn } from "../ui/FadeIn";
import { useConfetti } from "../../hooks/useConfetti";

export const ProjectGrid = () => {
  const { triggerConfetti } = useConfetti();

  return (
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
                    alt={p.title}
                    onMouseEnter={() =>
                      triggerConfetti({ particleCount: 60, spread: 80 })
                    }
                    className="w-full h-[220px] md:h-[280px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 cursor-pointer"
                  />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-center mb-5 md:mb-6 uppercase tracking-[0.2em] break-words">
                  {p.title}
                </h3>
                <p className="text-[#a5a5a5] text-base md:text-lg text-left mb-10 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
};
