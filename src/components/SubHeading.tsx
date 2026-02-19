import React from "react";
import { cn } from "../utils/cn";
import {motion} from "framer-motion"

interface SubHeadingProps {
    as?: "h2" | "h3" | "h4" | "h5" | "h6";
    children: React.ReactNode;
    className?: string
}

const SubHeading = ({ as: Tag = "h2", children, className }: SubHeadingProps) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 10,
                filter: "blur(10px)"
            }}
            whileInView={{
                opacity: 1,
                filter: "blur(0px)",
                y: 0
            }}
            transition={{
                duration: 0.3,
                ease: "easeInOut",
                delay: 0.2
            }}
            viewport={{
                once: true
            }}
            >
            <Tag className={cn("max-w-lg pt-4 text-sm text-text-secondary", className)}>
                {children}
            </Tag>
        </motion.div>
    );
};

export default SubHeading;

