import { cn } from "../utils";
// import { VideoElement } from "../components/VideoElement";
// import wwdc from "/wwdc.mp4";

export function Body() {
    return (
        <div className="size-full">
            <div
                className={cn(
                    "w-full h-20",
                    "bg-linear-to-r/longer",
                    "from-yellow-200 to-purple-200",
                    "shadow-md pb-1",
                )}
            >
                <div
                    className={cn(
                        "size-full bg-gray-700",
                        "flex items-center px-5 xl:px-30 gap-8",
                    )}
                >
                    <div
                        className={cn(
                            "text-3xl font-semibold text-white",
                            "whitespace-nowrap",
                        )}
                    >
                        My Assignments
                    </div>
                    <div className="text-white wrap-anywhere w-full">
                        Listed below are the onboarding courses assigned to for
                        your position. Additionally, you can track your progress
                        towards completing each assignment.
                    </div>
                </div>
            </div>
            {/* <VideoElement src={wwdc} /> */}
        </div>
    );
}
