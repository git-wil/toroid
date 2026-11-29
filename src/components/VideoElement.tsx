import { useEffect, useRef, type CSSProperties } from "react";
import "@videojs/react/video/neutral-skin.css";
import { NeutralVideoSkin, Video, usePlayer } from "@videojs/react/video";

export function VideoElement({
    src,
    isAnnoying = false,
}: {
    src?: string;
    isAnnoying?: boolean;
}) {
    const store = usePlayer();
    const hasChangedPlaybackRate = useRef(false);
    const playbackRate = usePlayer((s) => s.playbackRate);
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
            console.log("Playback rate not 1");
        }
    }, [playbackRate, hasChangedPlaybackRate]);

    return (
        <NeutralVideoSkin
            style={
                {
                    width: "100%",
                    aspectRatio: "16 / 9",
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
    );
}
