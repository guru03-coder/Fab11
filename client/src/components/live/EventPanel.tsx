import { ChangeEvent, useState } from "react";
import { Call } from "@/app/live/page";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

interface EventPanelProps {
    data: Record<string, Call> | undefined;
    selectedId: string | undefined;
    handleSelect: (id: string) => void;
}

const EventPanel = ({ data, selectedId, handleSelect }: EventPanelProps) => {
    const [search, setSearch] = useState("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearch(e.currentTarget.value);
    };

    return (
        <div className="absolute left-16 top-[60px] z-30 h-[calc(100vh-60px)] w-[380px] border-r border-white/10 bg-[#1a1f2e]/60 backdrop-blur-md p-4 shadow-2xl transition-all duration-300">
            <div className="mb-6 flex items-center justify-between px-1">
                <h2 className="text-xl font-bold text-white tracking-wide">Live Feed</h2>
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]"></div>
            </div>

            <div className="mb-6 px-1">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/50 h-4 w-4" />
                    <Input
                        className="w-full bg-black/20 border-white/10 text-white placeholder:text-gray-500 pl-10 focus:border-cyan-500/50 focus:ring-cyan-500/20"
                        placeholder="Search emergency ID..."
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="mb-6 grid grid-cols-3 gap-2 px-1">
                <div className="bg-white/5 rounded-lg p-3 border border-white/5 text-center">
                    <div className="text-2xl font-bold text-white">
                        {data ? Object.keys(data).length : "-"}
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">Active</div>
                </div>
                <div className="bg-red-900/20 rounded-lg p-3 border border-red-500/20 text-center">
                    <div className="text-2xl font-bold text-red-400">
                        {data
                            ? Object.entries(data ?? {}).filter(
                                ([_, value]) => value.severity === "CRITICAL",
                            ).length
                            : "-"}
                    </div>
                    <div className="text-xs text-red-400/70 uppercase tracking-wider mt-1">Critical</div>
                </div>
                <div className="bg-green-900/20 rounded-lg p-3 border border-green-500/20 text-center">
                    <div className="text-2xl font-bold text-green-400">
                        {data
                            ? Object.entries(data ?? {}).filter(
                                ([_, value]) => value.severity === "RESOLVED",
                            ).length
                            : "-"}
                    </div>
                    <div className="text-xs text-green-400/70 uppercase tracking-wider mt-1">Resolved</div>
                </div>
            </div>

            <div className="h-[calc(100%-220px)] space-y-3 overflow-y-auto pr-1 custom-scrollbar">
                {data &&
                    Object.entries(data)
                        .filter(([_, emergency]) =>
                            emergency.title?.toLowerCase().includes(search.toLowerCase()) ||
                            emergency.id.toLowerCase().includes(search.toLowerCase())
                        )
                        .sort(([_, a], [__, b]) =>
                            new Date(a.time).getTime() < new Date(b.time).getTime() ? 1 : -1,
                        )
                        .map(([, emergency]) => (
                            <Card
                                key={emergency.id}
                                className={cn(
                                    "relative overflow-hidden cursor-pointer border-l-4 transition-all duration-300 group hover:translate-x-1",
                                    selectedId === emergency.id
                                        ? "bg-white/10 border-t-white/10 border-r-white/10 border-b-white/10"
                                        : "bg-black/20 border-t-transparent border-r-transparent border-b-transparent hover:bg-white/5",
                                    emergency.severity === "CRITICAL" ? "border-l-red-500 shadow-[inset_10px_0_20px_-10px_rgba(239,68,68,0.2)]" :
                                        emergency.severity === "MODERATE" ? "border-l-orange-500 shadow-[inset_10px_0_20px_-10px_rgba(249,115,22,0.2)]" :
                                            "border-l-green-500 shadow-[inset_10px_0_20px_-10px_rgba(34,197,94,0.2)]"
                                )}
                                onClick={() => handleSelect(emergency.id)}
                            >
                                <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge
                                            className={cn(
                                                "text-[10px] px-2 py-0.5 border-0 font-mono tracking-wide",
                                                emergency.severity === "CRITICAL"
                                                    ? "bg-red-500/20 text-red-400"
                                                    : emergency.severity === "MODERATE"
                                                        ? "bg-orange-500/20 text-orange-400"
                                                        : "bg-green-500/20 text-green-400",
                                            )}
                                        >
                                            {emergency.severity}
                                        </Badge>
                                        <span className="text-xs text-gray-500 font-mono">
                                            {new Date(emergency.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>

                                    <div className="font-semibold text-gray-100 mb-1 leading-tight group-hover:text-cyan-400 transition-colors">
                                        {emergency.title || "Unknown Emergency"}
                                    </div>

                                    <div className="text-xs text-gray-400 truncate flex items-center gap-1">
                                        <div className={cn("w-1.5 h-1.5 rounded-full",
                                            emergency.severity === "CRITICAL" ? "bg-red-500 animate-pulse" : "bg-gray-600"
                                        )} />
                                        {emergency.location_name || "Location Pending..."}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
            </div>

            <style jsx global>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.02);
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.2);
                }
            `}</style>
        </div>
    );
};

export default EventPanel;
