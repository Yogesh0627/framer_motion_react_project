import { Route, Routes, useLocation } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import { AnimatePresence } from "framer-motion";
import MyPortfolio from "../pages/MyPortfolio";
import Navbar from "../components/Navbar";
import PortfolioAbout from "../pages/PortfolioAbout";
import ProjectPage from "../pages/ProjectPage";
import ContactPage from "../pages/ContactPage";

const AllRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location}>
                <Route path="/home" element={<Home key="home" />} />
                <Route path="/about" element={<About key="about" />} />

                {/* Layout route with Navbar - Fixed */}
                <Route path="/" element={<Navbar key="navbar-layout" />}>
                    <Route
                        path="my_portfolio"
                        element={<MyPortfolio key="my_portfolio" />}
                    />
                    <Route
                        path="about_me"
                        element={<PortfolioAbout key="about_me" />}
                    />
                    <Route
                        path="projects"
                        element={<ProjectPage key="projects" />}
                    />
                    <Route
                        path="contact"
                        element={<ContactPage key="contact" />}
                    />
                </Route>
            </Routes>
        </AnimatePresence>
    );
};

export default AllRoutes;