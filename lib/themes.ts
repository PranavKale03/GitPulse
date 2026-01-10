
export interface Theme {
    name: string;
    bg: string;
    borderColor: string;
    titleColor: string;
    textColor: string;
    accentColor: string;
    iconColor: string;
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
};

export function getTheme(name: string = "dark", overrides: any = {}): Theme {
    const baseTheme = themes[name] || themes.dark;

    return {
        ...baseTheme,
        bg: overrides.bg ? `#${overrides.bg}` : baseTheme.bg,
        borderColor: overrides.border ? `#${overrides.border}` : baseTheme.borderColor,
        titleColor: overrides.title ? `#${overrides.title}` : baseTheme.titleColor,
        textColor: overrides.text ? `#${overrides.text}` : baseTheme.textColor,
        accentColor: overrides.accent ? `#${overrides.accent}` : baseTheme.accentColor,
        iconColor: overrides.icon ? `#${overrides.icon}` : baseTheme.iconColor,
    };
}
