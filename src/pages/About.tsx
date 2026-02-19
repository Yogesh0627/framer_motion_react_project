import { Link } from "react-router-dom";
import { motion } from "framer-motion";
const About = () => {
    const pageVariants = {
        initial: {opacity: 0 , y :40},
        animate: {opacity:1, y:0} ,
        exit: {opacity:0, y: -40}
    }

    const navBarVariants = {
        initial: {y: -100, opacity: 0},
        animate: {y: 0, opacity: 1,
            transition: { duration: 3, ease: "easeInOut" }} as const,
        exit: {y: 100, opacity: 0},
    }

    const  cardVariants = {
        initial: {opacity: 0, y: 40},
        animate: {opacity:1, y:0, transition: { duration: 3, ease: "easeInOut" }} as const,
        exit: {opacity:0, y:-40},
        hover:{
            scale: 1.05,
            boxShadow: "0px 10px 20px rgba(0,0,0,0.2)",
            transition: { duration: 0.3, ease: "easeInOut" }
        } as const
    }

    const buttonVariants = {
        hover:{
            scale: 1.1,
            boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
            transition: { type: "spring", stiffness: 400 }
        } as const,
        tap:{
            scale: 2.5,
            transition: { type: "spring", stiffness: 400 }
        } as const
    }

    const cardDivVariants = {
        initial: {opacity: 0, x: 100},
        animate: {opacity:1, x:0, transition: { type: "spring", stiffness: 400 }} as const,
        exit: {opacity:0, x:-100},
    }
    return (
        <>
            <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 2 }}
        style={{ padding: "2rem", borderRadius: "8px", minHeight: "100vh" }}
        
        >
            <div>About Page</div>
            <div>This is the About Page!</div>
            <Link to="/home">Go to Home Page</Link>
        </motion.div>


        <motion.button
        whileHover={{ scale: 1.1, boxShadow: "0px 5px 15px rgba(0,0,0,0.3)" }}
        whileTap={{ scale: 0.9 }}
        transition = {{ type: "spring", stiffness: 400 }}
        style={{ padding: "1rem 2rem", borderRadius: "8px", background: "lightblue", border: "none", cursor: "pointer" }}
        >
            Click Me
        </motion.button>

            <motion.div
            variants={navBarVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            textAlign: "center",
            padding: "3rem",
            borderRadius: "8px",
            }}
        >
            <h1>Welcome To Framer Motion</h1>
            <p>Interactive, clean and responsive with motion magic</p>
        </motion.div>

        <motion.div
            variants={cardDivVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{
                display: "flex",
                gap: "3rem",
                marginTop: "2rem",
            flexDirection: "row", 
            alignItems: "center", 
            justifyContent: "center",
            }}>
            {Array.from({ length: 3 }).map((_, index) => (
                <motion.div
                    key={index}
                    variants={cardVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    whileHover="hover"
                
                    style={{
                        width: 400,
                        height: 300,
                        background: "lightcoral",
                        borderRadius: 20,
                        padding: "1rem",
                        boxSizing: "border-box",
                    }}
                >
                    <h2>Card {index + 1}</h2>
                    <p>This is the content of card {index + 1}.</p>
                </motion.div>
            ))}
        </motion.div>

        <div style={{ textAlign: "center" }}>
            <motion.button
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                style={{ padding: "1rem 2rem", borderRadius: "8px", background: "lightblue", border: "none", cursor: "pointer", marginTop: "2rem" }}
            >
                Click Me
            </motion.button>
        </div>

            <motion.div
        animate = {{x: [0, 800, 800, 0,0], y: [0,0,400,400,0], rotate: [0,0,90,90,0]}}
        transition={{ duration: 5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }} 
        style={{width: 200, height:200, background:"cyan"}}></motion.div>

            <motion.div
                drag
                whileDrag={{ scale: 0.5, rotate: 90 }}
                dragConstraints={{ left: 0, right: 100, top: -100, bottom: 100 }}
                style={{ width: 200, height: 200, background: "cyan" }}
            ></motion.div>
        </>
    );
};

export default About;
