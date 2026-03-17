"use client";

import React from "react";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import FadeInSection from "./FadeInSection";
import RotatingStars from "./StarThing";

const Intro = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center px-6">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-6xl w-full">
        
        {/* Text Side */}
        <div className="text-left md:text-left flex-1">
          <span className="text-white/90 text-xl font-medium">
            hi, im <span className="text-green-bright font-bold text-6xl md:text-8xl block mt-2 mb-6">jahnavi.</span>
          </span>

          <FadeInSection delay="200ms">
            <h2 className="text-white/80 text-2xl md:text-3xl font-semibold mb-4">
              I like solving problems.
            </h2>
            <p className="text-white text-base md:text-lg max-w-lg mb-8 leading-relaxed">
              I'm a computer science and engineering student at IIIT Sri City. 
              I like building things and experimenting with different concepts that I explore.
            </p>
            
            <a
              href="mailto:jahnavipatnam@gmail.com"
              className="inline-flex items-center px-6 py-3 border border-green-bright/50 text-green-bright text-xs font-bold uppercase tracking-widest hover:bg-green-bright hover:text-onyx transition-all duration-300 rounded-sm"
            >
              <EmailRoundedIcon sx={{ fontSize: 18, marginRight: '10px' }} />
              Say hi!
            </a>
          </FadeInSection>
        </div>

        {/* Star Side */}
        <div className="flex-1 flex justify-center items-center">
          <RotatingStars />
        </div>
        
      </div>
    </section>
  );
};

export default Intro;

