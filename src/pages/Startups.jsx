import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const startups = [
    { name: "Startup One", category: "FinTech", desc: "Revolutionizing digital payments." },
    { name: "TechFlow", category: "SaaS", desc: "Automated workflow management." },
    { name: "NovaLabs", category: "BioTech", desc: "Next-gen medical diagnostics." },
    { name: "OrbitAI", category: "AI/ML", desc: "Predictive analytics for retail." },
    { name: "HyperScale", category: "Cloud", desc: "Serverless infrastructure scaling." },
    { name: "QuantumLeap", category: "DeepTech", desc: "Quantum computing algorithms." },
];

export default function Startups() {
    return (
        <div className="pt-32 px-6 max-w-7xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-bold mb-12 text-white"
            >
                Our Startups
            </motion.h1>

            <div className="mb-24">
                <h2 className="text-2xl font-semibold text-white/80 mb-8">Current Portfolio</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {startups.map((startup, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 bg-brand-blue/20 rounded-lg flex items-center justify-center text-brand-blue font-bold">
                                    {startup.name[0]}
                                </div>
                                <div className="px-3 py-1 rounded-full bg-white/5 text-xs text-white/50 border border-white/10">
                                    {startup.category}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-blue transition-colors">
                                {startup.name}
                            </h3>
                            <p className="text-white/60 mb-6">
                                {startup.desc}
                            </p>
                            <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-brand-blue transition-colors">
                                View Profile <ArrowUpRight className="w-4 h-4" />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>

            <section className="mb-24">
                <h2 className="text-2xl font-semibold text-white/80 mb-8">Success Stories</h2>
                <div className="bg-gradient-to-r from-brand-blue/20 to-brand-purple/20 rounded-3xl p-12 border border-white/10 relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl">
                        <h3 className="text-3xl font-bold text-white mb-4">From Campus to Unicorn</h3>
                        <p className="text-lg text-white/80 mb-8">
                            "KL-CIIE provided the critical support we needed in our early days. Their mentorship program was a game-changer."
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-full"></div>
                            <div>
                                <div className="font-bold text-white">Jane Doe</div>
                                <div className="text-white/60">CEO, UnicornTech</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
