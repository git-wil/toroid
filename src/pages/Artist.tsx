import { Paper, ScrollArea } from "@mantine/core";
import { useToroid } from "../store";
import { cn } from "../utils";

export function Artist() {
    const artistID = useToroid((s) => s.artistID);
    const date = new Date();
    return (
        <div className="max-w-1/2 mx-auto py-8 flex gap-4 flex-col">
            <div className="text-2xl font-extralight">Welcome,</div>
            <div className="font-medium text-xl">Artíst {artistID}</div>
            <Paper radius="sm" withBorder className="mt-6 pr-0 h-full">
                <div className="text-lg font-semibold bg-gray-200 p-4">
                    Your Contract
                </div>
                <ScrollArea
                    h={720}
                    className="font-mono p-4"
                    offsetScrollbars
                    type="auto"
                >
                    CONFIDENTIAL - DO NOT SHARE
                    <br />
                    <br />
                    Dear {artistID},
                    <br />
                    <br />
                    The employment agreement (the “Agreement”) henceforth
                    described in this document outlines the terms and conditions
                    of your SUPERMATERIAL ARTIST position (the “Position”) at
                    TOROID INDUSTRIES (“we,” “us,” or the “Company”).
                    <br />
                    <br />
                    From the effective date of September 31st, 2030 (the “Start
                    Date”), you are offered employment with the Company under
                    the Agreement. The Position is defined as follows:
                    <br />
                    <br />
                    You will enter the Toroid Campus at 08:00 hours and leave at
                    20:00 for every day of the standard work week
                    <br />
                    <br />
                    You will interface with the supermaterial collector (the
                    “Device”) no later than 08:05 every day of employment, and
                    will remain connected until 19:55.
                    <br />
                    <br />
                    During your time with the Company, you agree to surrender
                    all thoughts, considerations, and ideas of unique origin to
                    the Company (the “Resource” or “Assets”). All Assets
                    collected by the Device will be the sole property of the
                    Company from every time after the Start Date. Should your
                    employment with the Company end for any reason, we will
                    continue to exercise exclusive ownership of all Resources
                    produced during your employment.
                    <br />
                    <br />
                    Should you agree to the Agreement, please sign and return
                    this document to the Toroid Campus front office no later
                    than September 1st, 2030.
                    <br />
                    <br />
                    <div className="grid grid-cols-4 w-full px-6">
                        <div
                            className={cn(
                                "col-span-2 border-b-2 border-gray-800",
                                "pl-10 font-[Indie_Flower] text-2xl",
                            )}
                        >
                            {artistID}
                        </div>
                        <div />
                        <div
                            className={cn(
                                "border-b-2 border-gray-800 pl-6",
                                "font-[Indie_Flower] pl-6 text-2xl",
                            )}
                        >
                            08/{String(date.getDate()).padStart(2, "0")}/30
                        </div>
                        <div className="col-span-2 pb-4">
                            Employee {artistID}
                        </div>
                        <div />
                        <div>Date</div>

                        <div
                            className={cn(
                                "col-span-2 pl-6 border-gray-800",
                                "border-b-2 font-[Macondo] text-xl",
                            )}
                        >
                            Samantha Mantal
                        </div>
                        <div />
                        <div
                            className={cn(
                                "border-b-2 border-gray-800",
                                "font-[Macondo] pl-6 text-xl",
                            )}
                        >
                            08/30/30
                        </div>
                        <div className="col-span-2 pb-4">
                            CEO Samantha Mantal
                        </div>
                        <div />
                        <div>Date</div>
                    </div>
                </ScrollArea>
            </Paper>
        </div>
    );
}
