import {
    CheckCircleIcon,
    ChevronDownIcon,
    CalendarDaysIcon,
    ClockIcon,
    ArrowRightIcon,
    CheckIcon,
} from "@heroicons/react/24/outline";
import {
    Paper,
    RingProgress,
    AspectRatio,
    Spoiler,
    Button,
    Image,
} from "@mantine/core";
import ToroidClassic from "/Toroid@10x.png";
import { cn } from "../utils";
import { motion } from "motion/react";

export function CourseInfo({
    progress,
    onStart,
}: {
    progress: number;
    onStart: () => void;
}) {
    const inProgress = progress < 100;
    return (
        <motion.div
            className="flex gap-8 flex-col xl:flex-row -z-10"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Paper
                withBorder
                radius="md"
                shadow="sm"
                className={cn(
                    "py-2 px-8 size-fit flex!",
                    "flex-row gap-3 items-center",
                    "bg-gray-300/80! mt-8",
                )}
                component={motion.div}
                exit={{ translateX: "-100%" }}
                transition={{ duration: 0.3, ease: "easeIn" }}
            >
                <RingProgress
                    size={80}
                    thickness={8}
                    sections={[{ value: progress + 1, color: "blue" }]}
                    label={
                        <div
                            className={cn(
                                "text-xl text-center",
                                inProgress ? "text-gray-700" : "text-green-600",
                            )}
                        >
                            {inProgress ? (
                                progress
                            ) : (
                                <CheckCircleIcon className="p-1" />
                            )}
                        </div>
                    }
                />
                <div
                    className={cn(
                        "font-semibold text-lg/5.5 pr-2",
                        "text-gray-700",
                    )}
                >
                    Mandatory
                    <br />
                    Training
                </div>
            </Paper>
            <Paper
                withBorder
                radius="md"
                shadow="sm"
                className={cn(
                    "p-6 w-full flex!",
                    "flex-row gap-4 items-center",
                )}
                component={motion.div}
                exit={{ translateX: "-50%" }}
                transition={{ duration: 0.3, ease: "easeIn", delay: 0.075 }}
            >
                <AspectRatio
                    ratio={1}
                    w={120}
                    className="bg-gray-200 rounded-lg p-2"
                >
                    <Image
                        src={ToroidClassic}
                        alt="Toroid logo"
                        fit="contain"
                    />
                </AspectRatio>
                <div className="flex flex-col gap-1 flex-1">
                    <div className="text-xl font-semibold">
                        Employee Onboarding:
                        <br />
                        Artíst Position
                    </div>
                    <span className="font-extralight">
                        Full Course (Updated)
                    </span>
                    <Spoiler
                        maxHeight={45}
                        showLabel={
                            <div className="flex gap-0.5">
                                Read More{" "}
                                <ChevronDownIcon className="size-3 mt-0.75" />
                            </div>
                        }
                        hideLabel={
                            <div className="flex gap-0.5">
                                Read Less{" "}
                                <ChevronDownIcon className="size-3 mt-0.75 rotate-180" />
                            </div>
                        }
                        className="text-xs font-light"
                        classNames={{
                            control: "text-xs! cursor-pointer!",
                        }}
                    >
                        The goal of this course is to familiarize new Toroid
                        employees with the expectations and requirements of the
                        Artíst role. This course will review the company
                        principles and policies that will be crucial to the
                        everyday work at Toroid.
                    </Spoiler>
                </div>
                <div className="flex-1 flex justify-center text-gray-700">
                    <div className="flex flex-col gap-2 text-sm w-fit">
                        <div className="flex items-center gap-1">
                            <CalendarDaysIcon className="size-6 mr-2" />
                            Due:
                            <span className="font-bold">Today</span>
                        </div>
                        <div
                            className={cn(
                                "flex items-center gap-1",
                                "whitespace-nowrap mb-5",
                            )}
                        >
                            <ClockIcon className="size-6 mr-2" />18 minutes
                        </div>
                        <Button
                            variant="light"
                            color="indigo"
                            radius="sm"
                            className="cursor-pointer!"
                            onClick={() => onStart()}
                        >
                            {progress === 0
                                ? "Start "
                                : progress === 100
                                  ? "Complete"
                                  : "Continue "}
                            {progress !== 100 ? (
                                <ArrowRightIcon
                                    className="size-4 ml-1"
                                    strokeWidth={2.5}
                                />
                            ) : (
                                <CheckIcon
                                    className="size-4 ml-1"
                                    strokeWidth={2.5}
                                />
                            )}
                        </Button>
                    </div>
                </div>
            </Paper>
        </motion.div>
    );
}
