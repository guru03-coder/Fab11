import { useState } from "react";
import { Call } from "@/app/live/page";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
    Ambulance,
    CircleEllipsisIcon,
    FireExtinguisher,
    Siren,
} from "lucide-react";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";

interface DetailsPanelProps {
    call: Call | undefined;
    handleResolve: (id: string) => void;
}

const DetailsPanel = ({ call, handleResolve }: DetailsPanelProps) => {

    const { toast } = useToast();
    const [clicked, setClicked] = useState<number>(1);

    if (!call) {
        return null;
    }

    return (
        <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 }}
            className="fixed right-0 top-[60px] h-[calc(100vh-60px)] w-[420px] z-20"
        >
            <Card className="h-full w-full rounded-none border-l border-white/10 bg-[#1a1f2e]/70 backdrop-blur-xl shadow-2xl flex flex-col">
                <div className="px-6 py-4 flex items-center justify-between border-b border-white/10 bg-white/5">
                    <p className="text-cyan-400 font-bold uppercase tracking-widest text-sm text-shadow-neon">Incident Details</p>
                    <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]"></div>
                </div>

                <CardContent className="space-y-6 p-6 overflow-y-auto flex-1 custom-scrollbar">
                    <div className="space-y-4">
                        <div className="flex-between items-start">
                            <p className="text-2xl font-bold text-white leading-tight">{call?.title}</p>
                            <CircleEllipsisIcon className="text-cyan-400/50 hover:text-cyan-400 cursor-pointer transition-colors" />
                        </div>

                        {call?.severity ? (
                            <Badge
                                className={cn(
                                    "w-fit px-3 py-1 text-sm font-mono tracking-wide border-0",
                                    call?.severity === "CRITICAL"
                                        ? "bg-red-500/20 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                                        : call?.severity === "MODERATE"
                                            ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                                            : "bg-green-500/20 text-green-400 border border-green-500/30",
                                )}
                            >
                                {call?.severity}
                            </Badge>
                        ) : null}
                    </div>

                    <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg relative group">
                        {call?.street_view ? (
                            <>
                                <img
                                    src={`data:image/png;base64, ${call.street_view}`}
                                    className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1b2031] to-transparent opacity-60"></div>
                            </>
                        ) : (
                            <div className="h-[220px] w-full animate-pulse bg-white/5 flex items-center justify-center">
                                <span className="text-gray-500 font-mono text-sm">LOADING FEED...</span>
                            </div>
                        )}
                        <div className="absolute bottom-3 left-3 right-3">
                            <p className="text-white font-semibold flex items-center gap-2 drop-shadow-md">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                                LIVE FEED
                            </p>
                        </div>
                    </div>

                    {call && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-3 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-colors">
                                <p className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider mb-1">Time of Call</p>
                                <p className="text-lg font-mono text-white">
                                    {new Date(new Date(call.time).getTime() - 7 * 60 * 60 * 1000).toLocaleTimeString("en-US", {
                                        hour: '2-digit', minute: '2-digit', hour12: true
                                    })}
                                </p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-colors">
                                <p className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider mb-1">Location</p>
                                <p className="text-sm font-semibold text-white leading-tight line-clamp-2">
                                    {call.location_name}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="bg-white/5 rounded-xl border border-white/10 p-4">
                        <p className="text-xs font-medium text-cyan-400/70 uppercase tracking-wider mb-2">AI Summary</p>
                        <ScrollArea type="auto" className="h-[100px] w-full pr-4">
                            <p className="text-sm leading-relaxed text-gray-300 font-light">
                                {call?.summary}
                            </p>
                        </ScrollArea>
                    </div>
                </CardContent>

                <CardFooter className="p-6 border-t border-white/10 bg-[#151925]/90 backdrop-blur-xl">
                    <div className="flex w-full flex-col space-y-4">
                        <p className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-cyan-400 rounded-full"></span>
                            Dispatch Protocols
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            <Button
                                variant="outline"
                                className="h-auto py-3 flex-col gap-1 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 transition-all duration-300"
                                onClick={() => {
                                    toast({
                                        title: "DISPATCHED: POLICE",
                                        description: `Units routed to ${call?.location_name || 'location'}.`,
                                        className: "bg-blue-950 border-blue-500 text-white",
                                    });
                                    handleResolve(call.id);
                                    setClicked((prev) => prev * 2);
                                }}
                                disabled={clicked % 2 === 0}
                            >
                                <Siren className="h-6 w-6 mb-1" />
                                <span className="text-xs font-bold uppercase">Police</span>
                            </Button>

                            <Button
                                variant="outline"
                                className="h-auto py-3 flex-col gap-1 border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all duration-300"
                                onClick={() => {
                                    toast({
                                        title: "DISPATCHED: FIRE",
                                        description: `Units routed to ${call?.location_name || 'location'}.`,
                                        className: "bg-red-950 border-red-500 text-white",
                                    });
                                    handleResolve(call.id);
                                    setClicked((prev) => prev * 3);
                                }}
                                disabled={clicked % 3 === 0}
                            >
                                <FireExtinguisher className="h-6 w-6 mb-1" />
                                <span className="text-xs font-bold uppercase">Fire</span>
                            </Button>

                            <Button
                                variant="outline"
                                className="h-auto py-3 flex-col gap-1 border-green-500/30 bg-green-500/10 hover:bg-green-500/20 text-green-400 hover:text-green-300 transition-all duration-300"
                                onClick={() => {
                                    toast({
                                        title: "DISPATCHED: EMS",
                                        description: `Units routed to ${call?.location_name || 'location'}.`,
                                        className: "bg-green-950 border-green-500 text-white",
                                    });
                                    handleResolve(call.id);
                                    setClicked((prev) => prev * 5);
                                }}
                                disabled={clicked % 5 === 0}
                            >
                                <Ambulance className="h-6 w-6 mb-1" />
                                <span className="text-xs font-bold uppercase">Medic</span>
                            </Button>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
};

export default DetailsPanel;
