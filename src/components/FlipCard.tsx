import { useState } from "react";
import { motion } from "framer-motion";
import { cn, type SlotsToClasses } from "../utils";
import type { Card } from "./AllSegments";

export function FlipCard({
    card,
    classNames,
    onFlip,
}: {
    card: Card;
    classNames?: SlotsToClasses<"root" | "container" | "front" | "back">;
    onFlip?: () => void;
}) {
    const [flipped, setFlipped] = useState(false);
    return (
        <motion.div
            className={cn("perspective-distant size-full", classNames?.root)}
            onClick={() => {
                setFlipped(!flipped);
                onFlip?.();
            }}
        >
            <motion.div
                className={cn(
                    "size-full relative transform-3d",
                    "cursor-pointer",
                    classNames?.container,
                )}
                animate={{ rotateY: flipped ? 180 : 0 }} // Animates the flip
                transition={{ duration: 1 }} // Controls the flip speed
            >
                {/* Front Side */}
                <motion.div
                    className={cn(
                        "size-full flex absolute backface-hidden",
                        "justify-start flex-col p-4 gap-4",
                        "bg-gray-100 rounded-xl",
                        "border-2 border-gray-200 box-border",
                        "hover:border-gray-300 transition-colors",
                        classNames?.front,
                    )}
                >
                    <div
                        className={cn(
                            "text-2xl font-semibold text-gray-800",
                            "grow-0",
                        )}
                    >
                        {card.frontHeader}
                    </div>

                    <div
                        className={cn(
                            "text-gray-600 whitespace-pre-wrap text-lg",
                            "flex-1 h-full min-h-0 overflow-y-auto",
                            "overscroll-none",
                        )}
                    >
                        {card.front}
                    </div>
                </motion.div>

                {/* Back Side */}
                <motion.div
                    className={cn(
                        "size-full flex absolute backface-hidden",
                        "justify-start flex-col p-4 gap-4",
                        "rotate-y-180",
                        "bg-gray-200 rounded-xl",
                        "border-2 border-gray-300 box-border",
                        "hover:border-gray-400 transition-colors",
                        classNames?.back,
                    )}
                >
                    <div
                        className={cn(
                            "text-2xl font-semibold text-gray-800",
                            "grow-0",
                        )}
                    >
                        {card.backHeader ?? card.frontHeader}
                    </div>

                    <div
                        className={cn(
                            "text-gray-600 whitespace-pre-wrap text-lg",
                            "flex-1 h-full min-h-0 overflow-y-auto",
                            "overscroll-none",
                        )}
                    >
                        {card.back}
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
