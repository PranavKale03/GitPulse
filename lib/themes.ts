import type { DesignName } from "./designs";
export interface Theme {
    name: string;
    bg: string;
    borderColor: string;
    titleColor: string;
    textColor: string;
    accentColor: string;
    iconColor: string;
    /** Draws the cards with a layout from lib/designs.ts instead of the classic one. */
    design?: DesignName;
}

export const themes: Record<string, Theme> = {
    dark: {
        name: "dark",
        bg: "#0d1117",
        borderColor: "#30363d",
        titleColor: "#58a6ff",
        textColor: "#8b949e",
        accentColor: "#3fb950",
        iconColor: "#8b949e",
    },
    light: {
        name: "light",
        bg: "#ffffff",
        borderColor: "#e1e4e8",
        titleColor: "#0969da",
        textColor: "#24292f",
        accentColor: "#2da44e",
        iconColor: "#57606a",
    },
    neon: {
        name: "neon",
        bg: "#000000",
        borderColor: "#2563eb",
        titleColor: "#2563eb",
        textColor: "#ededed",
        accentColor: "#9333ea",
        iconColor: "#2563eb",
    },
    route: {
        name: "route",
        design: "route",
        bg: "#f3f5f6",
        borderColor: "#d2d9de",
        titleColor: "#11161d",
        textColor: "#4b5661",
        accentColor: "#e8461e",
        iconColor: "#11161d",
    },
    skyline: {
        name: "skyline",
        design: "skyline",
        bg: "#10151f",
        borderColor: "#2b3547",
        titleColor: "#f4f6fb",
        textColor: "#a3afc4",
        accentColor: "#ffb84d",
        iconColor: "#465775",
    },
    ledger: {
        name: "ledger",
        design: "ledger",
        bg: "#fbfdfb",
        borderColor: "#bccfc3",
        titleColor: "#143626",
        textColor: "#486355",
        accentColor: "#0b6b3a",
        iconColor: "#143626",
    },
    blueprint: {
        name: "blueprint",
        design: "blueprint",
        bg: "#17479e",
        borderColor: "#6f94d3",
        titleColor: "#ffffff",
        textColor: "#cddcf7",
        accentColor: "#ffffff",
        iconColor: "#ffffff",
    },
};

export function getTheme(name: string = "dark", overrides: any = {}): Theme {
    const baseTheme = Object.hasOwn(themes, name) ? themes[name] : themes.dark;
    // Colours come from the address, so only plain hex may reach the SVG.
    const hex = (value: unknown, fallback: string) =>
        /^([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(String(value)) ? `#${value}` : fallback;

    return {
        ...baseTheme,
        bg: hex(overrides.bg, baseTheme.bg),
        borderColor: hex(overrides.border, baseTheme.borderColor),
        titleColor: hex(overrides.title, baseTheme.titleColor),
        textColor: hex(overrides.text, baseTheme.textColor),
        accentColor: hex(overrides.accent, baseTheme.accentColor),
        iconColor: hex(overrides.icon, baseTheme.iconColor),
    };
}
