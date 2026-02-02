"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
    return (
        <section id="education" className="px-6 md:px-12 py-32 bg-[#0f0f0f]">
            <div className="max-w-[1200px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Education</h2>
                    <div className="h-1 w-20 bg-neutral-800 rounded-full"></div>
                </motion.div>

                <div className="space-y-12 max-w-4xl relative border-l border-[#222] ml-3 md:ml-6 pl-8 md:pl-12 py-2">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="relative"
                    >
                        <div className="absolute -left-[41px] md:-left-[59px] top-1 h-5 w-5 rounded-full border-4 border-[#0f0f0f] bg-blue-500"></div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                            <h3 className="text-2xl md:text-3xl font-bold text-white">
                                Universitas Dian Nusantara
                            </h3>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a1a1a] text-sm text-[var(--text-secondary)] border border-[#333]">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>2023 - Present</span>
                            </span>
                        </div>

                        <p className="text-xl text-[var(--text-secondary)] mb-2 font-medium">
                            Informatics Engineering (Teknik Informatika)
                        </p>
                        <p className="text-lg text-[var(--text-muted)] flex items-center gap-2">
                            <GraduationCap className="w-5 h-5" />
                            Employee Class • Semester 6
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -left-[41px] md:-left-[59px] top-1 h-5 w-5 rounded-full border-4 border-[#0f0f0f] bg-neutral-600"></div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                            <h3 className="text-2xl md:text-3xl font-bold text-white">
                                SMK Informatika Amanah Bangsa
                            </h3>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a1a1a] text-sm text-[var(--text-muted)] border border-[#333]">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>2019 – 2022</span>
                            </span>
                        </div>

                        <p className="text-xl text-[var(--text-secondary)]">
                            Computer & Network Engineering
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
