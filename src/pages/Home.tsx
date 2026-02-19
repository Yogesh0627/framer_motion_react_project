import { Link } from "react-router-dom";
import  {hover, motion} from "framer-motion"
import Content from "../components/Content";
import AnimatedText from "../components/AnimatedText";
import AnimationSequences from "../components/AnimationSequences";
import LayoutCard from "../components/LayoutCard";
import MotionComponents from "../components/MotionComponents";
import MotionHookExample from "../components/MotionHookExample";
// import Sidebar from "../components/Sidebar";
import ToggleBox from "../components/ToggleBox";
import Card from "../components/Card";
const Home = () => {
    const pageVariants = {
        initial: {opacity: 0 , y :-40},
        animate: {opacity:1, y:0} ,
        exit: {opacity:0, y:-40}
    }

    const navBarVariants = {
        initial: {y: -100, opacity: 0},
        animate: {y: 0, opacity: 1,
            transition: { duration: 3, ease: "easeInOut" }

        } as const,
        exit: {y: 100, opacity: 0},
    }

    const contentVariants = {
        initial: {opacity: 0, y: 100},
        animate: {opacity:1, y:0, transition: { duration: 3, ease: "easeInOut" } } as const,
        exit: {opacity:0, y: -100},
    }

    const navBarOptions = {
        initial: {opacity: 0, y: -100},
        animate: {opacity:1, y:0, transition: { type: "spring", stiffness: 200} } as const,
        exit: {opacity:0, y: -100},
        hover: { scale: 1.1, color: "red" }
    }
    return (
        <>
            {/* <motion.div
        
        /> */}
            <motion.div
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 2 }}
            style={{ padding: "2rem", borderRadius: "8px", minHeight: "100vh" ,}}
        >
            <div>Home Page</div>
            <div>Welcome to the Home Page!</div>
            <Link to="/about">Go to About Page</Link> 
        </motion.div>

        <ToggleBox />

        <Card />

            <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>

            <motion.nav
                variants={navBarVariants}
                initial="initial"
                animate="animate"
                exit="exit"

                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "violet", paddingLeft: "3rem", paddingRight: "3rem" }}
            >
                <div>
                    <h2>Motion Site </h2>
                </div>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "space-between" }}>
                    <motion.p
                    variants={navBarOptions}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    whileHover="hover"
                    >Home</motion.p>
                    <motion.p
                    variants={navBarOptions}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                        whileHover="hover"

                    >About</motion.p>
                    <motion.p
                    variants={navBarOptions}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                        whileHover="hover"

                        >Contact</motion.p>
                </div>
            </motion.nav>


            <motion.div
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                style={{flexGrow:1}}
            >

                <div
                    style={{ padding: "2rem", borderRadius: "8px", height: "100%", border: "2px solid red", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}

                >
                    <h1>Welcome to Motion World</h1>
                    <p>Experience the smoothest animations with Framer Motion and React.</p>
                </div>
            </motion.div>
            </div>

            {/* <MotionComponents /> */}

            {/* <Content /> */}

            {/* <Sidebar/> */}

            {/* <MotionHookExample /> */}

            {/* <LayoutCard /> */}

            {/* <AnimatedText/> */}
            {/* <AnimationSequences/> */}
        </>
    );
};

export default Home;
