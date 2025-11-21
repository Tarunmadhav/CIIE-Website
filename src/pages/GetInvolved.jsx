import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function GetInvolved() {
    return (
        <div className="pt-32 px-6 max-w-7xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-bold mb-12 text-white text-center"
            >
                Join the Revolution
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                {[
                    { title: "Apply for Incubation", desc: "Ready to launch? Submit your startup idea for incubation support.", color: "bg-brand-blue" },
                    { title: "Become a Mentor", desc: "Share your expertise and guide the next generation of entrepreneurs.", color: "bg-brand-purple" },
                    { title: "Join Community", desc: "Connect with like-minded innovators and attend exclusive events.", color: "bg-white" },
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -10 }}
                        className="relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 flex flex-col justify-between h-[400px]"
                    >
                        <div className={`absolute top-0 right-0 w-64 h-64 ${item.color} opacity-5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2`} />

                        <div>
                            <h2 className="text-3xl font-bold text-white mb-4">{item.title}</h2>
                            <p className="text-white/60 text-lg">{item.desc}</p>
                        </div>

                        <button className="flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                            Get Started <ArrowRight className="w-5 h-5" />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
