"use client";

import { motion } from "framer-motion";
import { Code2, Database, Terminal, Layout, Cpu, Wrench, User, Users, Lightbulb, Headphones, Zap } from "lucide-react";
import { Icons } from "@/components/Icons";

interface SkillCategory {
    category: string;
    icon: React.ReactNode;
    skills: { name: string; icon?: React.ReactNode }[];
}

const technicalSkills: SkillCategory[] = [
    {
        category: "Languages",
        icon: <Code2 className="w-5 h-5 text-blue-400" />,
        skills: [
            { name: "PHP", icon: <Icons.PHP className="w-4 h-4" /> },
            { name: "JavaScript", icon: <Icons.React className="w-4 h-4" /> },
            { name: "Python", icon: <Terminal className="w-4 h-4" /> },
            { name: "SQL", icon: <Database className="w-4 h-4" /> },
            { name: "HTML/CSS", icon: <Layout className="w-4 h-4" /> },
        ],
    },
    {
        category: "Frameworks",
        icon: <Layout className="w-5 h-5 text-purple-400" />,
        skills: [
            { name: "Laravel", icon: <Icons.Laravel className="w-4 h-4" /> },
            { name: "Next.js", icon: <Icons.Nextjs className="w-4 h-4" /> },
            { name: "React", icon: <Icons.React className="w-4 h-4" /> },
            { name: "Tailwind", icon: <Icons.Tailwind className="w-4 h-4" /> },
            { name: "Alpine.js", icon: <Code2 className="w-4 h-4" /> },
            { name: "Blade", icon: <Code2 className="w-4 h-4" /> },
        ],
    },
    {
        category: "Databases",
        icon: <Database className="w-5 h-5 text-green-400" />,
        skills: [
            { name: "MySQL", icon: <Database className="w-4 h-4" /> },
            { name: "SQLite", icon: <Database className="w-4 h-4" /> },
        ],
    },
    {
        category: "Tools",
        icon: <Wrench className="w-5 h-5 text-orange-400" />,
        skills: [
            { name: "Git", icon: <Icons.Git className="w-4 h-4" /> },
            { name: "Docker", icon: <Icons.Docker className="w-4 h-4" /> },
            { name: "REST APIs", icon: <Terminal className="w-4 h-4" /> },
            { name: "Composer", icon: <Terminal className="w-4 h-4" /> },
        ],
    },
    {
        category: "Environment",
        icon: <Terminal className="w-5 h-5 text-gray-400" />,
        skills: [
            { name: "Fedora Linux", icon: <Icons.Linux className="w-4 h-4" /> },
            { name: "Windows", icon: <Terminal className="w-4 h-4" /> },
            { name: "macOS", icon: <Terminal className="w-4 h-4" /> },
        ],
    },
    {
        category: "Hardware",
        icon: <Cpu className="w-5 h-5 text-red-400" />,
        skills: [
            { name: "Diagnostics", icon: <Cpu className="w-4 h-4" /> },
            { name: "Maintenance", icon: <Wrench className="w-4 h-4" /> },
            { name: "Troubleshooting", icon: <Wrench className="w-4 h-4" /> },
        ],
    },
];

const softSkills: SkillCategory[] = [
    {
        category: "Soft Skills",
        icon: <User className="w-5 h-5 text-pink-400" />,
        skills: [
            { name: "Team Coordination", icon: <Users className="w-4 h-4" /> },
            { name: "Problem Solving", icon: <Lightbulb className="w-4 h-4" /> },
            { name: "Tech Support", icon: <Headphones className="w-4 h-4" /> },
            { name: "Adaptability", icon: <Zap className="w-4 h-4" /> },
        ],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
};

export default function Skills() {
    return (
        <section id="skills" className="px-6 md:px-12 py-32 bg-[#0f0f0f]">
            <div className="max-w-[1200px] mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills</h2>
                    <div className="h-1 w-20 bg-neutral-800 rounded-full mx-auto"></div>
                </motion.div>

                <div className="space-y-20">
                    <div>
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl font-semibold mb-8 text-[var(--text-secondary)] border-l-4 border-blue-500 pl-4"
                        >
                            Technical
                        </motion.h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {technicalSkills.map((category, index) => (
                                <motion.div
                                    key={category.category}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-[#141414] border border-[#222] p-6 rounded-xl hover:border-[#333] transition-all group h-full hover:shadow-2xl hover:bg-[#181818]"
                                >
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="p-3 bg-[#1a1a1a] rounded-lg border border-[#222] group-hover:border-[#333] group-hover:scale-110 transition-all duration-300">
                                            {category.icon}
                                        </div>
                                        <h3 className="text-lg font-bold tracking-wide text-white/90">
                                            {category.category}
                                        </h3>
                                    </div>

                                    <motion.div
                                        variants={containerVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        className="grid grid-cols-2 gap-3"
                                    >
                                        {category.skills.map((skill) => (
                                            <motion.div
                                                key={skill.name}
                                                variants={itemVariants}
                                                className="flex items-center gap-2.5 p-2 rounded-md bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
                                            >
                                                <span className="opacity-70 text-blue-200/80">{skill.icon}</span>
                                                <span className="text-sm font-medium text-neutral-300">{skill.name}</span>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl font-semibold mb-8 text-[var(--text-secondary)] border-l-4 border-pink-500 pl-4"
                        >
                            Interpersonal
                        </motion.h3>
                        <div className="flex flex-wrap justify-center gap-8">
                            {softSkills.map((category, index) => (
                                <motion.div
                                    key={category.category}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-[#141414] border border-[#222] p-6 rounded-xl hover:border-[#333] transition-all group w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] hover:shadow-2xl hover:bg-[#181818]"
                                >
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="p-3 bg-[#1a1a1a] rounded-lg border border-[#222] group-hover:border-[#333] group-hover:scale-110 transition-all duration-300">
                                            {category.icon}
                                        </div>
                                        <h3 className="text-lg font-bold tracking-wide text-white/90">
                                            {category.category}
                                        </h3>
                                    </div>

                                    <motion.div
                                        variants={containerVariants}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true }}
                                        className="grid grid-cols-2 gap-3"
                                    >
                                        {category.skills.map((skill) => (
                                            <motion.div
                                                key={skill.name}
                                                variants={itemVariants}
                                                className="flex items-center gap-2.5 p-2 rounded-md bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
                                            >
                                                <span className="opacity-70 text-pink-200/80">{skill.icon}</span>
                                                <span className="text-sm font-medium text-neutral-300">{skill.name}</span>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
