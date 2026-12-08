import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { MantineProvider } from "@mantine/core";
import { VideoPlayer } from "@videojs/react/video";
import { HashRouter, Route, Routes } from "react-router";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <MantineProvider theme={{cursorType: "pointer"}}>
            <VideoPlayer>
                <HashRouter>
                    <Routes>
                        <Route path="/*" element={<App />} />
                    </Routes>
                </HashRouter>
            </VideoPlayer>
        </MantineProvider>
    </StrictMode>,
);
