"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    Headset,
    HomeIcon,
    RadioIcon,
    User2Icon,
} from "lucide-react";

import { Separator } from "../ui/separator";

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <div className="flex w-16 flex-col items-center border-r border-white/10 bg-[#1a1f2e]/70 backdrop-blur-md pt-4 h-screen fixed left-0 top-0 z-50 shadow-neon-blue">
            <div className="flex-center aspect-square flex-col rounded-full p-2 mb-4">
                <Link href="/">
                    <Headset className="m-auto text-cyan-400 h-8 w-8 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all" />
                </Link>
                <Separator className="mx-3 my-5 w-8 bg-white/20 p-[1px]" />
            </div>
            <div className="flex flex-col space-y-8 items-center w-full">
                <div className="p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                    <HomeIcon className="text-gray-400 group-hover:text-white transition-colors h-6 w-6" />
                </div>
                <Link href="/live" className="w-full flex justify-center">
                    <div className={cn(
                        "p-2 rounded-xl transition-all duration-300 w-10 h-10 flex items-center justify-center",
                        pathname == "/live"
                            ? "bg-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)] border border-cyan-500/30"
                            : "text-gray-400 hover:bg-white/10 hover:text-white"
                    )}>
                        <RadioIcon className="h-6 w-6" />
                    </div>
                </Link>
                <div className="p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group">
                    <User2Icon className="text-gray-400 group-hover:text-white transition-colors h-6 w-6" />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
