import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";

export default function AppRoutes() {
    return (
        <Router>
            <nav style={{ padding: 10, display: "flex", gap: 10, background: "#eee" }}>
                <Link to="/">Покемоны</Link>
                <Link to="/countries">Страны</Link>
                <Link to="/planets">Планеты</Link>
                <Link to="/jokes">Шутки</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Page1 />} />
                <Route path="/countries" element={<Page2 />} />
                <Route path="/planets" element={<Page3 />} />
                <Route path="/jokes" element={<Page4 />} />
            </Routes>
        </Router>
    );
}
