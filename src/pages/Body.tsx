import { cn } from "../utils";
import { useToroid } from "../store";
import { useState } from "react";
import { CourseInfo } from "../components/CourseInfo";
import { AnimatePresence } from "motion/react";
import { SEGMENTS } from "../components/AllSegments";
import { ContentSegment } from "../components/Segment";
// import { VideoElement } from "../components/VideoElement";
// import wwdc from "/wwdc.mp4";

export function Body() {
    const progress = useToroid((s) => s.progress);
    const setProgress = useToroid((s) => s.setProgress);
    const [start, setStart] = useState(false);
    const [forward, setForward] = useState(true);
    return (
        <div className="size-full overflow-hidden min-h-0">
            <div
                className={cn(
                    "w-full h-20 shrink-0",
                    "bg-linear-to-r/longer",
                    "from-yellow-200 to-purple-200",
                    "shadow-md pb-1",
                )}
            >
                <div
                    className={cn(
                        "size-full bg-gray-700 justify-center",
                        "flex items-center px-5 gap-8 text-white",
                    )}
                >
                    <div
                        className={cn(
                            "text-3xl font-semibold",
                            "whitespace-nowrap",
                        )}
                    >
                        My Assignments
                    </div>
                    <div className="overflow-auto max-h-full ">
                        Listed below are the onboarding courses assigned to you
                        for your position.
                        <br />
                        Additionally, you can track your progress towards
                        completing each assignment.
                    </div>
                </div>
            </div>
            <div className="h-[calc(100%-var(--spacing)*20)] box-border p-8">
                <AnimatePresence mode="wait" custom={forward} initial={true}>
                    {!start && (
                        <CourseInfo
                            progress={progress}
                            onStart={() => setStart(true)}
                        />
                    )}
                    {SEGMENTS.map((seg, i) =>
                        start && progress === seg.progress ? (
                            <ContentSegment
                                key={i}
                                segment={seg}
                                isForward={forward}
                                onNext={() => {
                                    setForward(true);
                                    setProgress(seg.endProgress);
                                }}
                                onPrev={
                                    i === 0
                                        ? undefined
                                        : () => {
                                            setForward(false);
                                              setProgress(
                                                  SEGMENTS[i - 1].progress,
                                              );
                                          }
                                }
                            />
                        ) : null,
                    )}
                    {start && progress === 100 &&  (
                        <CourseInfo
                            progress={progress}
                            onStart={() => setStart(true)}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
