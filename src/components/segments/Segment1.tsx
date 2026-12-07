import { Paper } from "@mantine/core";
import { motion } from "motion/react";
import { VideoElement } from "../VideoElement";
import wwdc from "/wwdc.mp4";

export function Segment1() {
    return (
            <Paper
            className="p-8 text-xl h-full"
            withBorder
            shadow="md"
            component={motion.div}
            initial={{
                translateX: "30vw",
                opacity: 0,
            }}
            animate={{
                translateX: "0%",
                opacity: 100,
                transition: { delay: 0.5, ease: "easeIn" },
            }}
            exit={{
                rotate: "720deg",
                scale: "0%",
                transition: { duration: 0.5, ease: "easeInOut" },
            }}
        >
            <VideoElement src={wwdc} />
        </Paper>
    );
}
