"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Mail, Terminal } from "lucide-react";
import Typewriter from "@/components/Typewriter";

export default function Hero() {
    return (
        <section className="min-h-screen flex items-center px-4 md:px-12 py-24 md:py-32 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
                <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-500/10 via-purple-500/5 to-transparent blur-[120px] opacity-30"></div>
            </div>

            <div className="max-w-[1200px] mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1a1a1a] border border-[#333] text-sm text-[#e0e0e0] mb-8 font-mono">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Available for Work
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-[1.1]">
                        Wisnu Widya<br />Pradana
                    </h1>

                    <p className="text-xl md:text-2xl mb-8 font-mono text-[var(--text-muted)] min-h-[36px]">
                        <Typewriter />
                    </p>

                    <p className="text-xl max-w-2xl leading-relaxed text-[var(--text-secondary)] mb-12">
                        I am a software engineer specializing in functional, scalable web applications. I work primarily with Laravel and the JavaScript ecosystem to build useful tools and systems.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <a
                            href="#projects"
                            className="group flex items-center gap-3 px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-[#e0e0e0] transition-colors"
                        >
                            View Projects
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="https://github.com/halfthew0rldaway"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-6 py-3 bg-[#1a1a1a] text-white font-medium rounded-md border border-[#333] hover:border-[#555] transition-colors"
                        >
                            <Github className="w-5 h-5" />
                            GitHub
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
