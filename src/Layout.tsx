import { AppShell } from "@mantine/core";
import { Navbar } from "./components/Navbar";
import { Outlet } from "react-router";
import { motion } from "motion/react";
import { Footer } from "./components/Footer";

export function Layout() {
    return (
        <AppShell
            navbar={{
                width: 270,
                breakpoint: "sm",
            }}
            footer={{
                height: 150,
                offset: true
            }}
            classNames={{
                section: "bg-black",
            }}
            withBorder={false}
            layout="alt"
        >
            <AppShell.Navbar>
                <Navbar />
            </AppShell.Navbar>

            <AppShell.Main className="bg-gray-100" style={{height: "calc(100dvh - var(--app-shell-footer-height))"}}>
                <motion.div
                    className="size-full"
                    initial={{
                        opacity: 0,
                        translateX: "-20%",
                    }}
                    animate={{
                        opacity: 100,
                        translateX: "0%",
                    }}
                    exit={{
                        opacity: 0,
                        translateX: "20%",
                    }}
                    transition={{
                        duration: 0.15,
                    }}
                >
                    <Outlet />
                </motion.div>
            </AppShell.Main>
            <AppShell.Footer>
                <Footer />
            </AppShell.Footer>
        </AppShell>
    );
}
