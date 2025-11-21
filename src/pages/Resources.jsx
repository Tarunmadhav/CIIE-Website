import { motion } from "framer-motion";
import { FileText, Video, Download } from "lucide-react";

export default function Resources() {
    return (
        <div className="pt-32 px-6 max-w-7xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-bold mb-12 text-white"
            >
                Resources
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
                <div className="lg:col-span-2 space-y-8">
                    <h2 className="text-2xl font-semibold text-white/80">Latest Articles</h2>
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-6 group cursor-pointer">
                            <div className="w-48 h-32 bg-white/5 rounded-xl shrink-0 overflow-hidden border border-white/10">
                                <div className="w-full h-full bg-white/5 group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div>
                                <div className="text-brand-blue text-sm mb-2">Startup Guide</div>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-blue transition-colors">
                                    How to Pitch to Investors: A Comprehensive Guide
                                </h3>
                                <p className="text-white/60 text-sm line-clamp-2">
                                    Learn the essential elements of a winning pitch deck and how to communicate your vision effectively.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="space-y-8">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Downloads</h3>
                        <ul className="space-y-4">
                            {["Incubation Policy", "Grant Application Template", "Mentorship Guidelines"].map((item, i) => (
                                <li key={i} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3 text-white/70 group-hover:text-white transition-colors">
                                        <FileText className="w-4 h-4" />
                                        <span className="text-sm">{item}</span>
                                    </div>
                                    <Download className="w-4 h-4 text-white/30 group-hover:text-brand-blue transition-colors" />
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Facilities</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square bg-white/10 rounded-lg flex items-center justify-center text-white/20 text-xs">
                                    [Photo]
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
