import { useAnimate, motion, stagger } from "framer-motion";
import { useEffect } from "react";

const AnimatedText = () => {
    const [scope, animate] = useAnimate();
    const text =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi architecto hic officiis pariatur laboriosam, possimus ad vel voluptatem est iste.";

    useEffect(() => {
        startAnimating();
    }, []);

    const startAnimating = () => {
        animate(
            "span",
            { opacity: 1, filter: "blur(0px)", y: 0 },
            { duration: 0.5, ease: "easeInOut", delay: stagger(0.02) } // stagger is used for
        );
    };
    return (
        <div className="justify-centre flex min-h-screen items-center bg-black">
            <div ref={scope} className="mx-auto max-w-2xl text-4xl font-bold text-white">
                {/* <motion.span style={{
                    opacity:0
                }}
                className="inline-block"
                >
                    {text}

                </motion.span> */}

                {/* <button onClick={startAnimating} className="bg-neutral-800 px-4 py-2 rounded-md cursor-pointer active:scale-110  transition duration-200">What is Lorem ?</button> */}
                {text.split(" ").map((word, index) => (
                    <motion.span
                        style={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                        className="inline-block"
                        key={word + index}
                    >
                        {word} &nbsp;
                    </motion.span>
                ))}
            </div>
        </div>
    );
};

export default AnimatedText;
