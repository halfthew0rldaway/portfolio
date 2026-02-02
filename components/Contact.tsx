"use client";

import { motion } from "framer-motion";
import { Mail, Github, ArrowUpRight } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="px-6 md:px-12 py-32 bg-[#0f0f0f]">
            <div className="max-w-[1200px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Contact</h2>
                    <div className="h-1 w-20 bg-neutral-800 rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
                    <motion.a
                        href="mailto:wisnuwidyapradana1@gmail.com"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
                        className="group flex flex-col p-8 bg-[#141414] border border-[#222] rounded-lg hover:border-[#444] hover:bg-[#1a1a1a] transition-all h-full"
                    >
                        <div className="flex justify-between items-start mb-auto">
                            <div className="p-3 bg-[#1a1a1a] rounded-lg border border-[#222] group-hover:border-[#333] transition-colors">
                                <Mail className="w-6 h-6 text-[#e0e0e0]" />
                            </div>
                            <ArrowUpRight className="w-5 h-5 text-[#666] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>
                        <div className="mt-8">
                            <h3 className="text-lg text-[var(--text-muted)] mb-2">Email</h3>
                            <p className="text-lg md:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors break-words">
                                wisnuwidyapradana1@gmail.com
                            </p>
                        </div>
                    </motion.a>

                    <motion.a
                        href="https://github.com/halfthew0rldaway"
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                        className="group flex flex-col p-8 bg-[#141414] border border-[#222] rounded-lg hover:border-[#444] hover:bg-[#1a1a1a] transition-all h-full"
                    >
                        <div className="flex justify-between items-start mb-auto">
                            <div className="p-3 bg-[#1a1a1a] rounded-lg border border-[#222] group-hover:border-[#333] transition-colors">
                                <Github className="w-6 h-6 text-[#e0e0e0]" />
                            </div>
                            <ArrowUpRight className="w-5 h-5 text-[#666] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </div>
                        <div className="mt-8">
                            <h3 className="text-lg text-[var(--text-muted)] mb-2">GitHub</h3>
                            <p className="text-lg md:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors break-words">
                                github.com/halfthew0rldaway
                            </p>
                        </div>
                    </motion.a>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                    className="mt-16 text-xl leading-[1.8] max-w-2xl mx-auto text-[var(--text-secondary)] text-center"
                >
                    I'm currently open to internship and junior software engineering opportunities.
                    Feel free to reach out if you'd like to collaborate or just say hi.
                </motion.p>
            </div>
        </section>
    );
}
