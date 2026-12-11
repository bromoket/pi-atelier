// Fixture for the #145 colors PR: one contributed panel using every new field, plus role-only rows for comparison.
import { registerSidebarPanel } from "/home/bromoket/GitHub/pi-atelier/extensions/index.ts";

export default function fixture(pi: any) {
    const ramp = ["#22c55e", "#eab308", "#ef4444"];
    registerSidebarPanel(pi, {
        id: "fixture:colors",
        title: "Colors (#145)",
        rows: ["5h 53%", "7d 88%", "1mo 20%"],
        keyValues: [
            { label: "5h", value: "53%", progress: 0.53, progressGradient: ramp, valueColor: "#eab308", valueRole: "caution" },
            { label: "7d", value: "88%", progress: 0.88, progressGradient: ramp, valueColor: "#f97316", valueRole: "warning" },
            { label: "1mo", value: "20%", progress: 0.2, progressGradient: ramp, valueColor: "#22c55e", valueRole: "success" },
            { label: "custom", value: "#7aa2f7", labelColor: "#bb9af7", valueColor: "#7aa2f7" },
            { label: "invalid", value: "role", progress: 0.4, valueColor: "#xyz", progressGradient: ["#00ff00"], valueRole: "error" },
        ],
    });
    registerSidebarPanel(pi, {
        id: "fixture:plain",
        title: "Plain rows (#145)",
        rows: [{ text: "exact #2ac3de", color: "#2ac3de" }, { text: "role warning", role: "warning" }, { text: "invalid color, role", color: "nope", role: "success" }],
    });
}
