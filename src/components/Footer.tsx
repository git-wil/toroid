import { Anchor, Breadcrumbs } from "@mantine/core";
import { cn } from "../utils";
import { Toroid } from "./Toroid";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router";

export function Footer() {
    const navigate = useNavigate();
    return (
        <div
            className={cn(
                "size-full flex flex-col p-6",
                "items-center gap-3 justify-center",
            )}
        >
            <Breadcrumbs
                separator="⦁"
                separatorMargin="md"
                mt="xs"
                classNames={{ breadcrumb: "cursor-pointer!" }}
            >
                <Anchor onClick={() => navigate("/help")}>Help</Anchor>
                <Anchor
                    href="https://openai.com/policies/row-privacy-policy/"
                    target="_blank"
                    className="flex! gap-1"
                >
                    Privacy Policy
                    <ArrowTopRightOnSquareIcon className="size-4" />
                </Anchor>
                <Anchor href="mailto:wkirkland@hmc.edu">Contact</Anchor>
            </Breadcrumbs>
            <div>© Toroid Industries 2030</div>
            <Toroid size="sm" />
        </div>
    );
}
