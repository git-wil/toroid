import { Button, Paper } from "@mantine/core";
import { type Segment } from "./AllSegments";
import { motion } from "motion/react";
import { VideoElement } from "./VideoElement";
import { FlipCard } from "./FlipCard";
import { useCallback, useState } from "react";
import { QuestionCard } from "./QuestionCard";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const variants = {
    init: (forward: boolean) => ({
        translateX: forward ? "30vw" : "-30vw",
        opacity: 0,
    }),
    target: {
        translateX: "0%",
        opacity: 100,
    },
    exit: (forward: boolean) => ({
        translateX: forward ? "-30vw" : "30vw",
        opacity: 0,
    }),
};

export function ContentSegment({
    segment,
    isForward,
    onNext,
    onPrev,
}: {
    segment: Segment;
    isForward: boolean;
    onNext: () => void;
    onPrev?: () => void;
}) {
    return (
        <Paper
            className="p-8 text-xl h-full flex gap-4"
            withBorder
            shadow="md"
            component={motion.div}
            variants={variants}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            custom={isForward}
            initial="init"
            animate="target"
            exit="exit"
        >
            <ContentSegmentInner
                segment={segment}
                onNext={onNext}
                onPrev={onPrev}
            />
        </Paper>
    );
}

export function ContentSegmentInner({
    segment,
    onNext,
    onPrev,
}: {
    segment: Segment;
    onNext: () => void;
    onPrev?: () => void;
}) {
    const [completed, setCompleted] = useState<number[]>([]);
    const checkComplete = useCallback(
        (index?: number) => {
            if (segment.type === "card" && index !== undefined) {
                if (!completed.includes(index)) {
                    setCompleted((c) => [...c, index]);
                }
                return;
            } else if (segment.type === "card") {
                // Submit button clicked
                if (completed.length !== segment.cards.length) {
                    // Not yet complete
                    return;
                }
            }
            setCompleted([]);
            onNext();
        },
        [segment, onNext, completed],
    );

    if (segment.type === "video") {
        return (
            <VideoElement
                src={segment.url}
                captions={segment.captions}
                isAnnoying={segment.isAnnoying}
                onComplete={checkComplete}
                onPrev={(legitimate) => {
                    if (legitimate) {
                        onPrev?.();
                    } else {
                        onNext();
                        onPrev?.();
                    }
                }}
            />
        );
    } else if (segment.type === "card") {
        return (
            <div className="flex flex-col gap-3 size-full">
                <div className="flex flex-row size-full gap-3">
                    {segment.cards.map((card, i) => (
                        <FlipCard
                            key={i}
                            card={card}
                            onFlip={() => checkComplete(i)}
                        />
                    ))}
                </div>
                <div className="flex gap-3 w-full">
                    {onPrev && (
                        <Button
                            variant="light"
                            color="red"
                            size="lg"
                            onClick={() => onPrev()}
                        >
                            <ArrowLeftIcon
                                className="mr-2 size-6"
                                strokeWidth={2}
                            />
                            Back{" "}
                        </Button>
                    )}
                    <Button
                        variant="light"
                        disabled={completed.length != segment.cards.length}
                        size="lg"
                        onClick={() => checkComplete()}
                        className="flex-1"
                    >
                        Continue{" "}
                        <ArrowRightIcon
                            className="ml-2 size-6"
                            strokeWidth={2}
                        />
                    </Button>
                </div>
            </div>
        );
    } else {
        return (
            <QuestionCard
                question={segment.question}
                onCorrect={checkComplete}
                onPrev={onPrev}
            />
        );
    }
}
