import { motion, useScroll, useTransform } from "framer-motion";
import { Linkedin, Twitter, Instagram, Facebook } from "lucide-react";

export default function SocialSidebar() {
    const { scrollY } = useScroll();

    const socials = [
        { icon: Linkedin, href: "#", range: [0, 200] },
        { icon: Twitter, href: "#", range: [100, 300] },
        { icon: Instagram, href: "#", range: [200, 400] },
        { icon: Facebook, href: "#", range: [300, 500] },
    ];

    return (
        <div className="fixed left-8 top-[60%] -translate-y-1/2 z-40 hidden lg:flex flex-col gap-8 items-center">
            {socials.map((item, index) => (
                <SocialIcon
                    key={index}
                    item={item}
                    scrollY={scrollY}
                />
            ))}
            <motion.div
                style={{ opacity: useTransform(scrollY, [400, 600], [1, 0]) }}
                className="w-[1px] h-24 bg-gradient-to-b from-white/20 to-transparent mx-auto"
            />
        </div>
    );
}

function SocialIcon({ item, scrollY }) {
    const opacity = useTransform(scrollY, item.range, [1, 0]);
    const y = useTransform(scrollY, item.range, [0, -20]);
    const pointerEvents = useTransform(scrollY, (val) => val > item.range[1] ? "none" : "auto");

    return (
        <motion.a
            href={item.href}
            style={{ opacity, y, pointerEvents }}
            whileHover={{ x: 5, scale: 1.2 }}
            className="text-white/50 hover:text-brand-blue transition-colors p-1"
        >
            <item.icon className="w-7 h-7" />
        </motion.a>
    );
}
