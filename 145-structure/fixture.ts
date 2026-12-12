// Fixture for the #145 structure PR: a quota-style panel with headings and a sparkline per window.
import { registerSidebarPanel } from "/home/bromoket/GitHub/pi-atelier/extensions/index.ts";

export default function fixture(pi: any) {
    const ramp = ["#22c55e", "#eab308", "#ef4444"];
    const trend = (end: number) => Array.from({ length: 48 }, (_, i) => (i % 13 === 7 ? null : Math.min(1, (end * i) / 47 + 0.05 * Math.sin(i))));
    const cols = (a: string, b: string, color?: string) => ({ value: `${a} ${b}`, valueSegments: [{ text: a, ...(color ? { color } : {}) }, { text: b }] });
    registerSidebarPanel(pi, {
        id: "fixture:structure",
        title: "Headings and sparklines (#145)",
        rows: ["fallback"],
        keyValues: [
            { label: "Claude", heading: true, ruleColor: "#d97757", labelColor: "#d97757", ...cols("⚡1", "12m", "#ffd75f") },
            { label: "5h", progress: 0.53, progressGradient: ramp, ...cols("53%", "2h11m", "#eab308") },
            { label: "5h trend", sparkline: trend(0.53), progressGradient: ramp, ...cols("53%", "now") },
            { label: "weekly", progress: 0.07, progressGradient: ramp, ...cols("7%", "4d", "#22c55e") },
            { label: "ChatGPT", heading: true, ruleColor: "#10a37f", labelColor: "#10a37f", value: "" },
            { label: "5h", progress: 0.88, progressGradient: ramp, ...cols("88%", "41m", "#ef4444") },
            { label: "5h trend", sparkline: trend(0.88), progressGradient: ramp, ...cols("88%", "now") },
            { label: "invalid", value: "x", heading: "yes", sparkline: [2, 3] },
        ],
    });
}
