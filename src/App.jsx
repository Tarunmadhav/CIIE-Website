import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import WhatWeDo from "./pages/WhatWeDo";
import Startups from "./pages/Startups";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import GetInvolved from "./pages/GetInvolved";

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="what-we-do" element={<WhatWeDo />} />
                    <Route path="startups" element={<Startups />} />
                    <Route path="resources" element={<Resources />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="get-involved" element={<GetInvolved />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
