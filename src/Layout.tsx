import { AppShell } from "@mantine/core";
import { Navbar } from "./components/Navbar";
import { Outlet } from "react-router";
import { motion } from "motion/react";

export function Layout() {
    return (
        <AppShell
            navbar={{
                width: 270,
                breakpoint: "sm",
            }}
            classNames={{
                section: "bg-black",
            }}
            withBorder={false}
        >
            <AppShell.Navbar>
                <Navbar />
            </AppShell.Navbar>

            <AppShell.Main className="bg-gray-100">
                <motion.div
                    className="w-full h-screen"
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
        </AppShell>
    );
}
