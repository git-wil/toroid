import { Accordion } from "@mantine/core";
import { cn, reset } from "../utils";
import { useToroid } from "../store";
import { useNavigate } from "react-router";

export function Help() {
    const state = useToroid();
    const navigate = useNavigate();
    return (
        <div className="flex flex-col gap-6 items-center p-8 max-w-200 m-auto">
            <div
                className={cn(
                    "text-6xl font-bold font-[Google_Sans] -rotate-2",
                    "text-transparent hover:text-gray-500",
                    "flex gap-3 ml-15 items-end",
                )}
            >
                <span className="text-black">Help</span>
                <span className="text-3xl transition-colors pb-2">me</span>
            </div>
            <div className="w-full text-lg">
                This is the help page where you can find information about the
                software, your assignments, and the company.
            </div>
            <Accordion
                variant="separated"
                className="w-full"
                unstyled
                classNames={{
                    root: "flex flex-col gap-2",
                    item: "w-full bg-gray-700 rounded-sm text-white",
                    control: cn(
                        "flex w-full justify-between items-center p-3",
                        "border-b-2 border-transparent",
                        "data-active:border-b-gray-500",
                        "transition-colors duration-300",
                        "cursor-pointer"
                    ),
                    chevron: cn(
                        "order-last transition-transform",
                        "data-rotate:rotate-90",
                    ),
                    label: "text-lg font-semibold",
                    content: "p-3 flex flex-col gap-1.5",
                }}
            >
                <Accordion.Item value="lms">
                    <Accordion.Control>How to use Toroid LMS</Accordion.Control>
                    <Accordion.Panel>
                        <p>
                            Toroid Learning Management Software (LMS) is the
                            internal tool used to onboard all Toroid employees.
                        </p>
                        <p>
                            To see your active assignments, click on the
                            <span className="font-bold"> Assignments </span>
                            tab on the left.
                        </p>
                        <p>
                            To see this help text, click on the
                            <span className="font-bold"> Help </span> tab on the
                            left.
                        </p>
                    </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="assignments">
                    <Accordion.Control>What are Assignments?</Accordion.Control>
                    <Accordion.Panel>
                        <p>
                            Assignments contain onboarding, safety, and
                            regulatory information that will help you start on
                            your journey with Toroid. To see your active
                            assignments, click on the{" "}
                            <span className="font-bold"> Assignments </span> tab
                            on the left.
                        </p>
                        <p>
                            Upon joining the Company, all employees are expected
                            to complete their Assignments in a timely manner. If
                            you expect to have an issue completing the required
                            Assignments, please contact HR immediately to
                            initiate your resignation.
                        </p>
                    </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="reset">
                    <Accordion.Control>
                        If I made a mistake, can I start over?
                    </Accordion.Control>
                    <Accordion.Panel>
                        <p>
                            Here at Toroid, we don't accommodate mistakes! Our
                            company policy clearly outlines employee impact as a
                            function of pure success. Should this policy not
                            align with your personal beliefs, please contact HR
                            to initiate your resignation.
                        </p>
                        <p>
                            Should you enjoy our Assignments so thoroughly such
                            that you are eager to watch them again and again,
                            you may reset your progress by clicking{" "}
                            <span
                                className={cn(
                                    "text-blue-400 underline cursor-pointer",
                                    "hover:text-blue-500 active:text-blue-300",
                                )}
                                onClick={() => {
                                    reset(state);
                                    navigate("/");
                                }}
                            >
                                here
                            </span>
                            .
                        </p>
                    </Accordion.Panel>
                </Accordion.Item>
            </Accordion>
        </div>
    );
}
