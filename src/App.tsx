import "@mantine/core/styles.css";
import { Body } from "./pages/Body";
import { Layout } from "./Layout";
import { Route, Routes, useLocation } from "react-router";
import { Help } from "./pages/Help";
import { AnimatePresence } from "motion/react";
import { Artist } from "./pages/Artist";

function App() {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route element={<Layout />}>
                    <Route index element={<Body />} />
                    <Route path="help" element={<Help />} />
                    <Route path="artist" element={<Artist />} />
                </Route>
            </Routes>
        </AnimatePresence>
    );
}

export default App;
