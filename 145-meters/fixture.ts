// Fixture for the #145 meter-shape PR: one contributed panel, each shape next to the plain meter.
import { registerSidebarPanel } from "/home/bromoket/GitHub/pi-atelier/extensions/index.ts";

export default function fixture(pi: any) {
    const ramp = ["#22c55e", "#eab308", "#ef4444"];
    const g = { progressGradient: ramp };
    registerSidebarPanel(pi, {
        id: "fixture:meters",
        title: "Meter shapes (#145)",
        rows: ["fallback"],
        keyValues: [
            { label: "plain", value: "53%", progress: 0.53, ...g },
            { label: "half", value: "53%", progress: 0.53, progressShape: "half", ...g },
            { label: "ghost", value: "53%", progress: 0.53, progressTrack: "ghost", ...g },
            { label: "half+ghost", value: "53%", progress: 0.53, progressShape: "half", progressTrack: "ghost", ...g },
            { label: "cap 30|60", value: "30%", progress: 0.3, progressMarker: 0.6, progressShape: "half", progressTrack: "ghost", ...g },
            { label: "cap 70|40", value: "70%", progress: 0.7, progressMarker: 0.4, progressShape: "half", progressTrack: "ghost", ...g },
            { label: "lit 30|60", value: "30%", progress: 0.3, progressMarker: 0.6, progressMarkerStyle: "lit", progressShape: "half", progressTrack: "ghost", ...g },
            { label: "lit 70|40", value: "70%", progress: 0.7, progressMarker: 0.4, progressMarkerStyle: "lit", progressShape: "half", progressTrack: "ghost", ...g },
            { label: "tick 30|60", value: "30%", progress: 0.3, progressMarker: 0.6 },
            { label: "invalid", value: "40%", progress: 0.4, progressShape: "round", progressTrack: "ghost", progressMarker: 2 },
        ],
    });
}
