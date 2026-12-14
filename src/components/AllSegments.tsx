import { cn } from "../utils";
// import Scene1 from "/Scene1.2.mp4";
// import Scene2 from "/Scene2.mp4";
// import Scene3 from "/Scene3.mp4";
// import Scene4 from "/Scene4.2.mp4";
// import Scene5 from "/Scene5.3.mp4";
// import Scene6 from "/Scene6.mp4";
import Scene1Captions from "/Scene1Captions.vtt";
import Scene2Captions from "/Scene2Captions.vtt";
import Scene3Captions from "/Scene3Captions.vtt";
import Scene4Captions from "/Scene4Captions.vtt";
import Scene5Captions from "/Scene5Captions.vtt";
import Scene6Captions from "/Scene6Captions.vtt";
import DevicePhoto from "/ToroidDevice.png";
import CollectorPhoto from "/visionpro.jpg";
import CollectorPhoto2 from "/visionpro3.jpg";
import Congrats from "/congrats.gif";

import type { ReactNode } from "react";

export type BaseSegment = {
    progress: number;
    endProgress: number;
    type: "video" | "card" | "question";
};

export type VideoSegment = BaseSegment & {
    type: "video";
    url: string;
    captions?: string;
    isAnnoying?: boolean;
};

export type Card = {
    front: ReactNode;
    frontHeader: ReactNode;
    back: ReactNode;
    backHeader?: ReactNode;
};

export type CardSegment = BaseSegment & {
    type: "card";
    cards: Card[];
};

export type Question = {
    header: ReactNode;
    answers: ReactNode[];
    correctIndices: number[];
    footerCorrect: ReactNode;
    footerIncorrect: ReactNode;
};

export type QuestionSegment = BaseSegment & {
    type: "question";
    question: Question;
};

export type Segment = VideoSegment | CardSegment | QuestionSegment;

export const SEGMENTS: Segment[] = [
    {
        progress: 0,
        endProgress: 5,
        type: "video",
        url: "https://github.com/git-wil/toroid/raw/refs/heads/main/assets/Scene1.2.mp4",
        captions: Scene1Captions,
    },
    {
        progress: 5,
        endProgress: 6,
        type: "question",
        question: {
            header: "Which of these three companies has the lowest application acceptance rate?",
            answers: ["Materiality Inc.", "SuperHOT", "Toroid Industries"],
            correctIndices: [2],
            footerCorrect: "Correct!",
            footerIncorrect: "The correct answer is: Toroid Industries.",
        },
    },
    {
        progress: 6,
        endProgress: 7,
        type: "question",
        question: {
            header: "Which of these three companies has the highest employee satisfaction score?",
            answers: ["Materiality Inc.", "SuperHOT", "Toroid Industries"],
            correctIndices: [2],
            footerCorrect: "Correct!",
            footerIncorrect: "The correct answer is: Toroid Industries.",
        },
    },
    {
        progress: 7,
        endProgress: 20,
        type: "question",
        question: {
            header: "Which of these three companies has the longest employee tenure?",
            answers: ["Materiality Inc.", "SuperHOT", "Toroid Industries"],
            correctIndices: [2],
            footerCorrect:
                "That's right, it's Toroid! We hope you are so happy to join the Toroid family.",
            footerIncorrect: "The correct answer is: Toroid Industries.",
        },
    },
    // Section 2
    {
        progress: 20,
        endProgress: 25,
        type: "video",
        url: "https://github.com/git-wil/toroid/raw/refs/heads/main/assets/Scene2.mp4",
        captions: Scene2Captions
    },
    {
        progress: 25,
        endProgress: 30,
        type: "card",
        cards: [
            {
                frontHeader: "The Toroid Mantra",
                front: "Click here to memorize the Toroid Mantra.",
                back: (
                    <>
                        The Toroid Mantra is: "to improve the world."
                        <br />
                        <br />
                        All employees are expected to memorize this text by
                        their second full working day.
                    </>
                ),
            },
            {
                frontHeader: "The Release of X",
                front: "Click here to learn about how X changed the world.",
                back: (
                    <>
                        In 2020, Toroid released Chi, the first
                        supermaterial—twice as strong as steel, yet half as
                        dense. Within days, Dr. Mantal was deftly awarded the
                        Nobel prize in Chemistry, further solidifying our
                        founder's place in history. With this announcement came
                        a revolutionary shift in the manufacturing pipeline of
                        the entire globe—construction, technology, and
                        automotive all wanted to get their hands on Chi—and we
                        provided.
                    </>
                ),
            },
            {
                frontHeader: "Our Beloved Founder",
                backHeader: "Our Monarchical Founder",
                front: "Click here to learn about our founder, Dr. Samantha Mantal.",
                back: (
                    <>
                        In 2020, our founder, Dr. Samantha Mantal, pivoted from
                        her decades of foundational research in traumatic
                        brain-injury to pursue what she knew would result in a
                        brighter future. What started out as a clunky basement
                        science project, through years of toil and arduous R&D,
                        eventually resulted in a material that changed the world
                        forever.
                    </>
                ),
            },
        ],
    },
    // Section 3
    {
        progress: 30,
        endProgress: 35,
        type: "video",
        url: "https://github.com/git-wil/toroid/raw/refs/heads/main/assets/Scene3.mp4",
        captions: Scene3Captions
    },
    {
        progress: 35,
        endProgress: 36,
        type: "card",
        cards: [
            {
                frontHeader: "Toroid HQ as a feat of engineering.",
                front: "Click here to read about the magnificent engineering of Toroid HQ.",
                back: (
                    <>
                        Toroid HQ is the largest circular building ever
                        constructed. Made of nearly 90% Chi, it is also the
                        strongest circular building above 2 kilometers in
                        circumference.
                    </>
                ),
            },
            {
                frontHeader: "Toroid HQ as headquarters.",
                front: "Click here to learn about how Toroid operates out of Toroid HQ.",
                back: (
                    <>
                        Toroid HQ has over 300 departments, including Hardware,
                        Recipe Collection, Integrated Neurosoftware, Research &
                        Scanning, and The Think Tank.
                    </>
                ),
            },
            {
                frontHeader: "Toroid HQ as a destination.",
                front: "Click here to learn about the public perception of Toroid HQ.",
                back: (
                    <>
                        With its angelic visual design and its historical
                        importance in the supermaterial industry, Toroid HQ has
                        become a destination for tourists around the world.
                    </>
                ),
            },
        ],
    },
    {
        progress: 36,
        endProgress: 37,
        type: "question",
        question: {
            header: (
                <>
                    What is the average increase in value that properties within
                    1 square mile of Toroid HQ have seen over the last 3 years?
                    <>
                        What is the average increase in value that properties
                        within 1 square mile of Toroid HQ have seen over the
                        last 3 years?
                        <div className="text-base mt-1">
                            (represented as a percentage difference from initial
                            property value not adjusted for inflation or state
                            or federal taxes)
                        </div>
                    </>
                </>
            ),
            answers: ["5%", "10%", "over 500%"],
            correctIndices: [2],
            footerCorrect: (
                <>
                    Correct! Properties near Toroid Campus have seen a value
                    increase of over 500%.
                </>
            ),
            footerIncorrect: (
                <>
                    Incorrect. Properties near Toroid Campus have seen a value
                    increase of much greater than 10%.
                </>
            ),
        },
    },
    {
        progress: 37,
        endProgress: 38,
        type: "question",
        question: {
            header: (
                <>
                    How many tons of supermaterial output does Toroid produce in
                    one year?
                </>
            ),
            answers: [
                "12 tons",
                "200,000 tons",
                "over 2 billion tons (more than the peak historical production of steel)!",
            ],
            correctIndices: [2],
            footerCorrect: (
                <>
                    Correct! Toroid is the largest manufacturer of
                    supermaterials in the entire world.
                </>
            ),
            footerIncorrect: (
                <>
                    Incorrect. Toroid is the largest manufacturer of
                    supermaterials in the entire world, recently surpassing a
                    peak historical production.
                </>
            ),
        },
    },
    {
        progress: 38,
        endProgress: 40,
        type: "question",
        question: {
            header: (
                <>
                    How many
                    <div className="font-bold inline">
                        {" "}
                        Supermaterial Artísts{" "}
                    </div>
                    does Toroid employ?
                </>
            ),
            answers: ["5", "over 200,000", "over 200,001 (including you!)"],
            correctIndices: [2],
            footerCorrect: (
                <>
                    That's right! You are a welcome inclusion in this company
                    family.
                </>
            ),
            footerIncorrect: (
                <>
                    Incorrect. Toroid employs over 200,001 employees, including
                    yourself. Remember, you are a welcome inclusion in this
                    company family.
                </>
            ),
        },
    },
    // Section 4
    {
        progress: 40,
        endProgress: 45,
        type: "video",
        url: "https://github.com/git-wil/toroid/raw/refs/heads/main/assets/Scene4.2.mp4",
        captions: Scene4Captions
    },
    {
        progress: 45,
        endProgress: 46,
        type: "card",
        cards: [
            {
                frontHeader: (
                    <div className="text-3xl w-full text-center">
                        How does the Supermaterial Collector Version 5 work?
                    </div>
                ),
                front: (
                    <div className="text-lg text-center w-full">
                        Click here to find out more.
                    </div>
                ),
                back: (
                    <div className="text-lg max-w-4/5 m-auto overflow-y-auto">
                        Supported by the same system that our magnanimous
                        founder, Dr. Samantha Mantal, received her Nobel Prize
                        for in 2020, the Supermaterial Collector Version 5 is
                        the peak of supermaterial engineering.
                        <div
                            className={cn(
                                "size-full flex justify-center",
                                "gap-10 py-6",
                            )}
                        >
                            <div className="pt-2 flex-2 min-w-0">
                                Without the need for an external computational
                                device or battery, the Version 5 simply connects
                                your mind to your collection tank. Our on-device
                                algorithm reads users' brainwaves with the
                                utmost accuracy, and converts their thoughts
                                directly into supermaterials. Simply plug in and
                                start thinking!
                            </div>
                            <div className="overflow-hidden flex gap-10 flex-3">
                                <img
                                    className={cn(
                                        "w-1/2 object-cover rounded-xl",
                                        "min-w-0 max-h-75",
                                    )}
                                    src={CollectorPhoto}
                                />
                                <img
                                    className={cn(
                                        "w-1/2 object-cover rounded-xl",
                                        "min-w-0 max-h-75",
                                    )}
                                    src={DevicePhoto}
                                />
                            </div>
                        </div>
                    </div>
                ),
            },
        ],
    },
    {
        progress: 46,
        endProgress: 47,
        type: "card",
        cards: [
            {
                frontHeader: (
                    <div className="text-3xl w-full text-center">
                        Improvements of the Supermaterial Collector Version 5
                        over Version 4.
                    </div>
                ),
                front: (
                    <div className="text-lg text-center w-full">
                        Click here to uncover the details.
                    </div>
                ),
                back: (
                    <div className="text-lg max-w-3/4 m-auto">
                        The Hardware team at Toroid has been hard at work
                        creating the next generation of supermaterial
                        collectors. The Supermaterial Collector Version 5 is the
                        smallest, most efficient supermaterial collector ever
                        produced. Version 5 is 20% lighter and has a footprint
                        12% smaller than the Version 4 model, while maintaining
                        our impressive 90% energy-to-mass conversion efficiency.
                        This is all thanks to our patented RubyEinstein energy
                        couplers.
                        <div
                            className={cn(
                                "size-full flex justify-center",
                                "gap-8 py-4",
                            )}
                        >
                            <div className="pt-2 min-w-0 flex-2">
                                Additionally, firmware updates from the
                                Integrated Neurosoftware team have improved
                                capture rates to 99.9%, which means that, while
                                connected to the device, 999 out of every 1000
                                thoughts will be directly converted to
                                supermaterial.
                            </div>
                            <div
                                className={cn(
                                    "overflow-hidden flex gap-10 flex-3",
                                    "bg-black p-4 rounded-xl max-h-60" ,
                                )}
                            >
                                <img
                                    className={cn(
                                        "w-full object-contain",
                                        "min-w-0",
                                    )}
                                    src={CollectorPhoto2}
                                />
                            </div>
                        </div>
                    </div>
                ),
            },
        ],
    },
    {
        progress: 47,
        endProgress: 48,
        type: "question",
        question: {
            header: "How much does one Supermaterial Collector Version 5 cost?",
            answers: ["$7999.99", "$8999.99", "$9999.99"],
            correctIndices: [],
            footerCorrect: <>Impossible.</>,
            footerIncorrect: (
                <>
                    Trick question! Toroid offers Supermaterial Collectors to
                    the public free of charge. We believe in providing
                    supermaterials to all, regardless of economic background.
                    Toroid even has dedicated support groups for users under the
                    age of 7 and over 65, ensuring all our customers can engage
                    with these wondrous materials with ease.
                </>
            ),
        },
    },
    {
        progress: 48,
        endProgress: 50,
        type: "question",
        question: {
            header: "What is the thought-to-supermaterial conversion rate of the Supermaterial Collector Version 5?",
            answers: ["99.9%", "99%", "90%"],
            correctIndices: [0],
            footerCorrect: (
                <>
                    That's right! Our newest generation of products includes the
                    most efficient supermaterial conversion engine of all time.
                </>
            ),
            footerIncorrect: (
                <>
                    Incorrect. Our newest generation of products includes the
                    most efficient supermaterial conversion engine of all time,
                    greater than 99% efficient.
                </>
            ),
        },
    },
    {
        progress: 50,
        endProgress: 60,
        type: "video",
        url: "https://github.com/git-wil/toroid/raw/refs/heads/main/assets/Scene5.3.mp4",
        captions: Scene5Captions
    },
    {
        progress: 60,
        endProgress: 99,
        type: "video",
        url: "https://github.com/git-wil/toroid/raw/refs/heads/main/assets/Scene6.mp4",
        captions: Scene6Captions
    },
    {
        progress: 99,
        endProgress: 100,
        type: "card",
        cards: [
            {
                frontHeader: (
                    <div className="w-full text-center pt-2">
                        Congratulations, here is your certificate of completion.
                    </div>
                ),
                backHeader: <></>,
                front: (
                    <div className=" size-full p-3 flex py-5 justify-center">
                        <div
                            className={cn(
                                "min-h-full w-2/5 bg-white",
                                "border-3 border-amber-300",
                                "rounded-2xl",
                            )}
                        >
                            <img
                                src={Congrats}
                                className="w-full rounded-2xl"
                            />
                        </div>
                    </div>
                ),
                back: (
                    <div className="absolute flex inset-0 size-full items-center justify-center">
                        There is no backside to the certificate.
                    </div>
                ),
            },
        ],
    },
];
