"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import DetailsPanel from "@/components/live/DetailsPanel";
import EventPanel from "@/components/live/EventPanel";
import Header from "@/components/live/Header";
import TranscriptPanel from "@/components/live/TranscriptPanel";

const Map = dynamic(() => import("@/components/live/map/Map"), {
    loading: () => <p>Rendering Map...</p>,
    ssr: false,
});

interface ServerMessage {
    event: "db_response";
    data: Record<string, Call>;
}

export type Call = {
    emotions?: {
        emotion: string;
        intensity: number;
    }[];
    id: string;
    location_name: string;
    location_coords?: {
        lat: number;
        lng: number;
    };
    street_view?: string; // base 64
    name: string;
    phone: string;
    recommendation: string;
    severity?: "CRITICAL" | "MODERATE" | "RESOLVED";
    summary: string;
    time: string; // ISO Date String
    title?: string;
    transcript: {
        role: "assistant" | "user" | "agent";
        content: string;
    }[];
    type: string;
};

export interface CallProps {
    call?: Call;
    selectedId: string | undefined;
}

const wss = new WebSocket(
    "ws://127.0.0.1:8000/ws?client_id=1234",
);

const MESSAGES: Record<string, Call> = {
    // "1234": {
    //     emotions: [
    //         { emotion: "Concern", intensity: 0.7 },
    //         { emotion: "Frustration", intensity: 0.3 },
    //     ],
    //     id: "1234",
    //     location_name: "1234 Oak Street, Springfield",
    //     location_coords: {
    //         lat: 37.867989,
    //         lng: -122.271507,
    //     },
    //     name: "John Doe",
    //     phone: "555-123-4567",
    //     recommendation: "Monitor situation and provide updates",
    //     severity: "MODERATE",
    //     summary:
    //         "Power outage reported in Springfield area. Estimated restoration by 5:00 PM.",
    //     time: "2023-07-15T14:15:00Z",
    //     title: "Power Outage Report",
    //     transcript: [
    //         {
    //             role: "user",
    //             content:
    //                 "Hello, I need to report a power outage in my neighborhood.",
    //         },
    //         {
    //             role: "assistant",
    //             content:
    //                 "Hello! I'm sorry to hear that. Can you provide your address?",
    //         },
    //         {
    //             role: "user",
    //             content: "It's 1234 Oak Street, Springfield.",
    //         },
    //         {
    //             role: "assistant",
    //             content: "Thank you. When did the outage start?",
    //         },
    //         {
    //             role: "user",
    //             content: "About 30 minutes ago, around 2:15 PM.",
    //         },
    //         {
    //             role: "assistant",
    //             content:
    //                 "I've found a reported outage in your area. Crews are working on it.",
    //         },
    //         {
    //             role: "user",
    //             content: "Any estimate on when power will be restored?",
    //         },
    //         {
    //             role: "assistant",
    //             content:
    //                 "We estimate power will be restored by 5:00 PM. For updates, call 555-123-4567.",
    //         },
    //         {
    //             role: "user",
    //             content: "Thanks for your help.",
    //         },
    //         {
    //             role: "assistant",
    //             content:
    //                 "You're welcome. Stay safe, and contact us if you need further assistance.",
    //         },
    //     ],
    //     type: "Power Outage",
    // },
    CA22ccebaacd73dcefa23f9b41a9bce0b3: {
        id: "CA22ccebaacd73dcefa23f9b41a9bce0b3",
        time: "2024-06-23T22:46:37.335108",
        transcript: [
            {
                role: "agent",
                content: "108, what's your emergency?",
            },
            {
                role: "user",
                content:
                    "Um, there's current earthquakes. Um, send help, please.",
            },
            {
                role: "agent",
                content: "What's your location?",
            },
            {
                role: "user",
                content:
                    "I am currently at Marina Beach, there's a lot of people injured. Please send help.",
            },
            {
                role: "agent",
                content: "Is there immediate danger where you are?",
            },
            {
                role: "agent",
                content: "Anything changed?",
            },
            {
                role: "user",
                content:
                    "Um, I'm currently at Marina Beach. And we need help. A lot of people here that are injured.",
            },
            {
                role: "agent",
                content: "Is there immediate danger where you are?",
            },
        ],
        emotions: [
            {
                emotion: "Fear",
                intensity: 0.3548029899331076,
            },
            {
                emotion: "Confusion",
                intensity: 0.2665824613400868,
            },
            {
                emotion: "Anxiety",
                intensity: 0.21041041083766945,
            },
        ],
        recommendation:
            "Send emergency services immediately for medical assistance and disaster relief.",
        severity: "CRITICAL",
        type: "Police",
        name: "",
        phone: "",
        title: "Earthquake Emergency at Marina Beach",
        summary:
            "Caller reports current earthquakes and requests immediate assistance. Location: Marina Beach, Chennai with many people injured.",
        location_name: "Marina Beach, Chennai, Tamil Nadu",
        location_coords: {
            lat: 13.0500,
            lng: 80.2824,
        },
        street_view: "",
    },
};

const emptyCall: Call = {
    emotions: [],
    id: "",
    location_name: "",
    location_coords: {
        lat: 0,
        lng: 0,
    },
    street_view: "", // base 64
    name: "",
    phone: "",
    recommendation: "",
    severity: "RESOLVED",
    summary: "",
    time: "",
    title: "",
    transcript: [],
    type: "",
};

const Page = () => {
    const [connected, setConnected] = useState(false);
    const [data, setData] = useState<Record<string, Call>>(MESSAGES);
    const [selectedId, setSelectedId] = useState<string | undefined>();
    const [resolvedIds, setResolvedIds] = useState<string[]>([]);

    const [center, setCenter] = useState<{ lat: number; lng: number }>({
        lat: 37.867989,
        lng: -122.271507,
    });

    const handleSelect = (id: string) => {
        setSelectedId(id === selectedId ? undefined : id);
    };

    const handleResolve = (id: string) => {
        setResolvedIds((prev) => {
            const newResolvedIds = [...prev, id];

            const newData = { ...data };
            Object.keys(newData).forEach((key) => {
                if (newResolvedIds.includes(newData[key].id)) {
                    newData[key].severity = "RESOLVED";
                }
            });

            setData(newData);
            return newResolvedIds;
        });
    };

    const handleTransfer = (id: string) => {
        console.log("transfer: ", id);

        wss.send(
            JSON.stringify({
                event: "transfer",
                id: id,
            }),
        );
    };

    useEffect(() => {
        if (!selectedId) return;

        if (!data[selectedId]?.location_coords) return;

        setCenter(
            data[selectedId].location_coords as { lat: number; lng: number }, // TS being lame, so type-cast
        );
    }, [selectedId, data]);

    useEffect(() => {
        wss.onopen = () => {
            console.log("WebSocket connection established");
            setConnected(true);

            wss.send(
                JSON.stringify({
                    event: "get_db",
                }),
            );

            wss.onmessage = (event: MessageEvent) => {
                console.log("Received message");
                const message = JSON.parse(event.data) as ServerMessage;
                console.log("message:", message);
                const data = message.data;
                console.log("data:", data);

                if (data) {
                    console.log("Got data");

                    Object.keys(data).forEach((key) => {
                        if (resolvedIds?.includes(data[key].id)) {
                            data[key].severity = "RESOLVED";
                        }
                    });

                    setData(data);
                } else {
                    console.warn("Received unknown message");
                }
            };

            wss.onclose = () => {
                console.log("Closing websocket");
                setConnected(false);
            };
        };
    }, []);

    return (
        <div className="h-full max-h-[calc(100dvh-50px)]">
            <Header connected={connected} />

            <div className="relative flex h-full justify-between">
                <EventPanel
                    data={data}
                    selectedId={selectedId || undefined}
                    handleSelect={handleSelect}
                />

                {selectedId && data ? (
                    <div className="absolute right-0 z-50 flex">
                        <DetailsPanel
                            call={selectedId ? data[selectedId] : emptyCall}
                            handleResolve={handleResolve}
                        />
                        <TranscriptPanel
                            call={selectedId ? data[selectedId] : emptyCall}
                            selectedId={selectedId || undefined}
                            handleTransfer={handleTransfer}
                        />
                    </div>
                ) : null}

                <Map
                    center={center}
                    pins={
                        // {
                        //     coordinates: [37.867989, -122.271507],
                        //     popupHtml: "<b>Richard Davis</b><br>ID: #272428",
                        // },
                        // {
                        //     coordinates: [33.634023, -117.851286],
                        //     popupHtml: "<b>Sophia Jones</b><br>ID: #121445",
                        // },
                        // {
                        //     coordinates: [33.634917, -117.862744],
                        //     popupHtml: "<b>Adam Smith</b><br>ID: #920232",
                        // },
                        Object.entries(data)
                            .filter(
                                ([, call]) =>
                                    call.location_coords && call.location_name,
                            )
                            .map(([, call]) => {
                                return {
                                    coordinates: [
                                        call.location_coords?.lat as number, // type-cast cuz TS trolling
                                        call.location_coords?.lng as number, // type-cast cuz TS trolling
                                    ],
                                    popupHtml: `<b>${call.title}</b><br>Location: ${call.location_name}`,
                                };
                            })
                    }
                />
            </div>
        </div>
    );
};

export default Page;
