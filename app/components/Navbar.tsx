"use client";
import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-4 flex justify-center bg-dark-navy backdrop-blur-sm">
      
      {/* Container to control max width and center alignment */}
      <div className="w-full max-w-6xl flex justify-between items-center">
        
        {/* Left Side: Brand and Links */}
        <div className="flex items-center space-x-10">
          {/* Logo/Name */}
          <div className="text-green-bright font-semibold text-lg tracking-tight">
            Jahnavi Patnam
          </div>

          {/* Navigation Links */}
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-white/60">
            <li>
              <a href="#about" className="hover:text-amethyst-smoke transition-colors cursor-pointer duration-200">
                About
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-amethyst-smoke transition-colors cursor-pointer duration-200">
                Projects
              </a>
            </li>
            <li className="hover:text-amethyst-smoke transition-colors cursor-pointer duration-200">Research</li>
          </ul>
        </div>

        {/* Right Side: Contact */}
        <div>
          <button className="group relative px-5 py-2 text-sm font-medium text-white/70 transition-all">
            <span className="relative z-10 group-hover:text-onyx transition-colors duration-300">Contact</span>
            {/* Hover background */}
            <div className="absolute inset-0 bg-green-bright scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-sm"></div>
            {/* Subtle underline */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-amethyst-smoke/20 group-hover:bg-transparent transition-colors duration-300"></div>
          </button>
        </div>
        
      </div>
    </nav>
  );
}