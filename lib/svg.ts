import type { Theme } from "./themes";
import type { Trophy } from "./trophies";
import { clip, designs, esc, num, type StatsData, type StreakData, type TrophyData } from "./designs.ts";

// Grows with the name; GitHub allows up to 39 characters.
function pill(user: string, theme: Theme) {
  const name = user.length > 26 ? 26 : user.length;
  const width = Math.max(100, name * 7 + 22);
  return `<g transform="translate(${395 - width}, 16)">
        <rect x="0" y="0" width="${width}" height="24" rx="12" fill="none" stroke="${theme.borderColor}" />
        <text x="${width / 2}" y="16.5" text-anchor="middle" font-size="12" fill="${theme.textColor}" font-family="Segoe UI, Ubuntu, Sans-Serif">${clip(user, 26)}</text>
    </g>`;
}

export function generateStatsSVG(data: StatsData, theme: Theme) {
  if (theme.design) return designs[theme.design].stats(data, theme);
  const total = num(data.total);
  const year = data.days.slice(-365);
  const active = year.filter((d) => d.count > 0).length;
  const share = ((active / Math.max(1, year.length)) * 100).toFixed(1);

  return `
  <svg width="420" height="190" viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: 500 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.titleColor}; animation: fadein 0.5s ease-in-out forwards; }
      .stat-label { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.textColor}; }
      .stat-value { font: 700 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.accentColor}; }
      .bg { fill: ${theme.bg}; stroke: ${theme.borderColor}; stroke-width: 1px; rx: 12px; }
      
      @keyframes fadein { from { opacity: 0; } to { opacity: 1; } }
      .icon { fill: ${theme.iconColor}; }
    </style>
    
    <defs>
      <linearGradient id="gradient" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="${theme.bg}" />
        <stop offset="100%" stop-color="${theme.bg}" stop-opacity="0.9" />
      </linearGradient>
    </defs>

    <rect width="418" height="188" x="1" y="1" class="bg"/>
    
    <g transform="translate(25, 35)">
      <text x="0" y="0" class="header">Github Stats</text>
    </g>

    ${pill(data.user, theme)}

    <line x1="0" y1="55" x2="420" y2="55" stroke="${theme.borderColor}" opacity="0.4"/>

    <g transform="translate(0, 85)">
      <!-- Repos -->
      <g transform="translate(25, 0)">
         <path class="icon" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
         <text x="25" y="10" class="stat-label">Total Repos:</text>
         <text x="120" y="10" class="stat-value">${num(data.repos)}</text>
      </g>
      
      <!-- Stars -->
      <g transform="translate(25, 30)">
         <path class="icon" d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/>
         <text x="25" y="10" class="stat-label">Total Stars:</text>
         <text x="120" y="10" class="stat-value">${num(data.stars)}</text>
      </g>
      
      <!-- Followers -->
       <g transform="translate(25, 60)">
         <path class="icon" d="M10.561 8.073a6.005 6.005 0 013.432 5.142.75.75 0 11-1.498.07 4.5 4.5 0 00-8.99 0 .75.75 0 01-1.498-.07 6.004 6.004 0 013.431-5.142 3.999 3.999 0 115.123 0zM10.5 5a2.5 2.5 0 10-5 0 2.5 2.5 0 005 0z"/>
         <text x="25" y="10" class="stat-label">Followers:</text>
         <text x="120" y="10" class="stat-value">${num(data.followers)}</text>
      </g>
    </g>
    
    <!-- The ring is the share of days in the last year with a contribution -->
    <g transform="translate(305, 104)" text-anchor="middle">
       <circle r="33" stroke="${theme.borderColor}" stroke-width="4" fill="none" opacity="0.5"/>
       ${active ? `<circle r="33" pathLength="100" stroke="${theme.accentColor}" stroke-width="4" fill="none" stroke-dasharray="${share} 100" transform="rotate(-90)"/>` : ""}
       <text y="${total.length > 5 ? 5 : 6}" class="stat-value" style="font-size:${total.length > 5 ? 14 : 18}px">${total}</text>
       <text y="54" class="stat-label">contributions in the last year</text>
       <text y="71" class="stat-label" style="font-size:11px">${active ? `on ${active} ${active === 1 ? "day" : "different days"}` : "Your first one starts the ring"}</text>
    </g>
  </svg>
  `;
}

export function generateStreakSVG(data: StreakData, theme: Theme) {
  if (theme.design) return designs[theme.design].streak(data, theme);
  const streak = num(data.streak);
  const x = Math.max(70, streak.length * 33 + 14);
  return `
  <svg width="420" height="190" viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: 500 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.titleColor}; }
      .streak-count { font: 700 56px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.accentColor}; animation: pulse 2s infinite; }
      .label { font: 400 14px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.textColor}; }
      .bg { fill: ${theme.bg}; stroke: ${theme.borderColor}; stroke-width: 1px; rx: 12px; }
      
      @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.8; } 100% { opacity: 1; } }
    </style>
    <rect width="418" height="188" x="1" y="1" class="bg"/>
    <text x="25" y="35" class="header">Streak Stats</text>

    ${pill(data.user, theme)}

    <line x1="0" y1="55" x2="420" y2="55" stroke="${theme.borderColor}" opacity="0.4"/>
    
    <g transform="translate(25, 130)">
      <g transform="translate(0, 0)">
       <text x="0" y="0" class="streak-count">${streak}</text>
      </g>
      <g transform="translate(0, -10)">
        <text x="${x}" y="-15" class="label">${data.streak ? "Current Streak" : "No current streak"}</text>
        <text x="${x}" y="5" class="label">${data.streak ? (data.streak === 1 ? "day so far!" : "days continuously!") : "Contribute today to start one"}</text>
      </g>
    </g>
    
    <text x="320" y="130" font-size="64"${data.streak ? "" : ' opacity="0.3"'}>🔥</text>
  </svg>
  `;
}

export function generateTrophiesSVG(data: TrophyData, theme: Theme) {
  if (theme.design) return designs[theme.design].trophies(data, theme);
  const trophies: Trophy[] = data.trophies.filter((t) => t.value >= t.at);
  const width = 420;
  const trophyHeight = 80;
  const cols = 3;
  const rows = Math.ceil(trophies.length / cols);
  const height = Math.max(190, rows * trophyHeight + 80);

  const trophyElements = trophies
    .map((trophy, i) => {
      const cellWidth = 120;
      const cellHeight = 80;
      const x = (i % cols) * cellWidth + 30;
      const y = Math.floor(i / cols) * cellHeight + 70;
      const cx = cellWidth / 2;

      return `
      <g transform="translate(${x}, ${y})">
        <text
          x="${cx}"
          y="22"
          font-size="26"
          text-anchor="middle"
          dominant-baseline="middle"
        >
          ${trophy.icon}
        </text>

        <text
          x="${cx}"
          y="50"
          class="stat-label"
          style="font-weight:bold"
          text-anchor="middle"
        >
          ${trophy.name}
        </text>

        <text
          x="${cx}"
          y="68"
          class="stat-label"
          font-size="11"
          text-anchor="middle"
        >
          ${trophy.description}
        </text>
      </g>
    `;
    })
    .join("");

  return `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: 500 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${
        theme.titleColor
      }; }
      .stat-label { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${
        theme.textColor
      }; }
      .bg { fill: ${theme.bg}; stroke: ${
    theme.borderColor
  }; stroke-width: 1px; rx: 12px; }
    </style>
    <rect width="${width - 2}" height="${height - 2}" x="1" y="1" class="bg"/>
    <text x="25" y="35" class="header">Trophies</text>
    
    ${pill(data.user, theme)}

    <line x1="0" y1="55" x2="420" y2="55" stroke="${
      theme.borderColor
    }" opacity="0.4"/>
    ${trophyElements || `<text x="210" y="112" text-anchor="middle" class="stat-label" style="font-weight:bold">No trophies yet</text>
    <text x="210" y="134" text-anchor="middle" class="stat-label">Your first is 1 star, 100 commits or 10 followers away.</text>`}
  </svg>
  `;
}

export function generateErrorSVG(message: string) {
  return `
  <svg width="420" height="100" viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
     <rect width="100%" height="100%" rx="12" fill="#0d1117" stroke="#dc2626" />
     <text x="20" y="40" font-family="sans-serif" fill="#f85149" font-weight="bold">GitPulse Error</text>
     <text x="20" y="70" font-family="sans-serif" fill="#8b949e" font-size="12">${esc(message)}</text>
  </svg>
  `;
}
