"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code, Video } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/projects";

const VISIBLE_COUNT = 3;

function ProjectDetails({
  id,
  features,
  highlights,
}: {
  id: string;
  features?: string[];
  highlights?: string[];
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore =
    (features?.length ?? 0) > VISIBLE_COUNT ||
    (highlights?.length ?? 0) > VISIBLE_COUNT;
  const panelId = `${id}-details`;
  const slice = (items: string[]) =>
    expanded ? items : items.slice(0, VISIBLE_COUNT);

  if (!features && !highlights) return null;

  return (
    <div id={panelId} className="mb-8">
      {features && (
        <ul className="list-disc pl-5 mb-6 space-y-1 text-sm text-slate-600 dark:text-slate-400">
          {slice(features).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      {highlights && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Engineering highlights
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 dark:text-slate-400">
            {slice(highlights).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      )}
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

export default function Projects() {
  // --- SOUND FUNCTION ---
  const playClick = () => {
    const audio = new Audio('/click.mp3');
    audio.volume = 0.4;
    audio.play().catch(() => {});
  };

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#0a0a0a] border-t border-slate-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Projects
          </h2>
          <div className="w-20 h-1.5 bg-blue-500 rounded-full mt-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-slate-50 dark:bg-neutral-900 rounded-3xl p-8 border border-slate-200 dark:border-neutral-800 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 dark:hover:border-blue-900/50"
            >
              {project.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt={project.imageAlt ?? `${project.title} cover`}
                  className="w-full rounded-2xl mb-6 border border-slate-200 dark:border-neutral-800"
                />
              )}
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                {project.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {project.description}
              </p>
              {project.role && (
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                  <span className="font-semibold text-slate-900 dark:text-white">My role: </span>
                  {project.role}
                </p>
              )}
              <ProjectDetails
                id={project.id}
                features={project.features}
                highlights={project.highlights}
              />

              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 text-sm font-medium bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-neutral-700 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 border-t border-slate-200 dark:border-neutral-800">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="flex items-center whitespace-nowrap text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors"
                  >
                    <Code className="w-5 h-5 mr-2" />
                    Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="flex items-center whitespace-nowrap text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors"
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Live Demo
                  </a>
                )}
                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="flex items-center whitespace-nowrap text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors"
                  >
                    <Video className="w-5 h-5 mr-2" />
                    Video
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}