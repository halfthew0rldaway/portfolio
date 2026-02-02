"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="px-6 md:px-12 py-32 bg-[#0f0f0f]">
            <div className="max-w-[1200px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience</h2>
                    <div className="h-1 w-20 bg-neutral-800 rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl relative border-l border-[#222] ml-3 md:ml-6 pl-8 md:pl-12 py-2">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        className="relative"
                    >
                        <div className="absolute -left-[41px] md:-left-[59px] top-1 h-5 w-5 rounded-full border-4 border-[#0f0f0f] bg-purple-500"></div>

                        <div className="mb-8">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                                <h3 className="text-2xl md:text-3xl font-bold text-white">
                                    Computer Technician
                                </h3>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a1a1a] text-sm text-[var(--text-secondary)] border border-[#333]">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>2022 - Present</span>
                                </span>
                            </div>

                            <p className="text-xl text-[#a0a0a0] mb-1 font-medium flex items-center gap-2">
                                <Briefcase className="w-4 h-4" />
                                Yangversa Computer
                            </p>
                            <p className="text-sm text-[var(--text-muted)] mb-8 ml-6">
                                Pekayon Jaya, Bekasi Selatan, Kota Bekasi, Jawa Barat
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: "Intake & Assessment", text: "Collaborate with the sales and admin team to process repair intake, ensuring accurate initial assessment and data logging before technical service." },
                                    { title: "Software & Hardware", text: "Specialize in software troubleshooting (OS faults, data loss recovery) and entry-level hardware repairs (keyboards, batteries, screens, ports) for Windows and macOS devices." },
                                    { title: "Builds & Upgrades", text: "Perform comprehensive PC builds, component upgrades, and intricate system checks to ensure full functionality." },
                                    { title: "Reporting & Proposals", text: "Generate professional technical reports and cost-effective repair proposals, prioritizing rational and economic solutions for the admin team to present to customers." }
                                ].map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + (index * 0.1), duration: 0.4 }}
                                        className="relative pl-6 border-l-2 border-purple-500/30 hover:border-purple-500 transition-colors duration-300 group"
                                    >
                                        <h4 className="text-white font-medium mb-1 opacity-80 group-hover:opacity-100 transition-opacity">{item.title}</h4>
                                        <p className="text-[var(--text-secondary)] text-lg leading-relaxed text-justify group-hover:text-[#eee] transition-colors duration-300">
                                            {item.text}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
