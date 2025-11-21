import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
    return (
        <div className="pt-32 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-8 text-white"
                    >
                        Get in Touch
                    </motion.h1>
                    <p className="text-xl text-white/60 mb-12">
                        Have a groundbreaking idea? We'd love to hear from you.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-blue border border-white/10">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-1">Visit Us</h3>
                                <p className="text-white/60">
                                    KL University, Green Fields,<br />
                                    Vaddeswaram, Andhra Pradesh 522502
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-blue border border-white/10">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-1">Email Us</h3>
                                <p className="text-white/60">contact@klciie.in</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-blue border border-white/10">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-1">Call Us</h3>
                                <p className="text-white/60">+91 123 456 7890</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-white/60">First Name</label>
                                <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-white/60">Last Name</label>
                                <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-white/60">Email</label>
                            <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm text-white/60">Message</label>
                            <textarea rows={4} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue transition-colors"></textarea>
                        </div>
                        <button className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-brand-blue hover:text-white transition-all flex items-center justify-center gap-2">
                            Send Message <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
