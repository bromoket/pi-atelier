// Fixture for the #145 alignment PR: the same quota-style panel without and with value columns.
import { registerSidebarPanel } from "/home/bromoket/GitHub/pi-atelier/extensions/index.ts";

export default function fixture(pi: any) {
    const ramp = ["#22c55e", "#eab308", "#ef4444"];
    const meter = { progressGradient: ramp };
    registerSidebarPanel(pi, {
        id: "fixture:before",
        title: "Without valueSegments",
        rows: ["fallback"],
        keyValues: [
            { label: "5h", value: "53% 2h11m", progress: 0.53, ...meter },
            { label: "weekly", value: "7% 4d", progress: 0.07, ...meter },
            { label: "fable wk", value: "100% 23h", progress: 1, ...meter },
            { label: "credits", value: "1 3d" },
            { label: "spend", value: "$12.40 today" },
        ],
    });
    registerSidebarPanel(pi, {
        id: "fixture:after",
        title: "With valueSegments",
        rows: ["fallback"],
        keyValues: [
            { label: "5h", value: "53% 2h11m", progress: 0.53, ...meter, valueSegments: [{ text: "53%", color: "#eab308" }, { text: "2h11m" }] },
            { label: "weekly", value: "7% 4d", progress: 0.07, ...meter, valueSegments: [{ text: "7%", color: "#22c55e" }, { text: "4d" }] },
            { label: "fable wk", value: "100% 23h", progress: 1, ...meter, valueSegments: [{ text: "100%", color: "#ef4444" }, { text: "23h" }] },
            { label: "credits", value: "1 3d", valueSegments: [{ text: "1", color: "#ffd75f" }, { text: "3d" }] },
            { label: "spend", value: "$12.40 today", valueSegments: [{ text: "$12.40" }, { text: "today" }] },
        ],
    });
}
