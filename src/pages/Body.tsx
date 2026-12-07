import { cn } from "../utils";
import { useToroid } from "../store";
import { useState } from "react";
import { CourseInfo } from "../components/CourseInfo";
import { AnimatePresence } from "motion/react";
import { Segment1 } from "../components/segments/Segment1";
// import { VideoElement } from "../components/VideoElement";
// import wwdc from "/wwdc.mp4";

export function Body() {
    const progress = useToroid((s) => s.progress);
    const [start, setStart] = useState(false);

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
                    <div>
                        Listed below are the onboarding courses assigned to you
                        for your position.
                        <br />
                        Additionally, you can track your progress towards
                        completing each assignment.
                    </div>
                </div>
            </div>
            <div className="h-[calc(100%-var(--spacing)*20)] box-border p-8">
                <AnimatePresence>
                    {!start && (
                        <CourseInfo
                            progress={progress}
                            onStart={() => setStart(true)}
                        />
                    )}
                </AnimatePresence>
                <AnimatePresence>
                    {start && progress === 0 && <Segment1 />}
                </AnimatePresence>
            </div>
        </div>
    );
}
