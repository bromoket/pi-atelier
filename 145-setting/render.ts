// Synthetic render: the real renderSidebarLines from this checkout, Context panel only, at three levels,
// classic vs gradient meters. Roles are painted with fixed approximations of a dark theme.
import { DEFAULT_CONFIG } from "/home/bromoket/GitHub/pi-atelier/src/config.ts";
import { buildSidebarSnapshot, renderSidebarLines } from "/home/bromoket/GitHub/pi-atelier/src/sidebar.ts";
import { createInertAtelierState } from "/home/bromoket/GitHub/pi-atelier/src/state.ts";
import { EMPTY_RUN_ACTIVITY } from "/home/bromoket/GitHub/pi-atelier/src/run-activity.ts";

const noColor = process.argv[2] === "nocolor";
const rgb: Record<string, [number, number, number]> = {
    accent: [138, 190, 183], muted: [128, 128, 128], dim: [102, 102, 102], text: [220, 220, 220],
    success: [181, 189, 104], warning: [240, 198, 116], error: [204, 102, 102], border: [95, 135, 255],
    borderAccent: [0, 215, 255], borderMuted: [80, 80, 80],
};
const theme = {
    name: noColor ? undefined : "dark",
    fg: (role: string, text: string) => {
        // Like Pi under NO_COLOR: no colors, but dim/muted text is still dimmed (SGR 2).
        if (noColor) return role === "dim" || role === "muted" ? `\u001b[2m${text}\u001b[22m` : text;
        const c = rgb[role] ?? rgb.text!;
        return `\u001b[38;2;${c[0]};${c[1]};${c[2]}m${text}\u001b[39m`;
    },
    bold: (text: string) => `\u001b[1m${text}\u001b[22m`,
};
const only = (meters: "classic" | "gradient") => ({
    ...DEFAULT_CONFIG,
    sidebarMeters: meters,
    sidebarPanelLayout: DEFAULT_CONFIG.sidebarPanelLayout.map((e) => ({ ...e, visible: e.id === "context" })),
});
const out: string[] = [];
for (const meters of ["classic", "gradient"] as const) {
    out.push(`  sidebarMeters: "${meters}"`);
    for (const [tokens, percent] of [[21_000, 8.1], [143_000, 55], [239_000, 92]] as const) {
        const state = createInertAtelierState(true);
        state.metrics = { ...state.metrics, contextTokens: tokens, contextWindow: 260_000, contextPercent: percent };
        const snap = buildSidebarSnapshot({ state, sessionName: "s", activeToolCount: 1, availableToolCount: 1, runActivity: EMPTY_RUN_ACTIVITY });
        const lines = renderSidebarLines(snap, only(meters), theme as never, 44, 5, { colorEnabled: !noColor, now: 0 });
        out.push(...lines.filter((l) => l.replace(/\u001b\[[0-9;]*m/g, "").trim()).slice(0, 3));
    }
    out.push("");
}
process.stdout.write(`\u001b[2J\u001b[H${out.join("\n")}\n`);
