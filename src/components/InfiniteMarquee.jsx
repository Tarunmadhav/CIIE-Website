import { motion } from "framer-motion";

const startups = [
    "Startup One", "TechFlow", "NovaLabs", "OrbitAI", "HyperScale",
    "QuantumLeap", "FutureVision", "EcoSphere", "DataMind", "CyberShield"
];

export default function InfiniteMarquee() {
    return (
        <section className="py-24 overflow-hidden relative z-10">
            <div className="mb-12 text-center">
                <h3 className="text-xl text-white/60 uppercase tracking-widest">Graduated Startups</h3>
            </div>

            <div className="relative flex w-full overflow-hidden bg-white/5 border-y border-white/10 py-8 backdrop-blur-sm">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />

                <motion.div
                    className="flex gap-16 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop"
                    }}
                >
                    {[...startups, ...startups].map((startup, index) => (
                        <div key={index} className="flex items-center gap-2 group cursor-pointer">
                            <div className="w-3 h-3 rounded-full bg-brand-blue/50 group-hover:bg-brand-blue group-hover:shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all" />
                            <span className="text-2xl font-bold text-white/40 group-hover:text-white transition-colors">
                                {startup}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
