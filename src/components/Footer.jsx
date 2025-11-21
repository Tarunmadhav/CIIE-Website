import { motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative z-10 bg-[#0a0a0a] pt-24 pb-12 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <h2 className="text-4xl font-bold text-white mb-6">KL-CIIE</h2>
                        <p className="text-white/60 max-w-md mb-8">
                            Empowering the next generation of innovators. Join us in shaping the future of technology and entrepreneurship.
                        </p>
                        <Magnetic>
                            <button className="group flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-brand-blue hover:text-white transition-all duration-300">
                                Apply for Incubation
                                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </Magnetic>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            {["About Us", "Initiatives", "Startups", "Resources", "Contact"].map((link, i) => (
                                <li key={i}>
                                    <Magnetic>
                                        <a href="#" className="inline-block text-white/60 hover:text-white transition-colors">
                                            {link}
                                        </a>
                                    </Magnetic>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-white/60">
                                <MapPin className="w-5 h-5 text-brand-blue shrink-0" />
                                <span>KL University, Green Fields, Vaddeswaram, Andhra Pradesh 522502</span>
                            </li>
                            <li className="flex items-center gap-3 text-white/60">
                                <Mail className="w-5 h-5 text-brand-blue shrink-0" />
                                <span>contact@klciie.in</span>
                            </li>
                            <li className="flex items-center gap-3 text-white/60">
                                <Phone className="w-5 h-5 text-brand-blue shrink-0" />
                                <span>+91 123 456 7890</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-sm">
                        © {new Date().getFullYear()} KL-CIIE. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {["Privacy Policy", "Terms of Service"].map((link, i) => (
                            <a key={i} href="#" className="text-white/40 text-sm hover:text-white transition-colors">
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background Gradient */}
            <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-brand-blue/5 to-transparent pointer-events-none" />
        </footer>
    );
}
