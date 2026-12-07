import { motion } from "motion/react";
import ToroidLogo from "/ToroidLogo3.svg";
import { cn } from "../utils";

export function Toroid({
    variant = "full",
    size = "md",
}: {
    variant?: "full" | "logo";
    size?: "sm" | "md" | "lg";
}) {
    return (
        <div className="flex items-center gap-2">
            <motion.img
                src={ToroidLogo}
                className={cn(
                    "origin-center rotate-0",
                    size === "sm" && "h-8",
                    size === "md" && "h-10",
                    size === "lg" && "h-12",
                )}
                animate={{
                    rotate: [null, "-15deg", "15deg", "0deg"],
                }}
                transition={{ duration: 20, repeat: Infinity }}
            />
            {variant === "full" && (
                <motion.div
                    className={cn(
                        "font-bold font-[Google_Sans]",
                        "origin-bottom-left",
                        size === "sm" && "text-2xl",
                        size === "md" && "text-4xl",
                        size === "lg" && "text-5xl",
                    )}
                    whileHover={{
                        rotate: "-4deg",
                    }}
                >
                    Toroid
                </motion.div>
            )}
        </div>
    );
}
