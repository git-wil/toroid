import { motion } from "motion/react";
import { cn } from "../utils";
import ToroidLogo from "/ToroidLogo3.svg";
import { Link, useLocation, useNavigate } from "react-router";
import {
    HomeIcon as HomeOutline,
    InformationCircleIcon as InfoOutline,
} from "@heroicons/react/24/outline";
import { HomeIcon, InformationCircleIcon } from "@heroicons/react/24/solid";
import { useToroid } from "../store";
import { useEffect } from "react";

const links = [
    {
        name: "Assignments",
        path: "/",
        icon: HomeOutline,
        activeIcon: HomeIcon,
    },
    {
        name: "Help",
        path: "/help",
        icon: InfoOutline,
        activeIcon: InformationCircleIcon,
    },
];

const MotionLink = motion(Link, {
    forwardMotionProps: true,
});

export function Navbar() {
    const navigate = useNavigate();
    const artistID = useToroid((s) => s.artistID);
    const setArtistID = useToroid((s) => s.setArtistID);
    // Initialize artist ID as needed
    useEffect(() => {
        if (!artistID) {
            setArtistID(
                crypto
                    .randomUUID()
                    .replaceAll(/[a-z-]/g, "")
                    .slice(0, 8),
            );
        }
    });

    const loc = useLocation();

    return (
        <div
            className={cn(
                "flex flex-col gap-4 border-r-2 border-gray-200",
                "h-full",
            )}
        >
            <div
                className={cn(
                    "w-full py-2 px-4 flex items-center gap-2 h-20",
                    loc.pathname !== "/" && "cursor-pointer",
                    "select-none",
                )}
                onClick={() => {
                    navigate("/");
                }}
            >
                <motion.img
                    src={ToroidLogo}
                    className="h-10 origin-center rotate-0"
                    animate={{
                        rotate: [null, "-15deg", "15deg", "0deg"],
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                />
                <motion.div
                    className={cn(
                        "font-bold font-[Google_Sans] text-4xl ml-auto sm:ml-0",
                        "origin-bottom-left",
                    )}
                    whileHover={{
                        rotate: "-4deg",
                    }}
                >
                    Toroid
                </motion.div>
                <span className="font-extralight text-3xl ml-auto">LMS</span>
            </div>
            <div className="flex flex-col gap-3 px-6">
                <motion.div
                    className={cn(
                        "h-full w-full flex flex-col rounded-lg cursor-pointer",
                        "hover:bg-gray-100 transition-colors p-2 mb-40",
                        loc.pathname === "/artist" && "bg-gray-200"
                    )}
                    whileTap={{
                        scale: 0.98,
                    }}
                    onClick={() => {
                        navigate("/artist");
                    }}
                >
                    <span className="text-sm font-light">Welcome,</span>
                    <span className="font-medium">Artíst {artistID}</span>
                </motion.div>
                {links.map((link) => {
                    const isActive = loc.pathname === link.path;
                    return (
                        <MotionLink
                            key={link.path}
                            to={link.path}
                            className={cn(
                                "flex gap-2 pl-2 items-center-safe text-base",
                                "hover:text-gray-700 transition-colors",
                                isActive && "font-bold underline",
                            )}
                            whileTap={{
                                scaleY: 0.95,
                                scaleX: 0.98,
                            }}
                        >
                            {isActive ? (
                                <link.activeIcon className="size-5" />
                            ) : (
                                <link.icon className="size-5" />
                            )}
                            {link.name}
                        </MotionLink>
                    );
                })}
            </div>
        </div>
    );
}
