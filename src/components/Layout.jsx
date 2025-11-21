import { ReactLenis } from "lenis/react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SocialSidebar from "./SocialSidebar";

export default function Layout() {
    return (
        <ReactLenis root>
            <div className="min-h-screen bg-[#050505] text-white selection:bg-brand-blue/30 selection:text-white flex flex-col">
                <Navbar />
                <SocialSidebar />
                <main className="flex-grow">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </ReactLenis>
    );
}
