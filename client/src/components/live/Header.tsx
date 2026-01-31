"use client";

import { useEffect, useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const Header = ({ connected }: { connected: boolean }) => {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString());
        };
        updateTime();
        const intervalId = setInterval(updateTime, 1000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="flex h-[60px] w-full items-center border-b border-white/10 bg-[#1a1f2e]/70 backdrop-blur-md px-7 fixed top-0 left-0 z-40 pl-20 shadow-neon-blue">
            <div className="flex-between w-full text-sm font-bold uppercase text-white/90">
                <div className="flex items-center space-x-3">
                    <h1 className="tracking-widest text-cyan-400">Location Status</h1>
                    <div
                        className={cn(
                            "h-2 w-2 rounded-full shadow-[0_0_8px]",
                            connected
                                ? "bg-green-500 shadow-green-500"
                                : "bg-red-500 shadow-red-500",
                        )}
                    />
                </div>

                <div className="flex-center space-x-6 font-normal">
                    <p className="text-cyan-400/80 font-mono tracking-wider">{time} IST</p>
                    <div className="uppercase">
                        <Select defaultValue="SF">
                            <SelectTrigger className="h-[32px] min-h-0 w-[240px] rounded-lg border border-cyan-500/30 bg-cyan-950/30 py-0 uppercase text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.1)] focus:ring-cyan-500/50">
                                <SelectValue placeholder="Location" />
                            </SelectTrigger>
                            <SelectContent className="uppercase border-cyan-500/30 bg-[#1a1f2e]/95 backdrop-blur-xl text-cyan-400">
                                <SelectItem value="SF" className="uppercase focus:bg-cyan-950/50 focus:text-cyan-300">
                                    Kattankulathur, Chennai
                                </SelectItem>
                                <SelectItem value="BER" disabled className="text-gray-600">
                                    Berkeley, CA
                                </SelectItem>
                                <SelectItem value="OAK" disabled className="text-gray-600">
                                    Oakland, CA
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
