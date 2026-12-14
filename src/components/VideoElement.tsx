import { useEffect, useRef, useState, type CSSProperties } from "react";
import "@videojs/react/video/neutral-skin.css";
import { NeutralVideoSkin, Video, usePlayer } from "@videojs/react/video";
import { useDocumentVisibility } from "@mantine/hooks";
import { Button } from "@mantine/core";
import {
    ArrowLeftIcon,
    ArrowPathIcon,
    ArrowRightIcon,
} from "@heroicons/react/24/outline";
import { cn } from "../utils";
import { AnimatePresence, motion } from "motion/react";

export function VideoElement({
    src,
    captions,
    isAnnoying = false,
    onComplete,
    onPrev,
}: {
    src?: string;
    captions?: string;
    isAnnoying?: boolean;
    onComplete: () => void;
    onPrev?: (legitimate: boolean) => void;
}) {
    const store = usePlayer();
    const isFullscreen = usePlayer((s) => s.isFullscreen);
    const [canContinue, setCanContinue] = useState<boolean>();
    const [leniency, setLeniency] = useState(false);

    const [didRateChange, setDidRateChange] = useState(false);
    const [didSeek, setDidSeek] = useState(false);
    const [didVisibilityChange, setDidVisibilityChange] = useState(false);
    const hasVisibilityChangedRef = useRef(false);
    // Setup pause interval if the player should be annoying
    useEffect(() => {
        if (!isAnnoying) return;
        const int = setInterval(() => {
            store.pause();
        }, 2000);
        return () => {
            clearInterval(int);
        };
    });

    const isVisible = useDocumentVisibility();
    // Setup check for if the playback rate has changed
    useEffect(() => {
        if (
            isVisible === "hidden" &&
            !hasVisibilityChangedRef.current &&
            !leniency
        ) {
            hasVisibilityChangedRef.current = true;
            setDidVisibilityChange(true);
        }
    }, [isVisible, hasVisibilityChangedRef, leniency]);

    useEffect(() => {
        if (isFullscreen && !hasVisibilityChangedRef.current) {
            setLeniency(true);
            setTimeout(() => setLeniency(false), 100);
        }
    }, [isFullscreen]);

    return (
        <div className="size-full flex flex-col gap-3">
            <div className="flex h-[calc(100%-60px)] grow-0 relative">
                <NeutralVideoSkin
                    style={
                        {
                            "--media-controls-before-start": "visible",
                        } as CSSProperties
                    }
                >
                    <Video
                        src={src}

                        playsInline
                        onRateChange={(e) => {
                            const rate = e.currentTarget.playbackRate;
                            if (rate > 1.0) {
                                setDidRateChange(true);
                            }
                        }}
                        onSeeking={(e) => {
                            const time = e.currentTarget.currentTime;
                            if (time !== 0) {
                                setDidSeek(true);
                            }
                        }}
                        onEnded={() => {
                            if (
                                didRateChange ||
                                didSeek ||
                                didVisibilityChange
                            ) {
                                setCanContinue(false);
                            } else {
                                setCanContinue(true);
                            }
                        }}
                    >
                        {captions && (
                            <track
                                kind="captions"
                                src={captions}
                                srcLang="en"
                                label="English"
                                default
                            />
                        )}
                    </Video>
                </NeutralVideoSkin>
                <AnimatePresence>
                    {canContinue === false && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className={cn(
                                "absolute size-full inset-0",
                                "flex items-center justify-center",
                                "bg-radial from-gray-100/80 to-gray-100/20 text-base text-center",
                                "backdrop-blur-sm rounded-xl",
                            )}
                        >
                            <div
                                className={cn(
                                    "w-100 flex flex-col gap-4",
                                    "bg-black/50 rounded-lg p-4",
                                    "text-white",
                                )}
                            >
                                Our system has indicated that you did not
                                <br />
                                {didRateChange
                                    ? " watch this segment at the proper speed."
                                    : didSeek
                                      ? " watch the complete duration of this segment."
                                      : " focus on this segment for its complete duration."}
                                <Button
                                    className="self-center"
                                    w={"fit-content"}
                                    onClick={() => {
                                        // Reset all
                                        store.setPlaybackRate(1.0);
                                        store.seek(0);
                                        setDidRateChange(false);
                                        setDidVisibilityChange(false);
                                        setDidSeek(false);
                                        setCanContinue(undefined);
                                        store.play();
                                    }}
                                >
                                    <ArrowPathIcon className="mr-2 size-6" />
                                    Try Again
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="flex gap-3 w-full">
                {onPrev && (
                    <Button
                        variant="light"
                        color="red"
                        size="lg"
                        onClick={() => onPrev(true)}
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
                    disabled={!canContinue}
                    size="lg"
                    onClick={onComplete}
                    className="flex-1"
                >
                    Continue{" "}
                    <ArrowRightIcon className="ml-2 size-6" strokeWidth={2} />
                </Button>
            </div>
        </div>
    );
}
