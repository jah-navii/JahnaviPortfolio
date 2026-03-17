"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "Project One",
    description:
      "A full-stack web app that does something interesting. Built to solve a real problem I encountered and explore a new technology stack.",
    tech: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Project Two",
    description:
      "A machine learning pipeline that processes data and surfaces insights. Focused on clean architecture and reproducible experiments.",
    tech: ["Python", "PyTorch", "FastAPI"],
    github: "https://github.com",
  },
  {
    title: "Project Three",
    description:
      "A command-line tool that automates a tedious workflow. Lightweight, fast, and built with developer ergonomics in mind.",
    tech: ["Go", "Shell"],
    github: "https://github.com",
  },
  {
    title: "Project Four",
    description:
      "An experiment with real-time data — built to learn WebSockets and state synchronization across clients.",
    tech: ["Next.js", "Socket.io", "Redis"],
    github: "https://github.com",
  },
  {
    title: "Project Five",
    description:
      "A browser extension that improves a daily workflow. Small scope, high polish.",
    tech: ["TypeScript", "Chrome API"],
    github: "https://github.com",
  },
  {
    title: "Project Six",
    description:
      "A research tool that parses and visualizes a dataset. Built to support a class project and grew into something more.",
    tech: ["Python", "D3.js", "Pandas"],
    github: "https://github.com",
  },
];

function useVisibleCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 640) setCount(1);
      else if (window.innerWidth <= 1024) setCount(2);
      else setCount(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

const Projects = () => {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const visibleCount = useVisibleCount();
  const maxIndex = Math.max(0, projects.length - visibleCount);

  const go = useCallback(
    (n: number) => {
      setCurrent(Math.max(0, Math.min(n, maxIndex)));
    },
    [maxIndex]
  );

  useEffect(() => {
    if (!trackRef.current) return;
    const cardEl = trackRef.current.querySelector<HTMLElement>(".project-card");
    if (!cardEl) return;
    const cardW = cardEl.offsetWidth + 20;
    trackRef.current.style.transform = `translateX(-${current * cardW}px)`;
  }, [current, visibleCount]);

  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  const progress = maxIndex === 0 ? 100 : Math.round((current / maxIndex) * 100);

  return (
    <section
      id="projects"
      className="min-h-screen w-full flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-6xl w-full">

        {/* Header — matches About section pattern */}
        <p className="text-green-bright text-xs md:text-sm font-semibold uppercase tracking-[0.2em] mb-4">
          Projects
        </p>
        <h2 className="text-white/90 text-3xl md:text-5xl font-semibold leading-tight mb-3">
          Things I&apos;ve built along the way.
        </h2>
        <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10">
          A collection of projects — from class work to late-night experiments.
        </p>

        {/* Progress bar */}
        <div className="w-full h-[2px] bg-white/5 rounded-full mb-10 overflow-hidden">
          <div
            className="h-full bg-green-bright rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Carousel track */}
        <div
          className="overflow-hidden"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
          }}
        >
          <div
            ref={trackRef}
            className="flex gap-5 transition-transform duration-[450ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          >
            {projects.map((project) => (
              <div
                key={project.title}
                className="project-card flex-shrink-0 flex flex-col p-6 bg-light-navy/30 border border-white/5 rounded-sm hover:border-green-bright/20 hover:bg-light-navy/50 hover:-translate-y-1 transition-all duration-300 group"
                style={{
                  width: `calc(${100 / visibleCount}% - ${
                    (20 * (visibleCount - 1)) / visibleCount
                  }px)`,
                }}
              >
                <div className="flex justify-between items-start mb-5">
                  <FolderOpenRoundedIcon
                    sx={{ fontSize: 36 }}
                    className="text-green-bright"
                  />
                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/40 hover:text-green-bright transition-colors duration-200"
                        aria-label="GitHub"
                      >
                        <GitHubIcon sx={{ fontSize: 20 }} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/40 hover:text-green-bright transition-colors duration-200"
                        aria-label="Live site"
                      >
                        <OpenInNewRoundedIcon sx={{ fontSize: 20 }} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-white/90 text-lg font-semibold mb-2 group-hover:text-green-bright transition-colors duration-200">
                  {project.title}
                </h3>

                <p className="text-white/60 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-3 mt-5">
                  {project.tech.map((t) => (
                    <li key={t} className="text-white/40 text-xs font-mono">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center mt-7 gap-4">
          <div className="flex gap-2 flex-1">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`w-[6px] h-[6px] rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-green-bright scale-125"
                    : "bg-white/15 hover:bg-white/30"
                }`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => go(current - 1)}
            disabled={current === 0}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-green-bright/50 text-green-bright hover:bg-green-bright hover:text-onyx transition-all duration-300 disabled:opacity-25 disabled:cursor-not-allowed"
            aria-label="Previous"
          >
            <ArrowBackRoundedIcon sx={{ fontSize: 18 }} />
          </button>
          <button
            onClick={() => go(current + 1)}
            disabled={current >= maxIndex}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-green-bright/50 text-green-bright hover:bg-green-bright hover:text-onyx transition-all duration-300 disabled:opacity-25 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Projects;