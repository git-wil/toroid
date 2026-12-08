import { useState, type ReactNode } from "react";
import { cn } from "../utils";
import type { Question } from "./AllSegments";
import { Button, Radio } from "@mantine/core";
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    CheckIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";

export type CardDetails = {
    header: ReactNode;
    body: ReactNode;
};

export function QuestionCard({
    question,
    onCorrect,
    onPrev,
}: {
    question: Question;
    onCorrect: () => void;
    onPrev?: () => void;
}) {
    const [value, setValue] = useState<string | null>(null);
    const [hasSubmitted, setHasSubmitted] = useState<number>();
    const isCorrect =
        hasSubmitted !== undefined &&
        question.correctIndices.includes(hasSubmitted);
    return (
        <div className={cn("size-full flex flex-col gap-5 px-30 pt-15")}>
            <div className="text-2xl whitespace-pre-wrap text-gray-800">
                {question.header}
            </div>
            <Radio.Group
                name="answer"
                value={value}
                onChange={(v) => {
                    console.log("Setting v", v);
                    if (!isCorrect) setValue(v);
                }}
            >
                <div className="flex gap-4 flex-col text-gray-600">
                    {question.answers.map((answer, i) => (
                        <Radio
                            value={`val-${i}`}
                            label={answer}
                            key={i}
                            size="lg"
                        />
                    ))}
                </div>
            </Radio.Group>
            <div className="w-full px-20 mt-4 flex justify-between">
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
                    className="ml-auto"
                    variant="light"
                    size="lg"
                    disabled={!value}
                    onClick={() => {
                        if (
                            !isCorrect &&
                            value &&
                            !(
                                hasSubmitted &&
                                question.correctIndices.length === 0
                            )
                        ) {
                            setHasSubmitted(parseInt(value.split("-")[1]));
                        } else {
                            setValue(null);
                            onCorrect();
                        }
                    }}
                >
                    {isCorrect ||
                    (hasSubmitted && question.correctIndices.length === 0) ? (
                        <>
                            Continue{" "}
                            <ArrowRightIcon
                                className="ml-2 size-6"
                                strokeWidth={2}
                            />
                        </>
                    ) : (
                        <>
                            Submit{" "}
                            <CheckIcon
                                className="ml-2 size-6"
                                strokeWidth={2}
                            />
                        </>
                    )}
                </Button>
            </div>
            <div className="m-auto text-gray-600 max-w-3/4">
                {hasSubmitted === undefined ? (
                    <></>
                ) : isCorrect ? (
                    <>
                        <CheckIcon
                            className="size-6 text-green-600 inline mb-0.75"
                            strokeWidth={2}
                        />{" "}
                        {question.footerCorrect}
                    </>
                ) : (
                    <>
                        <XMarkIcon
                            className="size-6 text-red-800 inline mb-0.75"
                            strokeWidth={2}
                        />{" "}
                        {question.footerIncorrect}
                    </>
                )}
            </div>
        </div>
    );
}
