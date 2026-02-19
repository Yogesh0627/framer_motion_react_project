import { Link, Outlet, useNavigate } from "react-router-dom";
import Container from "./Container";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { cn } from "../utils/cn";
import Footer from "./Footer";

const Navbar = () => {
    const [hovered, setHovered] = useState<number | null>(null);
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState<boolean>(false);
    const navigate = useNavigate()

    const y = useTransform(scrollY, [0, 100],[0, 10])
    const width = useTransform(scrollY, [0, 100], ["56%", "40%"])

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 20) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    });

    const navItems = [
        { title: "About", href: "about_me" },
        {
            title: "Projects",
            href: "/projects",
        },
        {
            title: "Contact",
            href: "/contact",
        },
        {
            title: "Blog",
            href: "/blog",
        },
    ];
    return (
        <>
            <Container>
                <motion.nav
                    // animate={{
                    //     boxShadow: scrolled ? "var(--shadow1)" : "none",
                    //     width: scrolled ? "50%" : "100%",
                    //     y: scrolled ? 10 : 0,
                    // }}
                    style={{
                        boxShadow: scrolled ? "var(--shadow1)" : "none",
                        width,
                        y,
                    }}
                    transition={{
                        duration: 0.3,
                        ease: "linear",
                    }}
                    className={cn(
                        "fixed inset-x-0 top-0 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full bg-white px-3 py-2 dark:bg-neutral-900"
                    )}
                >
                    <img src="/luffy.jpg" alt="Luffy" className="h-10 w-10 rounded-full cursor-pointer" onClick={()=> navigate("/my_portfolio")} />
                    <div className="flex items-center">
                        {navItems.map((nav, index) => (
                            <Link
                                key={nav.href}
                                to={nav.href}
                                className="relative px-2 py-1 text-sm"
                                onMouseEnter={() => setHovered(index)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                {hovered === index && (
                                    <motion.span
                                        layoutId="hover-span"
                                        className="absolute inset-0 h-full w-full rounded-md bg-neutral-100 dark:bg-neutral-800"
                                    />
                                )}
                                <span className="relative z-10">{nav.title}</span>
                            </Link>
                        ))}
                    </div>
                </motion.nav>


            </Container>
            {<Outlet/>}
            <Footer/>
        </>
    );
};

export default Navbar;
