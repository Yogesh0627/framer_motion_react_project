import { motion } from "framer-motion";

const cardVariants = {
    initial: {
        opacity: 0,
        y: 50,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeInOut",
        },
    },
    hover: {
        scale: 1.1,
        boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
        transition: {
            duration: 0.3,
            ease: "easeInOut",
        },
    },
} as const;
const Card = () => {
    return (
        <motion.div
            variants={cardVariants}
            initial="initial"
            animate="visible"
            whileHover="hover"
            style={{
                width: 300,
                height: 500,
                background: "lightgreen",
                margin: "2rem auto",
                borderRadius: 20,
                textAlign: "center",
                fontSize: "1.5rem",
                padding: "2rem",
            }}
        ></motion.div>
    );
};

export default Card;
