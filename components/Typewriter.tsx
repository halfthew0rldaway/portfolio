"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const words = [
    "Entry-Level Software Engineer",
    "Laravel Developer",
    "Computer Technician",
    "Linux Enthusiast",
];

export default function Typewriter() {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const [blink, setBlink] = useState(true);

    // Blinking cursor
    useEffect(() => {
        const timeout2 = setTimeout(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearTimeout(timeout2);
    }, [blink]);

    useEffect(() => {
        if (subIndex === words[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 2000); // Wait before deleting
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? 50 : 100); // Speed of typing/deleting

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse]);

    return (
        <span className="font-mono text-[var(--text-muted)]">
            &gt; {words[index].substring(0, subIndex)}
            {blink ? <span className="text-white">_</span> : <span className="opacity-0">_</span>}
        </span>
    );
}
