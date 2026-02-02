"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Folder } from "lucide-react";

interface Project {
    title: string;
    description: string;
    technologies: string[];
    githubUrl: string;
    liveUrl?: string; // Added optional live URL for flexibility
}

const projects: Project[] = [
    {
        title: "NeuroPlan v.3",
        description:
            "A terminal-based productivity tool inspired by Emacs Org-mode. Features a keyboard-driven TUI (Text User Interface), hierarchical task management, and a built-in reminder system for focused workflow.",
        technologies: ["Python", "Curses", "Org-Mode", "TUI"],
        githubUrl: "https://github.com/halfthew0rldaway/neuroplan-v.3",
    },
    {
        title: "Curio",
        description:
            "A personal digital collection manager for archiving and tracking items. Features detailed record-keeping, media attachments, and search functionality. Built with a focus on simplicity and ease of use.",
        technologies: ["Laravel 10", "Blade", "MySQL", "Tailwind CSS"],
        githubUrl: "https://github.com/halfthew0rldaway/curio",
    },
    {
        title: "Perpus Digital",
        description:
            "Modern, responsive, and elegant library information system. Built for efficiency, visual beauty, and ease of use for beginners to professionals. Handles book cataloging, member management, and loan tracking.",
        technologies: ["Laravel 11", "Blade", "MySQL", "Tailwind CSS"],
        githubUrl: "https://github.com/halfthew0rldaway/manajemen-perpustakaan-digital",
    },
    {
        title: "Gear-In",
        description:
            "A comprehensive inventory oversight system designed to streamline equipment tracking and stock management. Features real-time stock updates, detailed asset reporting, and a responsive dashboard for efficient warehouse operations.",
        technologies: ["Laravel 12", "Blade", "MySQL", "Tailwind CSS", "Pest PHP"],
        githubUrl: "https://github.com/halfthew0rldaway/gear-in",
    },
    {
        title: "Kalkulator Kalori",
        description:
            "A simple yet effective tool to calculate daily calorie needs based on activity levels and personal stats. Provides a user-friendly interface for health tracking.",
        technologies: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/halfthew0rldaway/kalkulatorkalori",
        liveUrl: "https://halfthew0rldaway.github.io/kalkulatorkalori/",
    },
    {
        title: "Pomodoro",
        description:
            "A productivity timer focusing on the Pomodoro Technique. Features customizable timer settings and a clean, distraction-free interface to enhance focus and workflow.",
        technologies: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/halfthew0rldaway/pomodoro",
        liveUrl: "https://halfthew0rldaway.github.io/pomodoro/",
    },
    {
        title: "Utilify",
        description:
            "A versatile collection of web utilities designed to simplify everyday digital tasks. Includes tools for text manipulation, unit conversion, and more, all in one accessible interface.",
        technologies: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/halfthew0rldaway/utilify",
        liveUrl: "https://halfthew0rldaway.github.io/utilify/",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="px-6 md:px-12 py-32 bg-[#0f0f0f]">
            <div className="max-w-[1200px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Projects</h2>
                    <div className="h-1 w-20 bg-neutral-800 rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                            className="group relative bg-[#141414] border border-[#222] p-8 rounded-lg hover:border-[#444] transition-all hover:bg-[#181818]"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-[#1a1a1a] rounded-lg border border-[#222] group-hover:border-[#333] transition-colors">
                                    <Folder className="w-6 h-6 text-[#e0e0e0]" />
                                </div>
                                <div className="flex gap-4">
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#a0a0a0] hover:text-white transition-colors"
                                        aria-label="View Source"
                                    >
                                        <Github className="w-5 h-5" />
                                    </a>
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[#a0a0a0] hover:text-white transition-colors"
                                            aria-label="View Live Site"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-[#a0a0a0] leading-[1.7] mb-8 text-justify">
                                {project.description}
                            </p>

                            <ul className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                                {project.technologies.map((tech) => (
                                    <li
                                        key={tech}
                                        className="text-sm font-mono text-[#888] group-hover:text-[#ccc] transition-colors"
                                    >
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
