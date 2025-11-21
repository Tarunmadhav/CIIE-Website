import { motion } from "framer-motion";
import { Rocket, Globe, Users, Calendar } from "lucide-react";

export default function WhatWeDo() {
    return (
        <div className="pt-32 px-6 max-w-7xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-purple"
            >
                What We Do
            </motion.h1>

            <div className="grid grid-cols-1 gap-12 mb-24">
                {[
                    { title: "Initiatives", icon: Rocket, desc: "Detailed description of key initiatives..." },
                    { title: "TIDE Program", icon: Globe, desc: "Information about the TIDE program..." },
                    { title: "Social Innovations", icon: Users, desc: "How we support social impact startups..." },
                ].map((item, i) => (
                    <div key={i} className="flex flex-col md:flex-row gap-8 items-start p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                        <div className="p-4 bg-brand-blue/10 rounded-2xl text-brand-blue shrink-0">
                            <item.icon className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-4">{item.title}</h2>
                            <p className="text-white/70 mb-6 leading-relaxed">
                                [Placeholder Content] {item.desc} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <ul className="space-y-2 text-white/60">
                                <li>• Key Feature One</li>
                                <li>• Key Feature Two</li>
                                <li>• Key Feature Three</li>
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

            <section className="mb-24">
                <h2 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
                    <Calendar className="w-8 h-8 text-brand-purple" />
                    Activities & Events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-brand-purple/50 transition-colors">
                            <div className="text-sm text-brand-purple mb-2">Upcoming • Oct 24, 2025</div>
                            <h3 className="text-xl font-bold text-white mb-2">Event Title Placeholder</h3>
                            <p className="text-white/60 text-sm mb-4">Brief description of the event activities and goals.</p>
                            <button className="text-white text-sm font-medium hover:text-brand-purple transition-colors">Register Now →</button>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
