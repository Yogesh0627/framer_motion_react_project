import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
const ToggleBox = () => {
    const [isVisible, setIsVisible] = useState(true);
    return (
        <>
            <div style={{ marginTop: "2rem", textAlign: "center" }}>
                <button onClick={() => setIsVisible(!isVisible)}>Toggle Box</button>
            </div>
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div
                            style={{
                                padding: "1rem",
                                border: "1px solid #ccc",
                                borderRadius: "8px",
                            }}
                        >
                            This is a toggleable box.
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ToggleBox;
