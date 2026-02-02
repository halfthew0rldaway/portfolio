"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function SectionNavigator() {
    const { scrollYProgress } = useScroll();
    const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

    // Create a continuous line that fills up as you scroll
    return (
        <div className="fixed left-6 md:left-12 top-0 bottom-0 w-[1px] hidden xl:block pointer-events-none z-40">
            {/* Base Line */}
            <div className="absolute inset-y-0 w-full bg-[#222]"></div>

            {/* Progress Line */}
            <motion.div
                className="absolute top-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 origin-top"
                style={{ scaleY: scrollYProgress, height: "100%" }}
            />
        </div>
    );
}
