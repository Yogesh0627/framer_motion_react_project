import {
    IconArrowLeft,
    IconChartBar,
    IconRocket,
    IconSettings,
    IconShieldCheck,
} from "@tabler/icons-react";
import {
    useMotionValueEvent,
    useScroll,
    useTransform,
    motion,
    useMotionTemplate,
    useSpring,
} from "framer-motion";
import { useRef, useState } from "react";

interface FeatureType {
    icon: React.ReactNode;
    title: string;
    description: string;
    content: React.ReactNode;
}

export const featureBackgrounds: string[] = [
    "#E3F2FD", // Light Blue
    "#E8F5E9", // Light Green
    "#FFF3E0", // Light Orange
    "#FCE4EC", // Light Pink
    "#EDE7F6", // Light Purple
    "#FFFDE7", // Light Yellow
    "#E0F7FA", // Light Cyan
    "#F3E5F5", // Light Lavender
    "#F1F8E9", // Soft Lime
    "#ECEFF1", // Soft Gray
];

const MotionHookExample = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });
    const [background, setBackground] = useState<string>(featureBackgrounds[0]);
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const index = Math.min(
            Math.floor(latest * featureBackgrounds.length),
            featureBackgrounds.length - 1
        );
        setBackground(featureBackgrounds[index]);
        console.log(`Overall scroll progress: ${latest}`);
    });

    const features: FeatureType[] = [
        {
            icon: <IconArrowLeft size={32} color="white" />,
            title: "Smooth Animations",
            description: "Easily create smooth and interactive animations with minimal code.",
            content: (
                <div className="h-40 w-40 bg-cyan-300 text-center text-xl font-bold text-white">
                    Animation Content
                </div>
            ),
        },
        {
            icon: <IconSettings size={32} color="white" />,
            title: "Customizable Components",
            description:
                "Easily modify styles, structure, and behavior to match your brand identity.",
            content: (
                <div className="h-40 w-40 bg-blue-300 text-center text-xl font-bold text-white">
                    Customization Options
                </div>
            ),
        },
        {
            icon: <IconRocket size={32} color="white" />,
            title: "Performance Optimized",
            description:
                "Built with performance in mind for faster rendering and seamless interaction.",
            content: (
                <div className="h-40 w-40 bg-pink-300 text-center text-xl font-bold text-white">
                    Performance Metrics
                </div>
            ),
        },
        {
            icon: <IconChartBar size={32} color="white" />,
            title: "Analytics Integration",
            description: "Get insights with built-in analytics and data visualization components.",
            content: (
                <div className="h-40 w-40 bg-yellow-300 text-center text-xl font-bold text-white">
                    Analytics Dashboard
                </div>
            ),
        },
        {
            icon: <IconShieldCheck size={32} color="white" />,
            title: "Secure by Design",
            description: "Advanced security features to protect data and ensure compliance.",
            content: (
                <div className="h-40 w-40 bg-red-300 text-center text-xl font-bold text-white">
                    Security Configurations
                </div>
            ),
        },
    ];

    return (
        <motion.div
            ref={containerRef}
            animate={{ background }}
            className="flex min-h-screen items-center justify-center bg-neutral-900"
        >
            <div className="mx-auto flex max-w-4xl flex-col gap-10 py-40">
                {features.map((feature, index) => (
                    <Card {...feature} />
                ))}
            </div>
        </motion.div>
    );
};

const Card = (feature: FeatureType) => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"], //start end means when the start of the target hits the end of the viewport , // end start means when the end of the target hits the start of the viewport 0 or 1
    });

    // useMotionValueEvent(scrollYProgress, "change", (latest)=>{
    //   console.log(`Scroll progress for ${feature.title}: ${latest}`);
    // });

    const translateContent = useSpring(useTransform(scrollYProgress, [0, 1], [200, -300]), {
        stiffness: 100,
        damping: 30,
        mass: 1,
    }); // when scrollYProgress is 0 , translateContent will be 200 , when scrollYProgress is 1 , translateContent will be -300 , and in between it will be interpolated linearly
    // So as we scroll the content will move from 200 to -300 on the y axis
    // scrollYprogess ki value jb bhi 0 se 1 k beech me change hogi to translateContent ki some value 200 se -300 k beech me change hogi
    // the array in useTransform are the keyframes can take multiple values like [0, 0.5, 1] and the output will also have same number of values like [200, -100, -300]

    const opacityContent = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]); // when scrollYProgress is 0 , opacityContent will be 0 , when scrollYProgress is 0.5 , opacityContent will be 1 , when scrollYProgress is 1 , opacityContent will be 0

    const blur = useTransform(scrollYProgress, [0.5, 1], [0, 10]); // when scrollYProgress is 0.5 , blur will be 10px , when scrollYProgress is 1 , blur will be 0px

    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]); // when scrollYProgress is 0 , scale will be 0.8 , when scrollYProgress is 0.5 , scale will be 1.2 , when scrollYProgress is 1 , scale will be 0.8
    return (
        <div ref={ref} key={feature.title} className="grid grid-cols-2 items-center gap-20 py-40">
            <motion.div
                style={{ filter: useMotionTemplate`blur(${blur}px)`, scale: scale }}
                className="flex flex-col gap-5"
            >
                {feature.icon}
                <h3 className="text-4xl font-bold text-white">{feature.title}</h3>
                <p className="text-lg text-neutral-400">{feature.description}</p>
            </motion.div>
            <motion.div style={{ y: translateContent, opacity: opacityContent }}>
                {feature.content}
            </motion.div>
        </div>
    );
};

export default MotionHookExample;
