import { motion } from "framer-motion";

export default function About() {
    return (
        <div className="pt-32 px-6 max-w-7xl mx-auto">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-7xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50"
            >
                About Us
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                <div className="space-y-6 text-lg text-white/70">
                    <p>
                        [Company Overview Placeholder] KL-CIIE is a premier incubation center dedicated to fostering innovation and entrepreneurship. We believe in the power of ideas to change the world.
                    </p>
                    <p>
                        [Mission Statement Placeholder] Our mission is to provide a gravity-defying launchpad for startups, offering mentorship, funding, and world-class infrastructure.
                    </p>
                </div>
                <div className="h-[400px] bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white/20">[Image Placeholder: Campus/Team]</span>
                </div>
            </div>

            <section className="mb-24">
                <h2 className="text-3xl font-bold mb-8 text-white">Our Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors">
                            <div className="aspect-square bg-white/10 rounded-xl mb-4 flex items-center justify-center">
                                <span className="text-white/20">[Photo]</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white">Team Member Name</h3>
                            <p className="text-brand-blue">Position Title</p>
                            <p className="mt-2 text-sm text-white/60">Short bio description goes here.</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-24">
                <h2 className="text-3xl font-bold mb-8 text-white">Mentors</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="text-center">
                            <div className="w-24 h-24 mx-auto bg-white/10 rounded-full mb-4 flex items-center justify-center border border-white/10">
                                <span className="text-xs text-white/20">[Photo]</span>
                            </div>
                            <h4 className="font-medium text-white">Mentor Name</h4>
                            <p className="text-xs text-white/50">Expertise Area</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
