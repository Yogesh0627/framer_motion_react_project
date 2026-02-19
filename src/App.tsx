// import './App.css'
// import { motion } from "framer-motion";
import AllRoutes from "./routes/AllRoutes";
import { Toaster } from "sonner";

function App() {
    return (
        <>  
            <Toaster position="top-center"/>
            {/* <div>Hello World</div> */}
            {/* <motion.div
            style={{
                background: "#8b5cf6",
                margin: "5rem auto",
                borderRadius: 20,
                height: "100px",
                width: "100px"

            }}
            initial={{opacity:0}}
            animate={{opacity:1,x:200}}
            transition={{duration:2 , ease: "easeInOut"}}
            /> */}

            {/* <motion.div
            initial={{opacity:0, y: -50}}
            animate={{opacity:1, y:0}}
            transition={{duration:1}}
            style={{
                width: 150,
                height: 150,
                borderRadius: 10,
                background: "cyan",
                margin: "3rem auto"
            }}
            /> */}

            <AllRoutes />

            {/* </motion.div> */}
        </>
    );
}

export default App;
