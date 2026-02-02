"use client";

import { motion } from "framer-motion";
import Terminal from "@/components/Terminal";

export default function About() {
    return (
        <section id="about" className="px-6 md:px-12 py-32 bg-[#0f0f0f]">
            <div className="max-w-[1200px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
                    <div className="h-1 w-20 bg-neutral-800 rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="space-y-6 text-xl leading-[1.8] text-[var(--text-secondary)] text-justify"
                    >
                        <p>
                            <span className="text-white font-semibold">Hello! I'm Wisnu.</span> I'm an entry-level software engineer with a background in IT support and hardware maintenance.
                        </p>
                        <p>
                            I started out fixing computers and troubleshooting operating systems. That hands-on experience eventually got me interested in programming. I enjoy the technical side of things, like debugging backend code or configuring my Linux environment.
                        </p>
                        <p>
                            I focus on writing code that is clean and practical. When I am not working on web projects, I spend my time exploring different Linux distributions and learning new tools.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="w-full flex justify-center lg:justify-end"
                    >
                        <Terminal />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
