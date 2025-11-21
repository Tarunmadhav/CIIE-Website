import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Rocket, Users, Lightbulb, Globe, ArrowUpRight } from "lucide-react";
import { cn } from "../lib/utils";

const items = [
    {
        title: "Initiatives",
        description: "Driving innovation through structured incubation programs.",
        icon: Rocket,
        className: "md:col-span-2",
    },
    {
        title: "TIDE Program",
        description: "Technology Incubation and Development of Entrepreneurs.",
        icon: Globe,
        className: "md:col-span-1",
    },
    {
        title: "Social Innovations",
        description: "Impact-driven startups solving real-world problems.",
        icon: Users,
        className: "md:col-span-1",
    },
    {
        title: "Activities & Events",
        description: "Hackathons, workshops, and networking sessions.",
        icon: Lightbulb,
        className: "md:col-span-2",
    },
];

function TiltCard({ item }) {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ clientX, clientY }) {
        if (!ref.current) return;

        const { left, top, width, height } = ref.current.getBoundingClientRect();

        const xPct = mouseX.get() / width - 0.5;
        const yPct = mouseY.get() / height - 0.5;

        x.set(clientX - left);
        y.set(clientY - top);
    }

    function onMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            whileHover={{ scale: 1.02 }}
            className={cn(
                "relative group rounded-3xl border border-white/10 bg-white/5 p-8 overflow-hidden hover:border-brand-blue/50 transition-colors duration-500",
                item.className
            )}
        >
            <motion.div
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(59, 130, 246, 0.15),
              transparent 80%
            )
          `,
                }}
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
            />

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="mb-4 p-3 bg-white/10 w-fit rounded-xl text-brand-blue">
                    <item.icon className="w-6 h-6" />
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                        {item.title}
                        <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="text-white/60">{item.description}</p>
                </div>
            </div>
        </motion.div>
    );
}

export default function BentoGrid() {
    return (
        <section id="bento-grid" className="py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">What We Do</h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        We provide the ecosystem, mentorship, and funding to turn your ideas into scalable businesses.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {items.map((item, index) => (
                        <TiltCard key={index} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
