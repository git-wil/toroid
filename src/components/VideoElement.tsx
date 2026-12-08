import { useEffect, useRef, type CSSProperties } from "react";
import "@videojs/react/video/neutral-skin.css";
import { NeutralVideoSkin, Video, usePlayer } from "@videojs/react/video";
import { useDocumentVisibility } from "@mantine/hooks";
import { Button } from "@mantine/core";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

export function VideoElement({
    src,
    isAnnoying = false,
    onComplete,
    onResetProgress,
}: {
    src?: string;
    isAnnoying?: boolean;
    onComplete: () => void;
    onResetProgress?: (immediate: boolean) => void;
}) {
    const store = usePlayer();
    const hasChangedPlaybackRate = useRef(false);
    const hasChangedVisibility = useRef(false);
    const playbackRate = usePlayer((s) => s.playbackRate);
    const ended = usePlayer((s) => s.ended);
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
    // Setup check for if the playback rate has changed
    useEffect(() => {
        if (playbackRate !== 1 && !hasChangedPlaybackRate.current) {
            hasChangedPlaybackRate.current = true;
            onResetProgress?.(false);
            console.log("Playback rate not 1");
        }
    }, [playbackRate, hasChangedPlaybackRate, onResetProgress]);

    const isVisible = useDocumentVisibility();
    // Setup check for if the playback rate has changed
    useEffect(() => {
        if (isVisible === "hidden" && !hasChangedVisibility.current) {
            hasChangedVisibility.current = true;
            onResetProgress?.(true);
            console.log("Document hidden");
        }
    }, [isVisible, hasChangedVisibility, onResetProgress]);

    return (
        <div className="size-full flex flex-col gap-3">
            <div className="flex h-[calc(100%-60px)] grow-0">
                <NeutralVideoSkin
                    //  className="max-h-full"
                    style={
                        {
                            // height: "100%",
                            // aspectRatio: "16 / 9",
                            "--media-controls-before-start": "visible",
                        } as CSSProperties
                    }
                >
                    <Video
                        src={
                            src ??
                            "https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
                        }
                        playsInline
                    />
                </NeutralVideoSkin>
            </div>
            <div className="flex gap-3 w-full">
                {onResetProgress && <Button
                    variant="light"
                    color="red"
                    size="lg"
                    onClick={() => onResetProgress(true)}
                >
                    <ArrowLeftIcon className="mr-2 size-6" strokeWidth={2} />
                    Back{" "}
                </Button>}
                <Button
                    variant="light"
                    disabled={!ended}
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
