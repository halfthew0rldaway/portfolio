"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal as TerminalIcon, Cpu, Monitor, Disc, Speaker, Layers, Box, Type } from "lucide-react";

export default function Terminal() {
    const [commandTyped, setCommandTyped] = useState(false);
    const [showOutput, setShowOutput] = useState(false);

    // Typing animation sequence
    useEffect(() => {
        const timer1 = setTimeout(() => {
            setCommandTyped(true);
        }, 800);

        const timer2 = setTimeout(() => {
            setShowOutput(true);
        }, 2000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, []);

    // Split data into two balanced columns
    const leftColumn = [
        {
            group: "SOFTWARE",
            icon: <Layers className="w-4 h-4" />,
            color: "text-blue-400",
            items: [
                { label: "OS", value: "Fedora Linux 42" },
                { label: "Kernel", value: "6.14.0-63.fc42.x86_64" },
                { label: "Packages", value: "3116 (rpm), 25 (flatpak)" },
                { label: "Shell", value: "zsh 5.9" },
            ]
        },
        {
            group: "INTERFACE",
            icon: <Box className="w-4 h-4" />,
            color: "text-purple-400",
            items: [
                { label: "DE/WM", value: "Hyprland (Wayland)" },
                { label: "Theme", value: "Tokyonight-Dark" },
                { label: "Icons", value: "Bibata-Modern-Ice" },
                { label: "Font", value: "FantasqueSansMNFM" },
            ]
        }
    ];

    const rightColumn = [
        {
            group: "HARDWARE",
            icon: <Cpu className="w-4 h-4" />,
            color: "text-green-400",
            items: [
                { label: "Host", value: "Latitude 7490" },
                { label: "CPU", value: "i5-8350U (8) @ 3.60GHz" },
                { label: "GPU", value: "Intel UHD Graphics 620" },
                { label: "Display", value: "1920x1080 @ 60Hz" },
                { label: "Memory", value: "8.37 GiB / 16.00 GiB" },
            ]
        },
        {
            group: "MISC",
            icon: <Speaker className="w-4 h-4" />,
            color: "text-yellow-400",
            items: [
                { label: "Uptime", value: "58 mins" },
                { label: "Audio", value: "CX31993 HIFI Audio" },
            ]
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-4xl font-mono text-xs sm:text-sm leading-relaxed bg-[#0a0a0a] rounded-xl border border-[#333] overflow-hidden shadow-2xl relative select-none"
        >
            {/* Window Title Bar */}
            <div className="flex items-center gap-4 px-4 py-3 bg-[#141414] border-b border-[#222]">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors"></div>
                </div>
                <div className="flex-1 flex justify-center items-center gap-2 text-xs text-[#666] font-medium mr-12">
                    <TerminalIcon className="w-3 h-3" />
                    bleu@fedora: ~
                </div>
            </div>

            <div className="p-4 md:p-8 text-[#a9b1d6] min-h-[400px] flex flex-col">
                {/* Initial Prompt */}
                <div className="flex items-center flex-wrap gap-y-2 mb-8">
                    <div className="flex items-center bg-[#7aa2f7] text-[#1a1b26] px-3 py-1 rounded-l-sm relative mr-4 shadow-[4px_0_15px_-4px_rgba(122,162,247,0.3)]">
                        <span className="font-bold">Mon 2 Feb</span>
                        <div className="absolute top-0 -right-3 w-0 h-0 border-t-[14px] border-t-transparent border-l-[12px] border-l-[#7aa2f7] border-b-[14px] border-b-transparent"></div>
                    </div>

                    <div className="flex items-center bg-[#e0af68] text-[#1a1b26] px-3 py-1 relative mr-4 -ml-4 z-10 shadow-[4px_0_15px_-4px_rgba(224,175,104,0.3)]">
                        <div className="absolute top-0 -left-3 w-0 h-0 border-t-[14px] border-t-transparent border-l-[12px] border-l-[#0a0a0a] border-b-[14px] border-b-transparent"></div>
                        <strong className="tracking-wide">@bleu</strong>
                        <div className="absolute top-0 -right-3 w-0 h-0 border-t-[14px] border-t-transparent border-l-[12px] border-l-[#e0af68] border-b-[14px] border-b-transparent"></div>
                    </div>

                    <div className="ml-1 text-[#c0caf5] relative z-0 text-lg">
                        <TypewriterText text="fastfetch" startDelay={0} />
                    </div>
                </div>

                {/* Output Grid */}
                {showOutput && (
                    <div className="grid md:grid-cols-2 gap-8 md:gap-16 flex-1 px-2">
                        {/* Left Column */}
                        <div className="space-y-8">
                            {leftColumn.map((group, groupIdx) => (
                                <div key={groupIdx} className="space-y-3">
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * groupIdx }}
                                        className={`flex items-center gap-2 ${group.color} font-bold text-sm tracking-wider border-b border-[#222] pb-1 mb-3`}
                                    >
                                        {group.icon}
                                        {group.group}
                                    </motion.div>

                                    <div className="space-y-2">
                                        {group.items.map((item, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: (0.1 * groupIdx) + (0.05 * idx) }}
                                                className="flex justify-between items-baseline group"
                                            >
                                                <span className="text-[#565f89] font-medium group-hover:text-[#7aa2f7] transition-colors">{item.label}</span>
                                                <span className="text-[#a9b1d6] text-right truncate max-w-[120px] sm:max-w-[200px] border-b border-dashed border-[#222] group-hover:border-[#444] transition-colors pb-0.5">{item.value}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right Column */}
                        <div className="space-y-8">
                            {rightColumn.map((group, groupIdx) => (
                                <div key={groupIdx} className="space-y-3">
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + (0.1 * groupIdx) }}
                                        className={`flex items-center gap-2 ${group.color} font-bold text-sm tracking-wider border-b border-[#222] pb-1 mb-3`}
                                    >
                                        {group.icon}
                                        {group.group}
                                    </motion.div>

                                    <div className="space-y-2">
                                        {group.items.map((item, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.2 + (0.1 * groupIdx) + (0.05 * idx) }}
                                                className="flex justify-between items-baseline group"
                                            >
                                                <span className="text-[#565f89] font-medium group-hover:text-[#7aa2f7] transition-colors">{item.label}</span>
                                                <span className="text-[#a9b1d6] text-right truncate max-w-[120px] sm:max-w-[200px] border-b border-dashed border-[#222] group-hover:border-[#444] transition-colors pb-0.5">{item.value}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            ))}

                            {/* Color Palette */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="flex gap-2 justify-end pt-4"
                            >
                                {["bg-[#1a1b26]", "bg-[#f7768e]", "bg-[#9ece6a]", "bg-[#e0af68]", "bg-[#7aa2f7]", "bg-[#bb9af7]", "bg-[#7dcfff]", "bg-[#c0caf5]"].map((c, i) => (
                                    <div key={i} className={`w-3 h-3 rounded-full ${c} ring-1 ring-white/10 hover:scale-125 transition-transform cursor-pointer`}></div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                )}

                {/* Final Interactive Prompt */}
                {showOutput && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="flex items-center flex-wrap gap-y-2 mt-12"
                    >
                        <div className="flex items-center bg-[#7aa2f7] text-[#1a1b26] px-3 py-1 rounded-l-sm relative mr-4 opacity-50">
                            <span className="font-bold">Mon 2 Feb</span>
                            <div className="absolute top-0 -right-3 w-0 h-0 border-t-[14px] border-t-transparent border-l-[12px] border-l-[#7aa2f7] border-b-[14px] border-b-transparent"></div>
                        </div>

                        <div className="flex items-center gap-2 ml-[-10px] z-10 w-fit">
                            <motion.div
                                animate={{ opacity: [1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="w-2.5 h-5 bg-[#c0caf5]"
                            />
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}

function TypewriterText({ text, startDelay = 0 }: { text: string, startDelay?: number }) {
    const [displayedText, setDisplayedText] = useState("");
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const startTimer = setTimeout(() => {
            setStarted(true);
        }, startDelay);
        return () => clearTimeout(startTimer);
    }, [startDelay]);

    useEffect(() => {
        if (!started) return;
        let i = 0;
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, i + 1));
            i++;
            if (i === text.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, [text, started]);

    return (
        <span className="relative font-bold">
            {displayedText}
            {displayedText.length < text.length && started && (
                <span className="absolute -right-2 top-0 w-2.5 h-full bg-[#c0caf5] animate-pulse"></span>
            )}
        </span>
    );
}
