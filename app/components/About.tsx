"use client";

import React from "react";
import Image from "next/image";
import FadeInSection from "./FadeInSection";

const About = () => {
  return (
    <section id="about" className="min-h-screen w-full flex items-center justify-center px-6 py-24">
      <div className="max-w-6xl w-full">
        <FadeInSection delay="150ms">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="w-full max-w-md mx-auto md:mx-0">
              <div className="relative aspect-[4/3] w-full rounded-sm border border-green-bright/40 overflow-hidden bg-light-navy/40">
                <Image
                  src="/me.jpeg"
                  alt="Jahnavi portrait"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 24rem, 80vw"
                  unoptimized
                />
              </div>
            </div>

            <div>
              <p className="text-green-bright text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                About
              </p>

              <h2 className="text-white/90 text-3xl md:text-5xl font-semibold leading-tight mb-6">
                Building with curiosity, clarity, and intent.
              </h2>

              <p className="text-white/80 text-base md:text-lg leading-relaxed mb-5">
                I enjoy turning ideas into clean, practical experiences. From class projects to side experiments,
                I focus on writing thoughtful code and understanding why things work.
              </p>

              <p className="text-white/70 text-base md:text-lg leading-relaxed">
                Right now, I’m exploring full-stack development, problem solving, and research-driven projects that
                connect software with real-world impact.
              </p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default About;