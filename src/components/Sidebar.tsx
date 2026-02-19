import { useState } from "react";
import { motion } from "framer-motion";
const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    const links = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Settings", href: "#" },
        { name: "Logout", href: "#" },
    ];

    const sideBarVariants = {
        open: { width: "16rem" },
        closed: { width: "4.5rem" },
    };

    const childVariants = {
        open: {
            opacity: 1,
            y: 0,
        },
        closed: {
            opacity: 0,
            y: -10,
        },
    };

    const parentVariants = {
        open: {
            transition: {
                staggerChildren: 0.7,
                delayChildren: 0.2,
            },
        },
        closed: {
            transition: {
                staggerChildren: 0.5,
                staggerDirection: -1,
            },
        },
    };

    // aniamte orcahsestration
    return (
        <>
            <motion.div
                initial={false}
                animate={isOpen ? "open" : "closed"}
                whileHover="open"
                exit={"closed"}
                transition={{
                    duration: 0.3,
                }}
                className="h-full border-r border-neutral-400"
            >
                <motion.nav
                    // initial={{
                    //     width: "4.5rem",
                    // }}
                    // animate={{
                    //     width: isOpen ? "16rem" : "4.5rem",
                    // }}
                    variants={sideBarVariants}
                    // initial={false}
                    // animate={isOpen ? "open" : "closed"}
                    // transition={{
                    //     duration: 0.3,
                    //     ease: "easeInOut",
                    // }}
                    className="h-full bg-white shadow-md"
                >
                    <div className="flex items-center justify-between p-4">
                        <h2 className={`text-xl font-semibold ${!isOpen && "sr-only"}`}>
                            Dashboard
                        </h2>
                        <button
                            onClick={toggleSidebar}
                            className="rounded-full bg-white p-2 shadow-md hover:bg-gray-100 focus:outline-none"
                        >
                            {isOpen ? "Close" : "Open"}
                        </button>
                    </div>

                    <div className="relative">
                        <nav className="p-4">
                            <motion.ul variants={parentVariants} className="space-y-2">
                                {links.map((link) => (
                                    <motion.li variants={childVariants} key={link.name}>
                                        <a
                                            href={link.href}
                                            className="flex items-center rounded-md p-2 text-gray-700 hover:bg-gray-200"
                                        >
                                            {link.name}
                                        </a>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </nav>
                    </div>
                </motion.nav>
            </motion.div>
        </>
    );
};

export default Sidebar;
