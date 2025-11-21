
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";
import Magnetic from "./Magnetic";

const navLinks = [
    {
        title: "About Us",
        path: "/about",
        links: [
            { name: "Who We Are", path: "/about" },
            { name: "Our Team", path: "/about" },
            { name: "Mentors", path: "/about" },
        ],
    },
    {
        title: "What We Do",
        path: "/what-we-do",
        links: [
            { name: "Initiatives", path: "/what-we-do" },
            { name: "TIDE Program", path: "/what-we-do" },
            { name: "Events", path: "/what-we-do" },
        ],
    },
    {
        title: "Get Involved",
        path: "/get-involved",
        links: [
            { name: "Apply", path: "/get-involved" },
            { name: "Join Community", path: "/get-involved" },
        ],
    },
    {
        title: "Startups",
        path: "/startups",
        links: [
            { name: "Portfolio", path: "/startups" },
            { name: "Success Stories", path: "/startups" },
        ],
    },
    {
        title: "Resources",
        path: "/resources",
        links: [
            { name: "Blog", path: "/resources" },
            { name: "Facilities", path: "/resources" },
        ],
    },
    {
        title: "Contact",
        path: "/contact",
        links: [
            { name: "Contact Form", path: "/contact" },
            { name: "Location", path: "/contact" },
        ],
    },
];

export default function Navbar() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-4 pointer-events-none">
            <div className="max-w-7xl mx-auto flex items-center justify-between p-4 rounded-2xl glass-panel pointer-events-auto">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
                    KL-<span className="text-brand-blue">CIIE</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-8" onMouseLeave={() => setHoveredIndex(null)}>
                    {navLinks.map((item, index) => (
                        <div
                            key={index}
                            className="relative group"
                            onMouseEnter={() => setHoveredIndex(index)}
                        >
                            <Magnetic>
                                <Link to={item.path} className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white transition-colors">
                                    {item.title}
                                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${hoveredIndex === index ? "rotate-180" : ""} `} />
                                </Link>
                            </Magnetic>

                            <AnimatePresence>
                                {hoveredIndex === index && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 pt-6 w-64"
                                    >
                                        <div className="bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-2xl shadow-brand-blue/10 overflow-hidden">
                                            <div className="flex flex-col gap-2">
                                                {item.links.map((link, i) => (
                                                    <Link
                                                        key={i}
                                                        to={link.path}
                                                        className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                                    >
                                                        {link.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="lg:hidden flex items-center gap-4">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden absolute top-24 left-6 right-6 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 overflow-y-auto max-h-[80vh] pointer-events-auto"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((item, index) => (
                                <div key={index}>
                                    <Link
                                        to={item.path}
                                        className="text-lg font-semibold text-white mb-3 block"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {item.title}
                                    </Link>
                                    <div className="flex flex-col gap-2 pl-4 border-l border-white/10">
                                        {item.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                to={link.path}
                                                className="text-sm text-white/70 hover:text-brand-blue transition-colors"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                {link.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
