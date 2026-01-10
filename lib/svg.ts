
import { Theme } from "./themes";

export function generateStatsSVG(data: any, theme: Theme) {
  const { login, public_repos, followers, following, created_at, stars, commits } = data;

  return `
  <svg width="420" height="160" viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.titleColor}; animation: fadein 0.5s ease-in-out forwards; }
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

    <rect width="418" height="158" x="1" y="1" class="bg"/>
    
    <g transform="translate(25, 35)">
      <text x="0" y="0" class="header">${login}'s GitHub Stats</text>
    </g>

    <g transform="translate(0, 55)">
      <!-- Repos -->
      <g transform="translate(25, 0)">
         <path class="icon" d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
         <text x="25" y="10" class="stat-label">Total Repos:</text>
         <text x="120" y="10" class="stat-value">${public_repos}</text>
      </g>
      
      <!-- Stars -->
      <g transform="translate(25, 30)">
         <path class="icon" d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/>
         <text x="25" y="10" class="stat-label">Total Stars:</text>
         <text x="120" y="10" class="stat-value">${stars}</text>
      </g>
      
      <!-- Commits -->
       <g transform="translate(25, 60)">
         <path class="icon" d="M10.5 7.75a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zm1.43.75a4.002 4.002 0 01-7.86 0H.75a.75.75 0 110-1.5h3.32a4.001 4.001 0 017.86 0h3.32a.75.75 0 110 1.5h-3.32z"/>
         <text x="25" y="10" class="stat-label">Total Commits:</text>
         <text x="120" y="10" class="stat-value">${commits}</text>
      </g>
    </g>
    
    <!-- Right side summary -->
    <g transform="translate(260, 55)">
       <circle cx="50" cy="40" r="35" stroke="${theme.borderColor}" stroke-width="4" fill="none" opacity="0.2"/>
       <circle cx="50" cy="40" r="35" stroke="${theme.accentColor}" stroke-width="4" fill="none" stroke-dasharray="220" stroke-dashoffset="60" transform="rotate(-90 50 40)"/>
       <text x="50" y="45" text-anchor="middle" class="stat-value" font-size="20">A++</text>
    </g>
  </svg>
  `;
}

export function generateStreakSVG(streak: number, username: string, theme: Theme) {
  return `
  <svg width="420" height="160" viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.titleColor}; }
      .streak-count { font: 700 48px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.accentColor}; animation: pulse 2s infinite; }
      .label { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.textColor}; }
      .bg { fill: ${theme.bg}; stroke: ${theme.borderColor}; stroke-width: 1px; rx: 12px; }
      
      @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.8; } 100% { opacity: 1; } }
    </style>
    <rect width="418" height="158" x="1" y="1" class="bg"/>
    <text x="25" y="35" class="header">${username}'s Streak</text>
    
    <g transform="translate(25, 90)">
       <text x="0" y="0" class="streak-count">${streak}</text>
       <text x="80" y="-15" class="label">Current Streak</text>
       <text x="80" y="5" class="label">days continuously!</text>
    </g>
    
    <text x="340" y="110" font-size="64">🔥</text>
  </svg>
  `;
}

export function generateTrophiesSVG(trophies: any[], username: string, theme: Theme = {
  name: 'dark',
  bg: '#0d1117',
  borderColor: '#30363d',
  titleColor: '#58a6ff',
  textColor: '#8b949e',
  accentColor: '#3fb950',
  iconColor: '#8b949e'
}) {
  // Keep trophies simple for now, maybe update layout later
  // Using simple compatibility mode
  const width = 420;
  const trophyHeight = 80;
  const cols = 3;
  const rows = Math.ceil(trophies.length / cols);
  const height = Math.max(160, rows * trophyHeight + 60);

  const trophyElements = trophies.map((trophy, i) => {
    const x = (i % cols) * 120 + 30;
    const y = Math.floor(i / cols) * 80 + 50;
    return `
      <g transform="translate(${x}, ${y})">
        <text x="30" y="25" font-size="24">${trophy.icon}</text>
        <text x="30" y="45" class="stat-label" style="font-weight:bold" text-anchor="middle">${trophy.name}</text>
        <text x="30" y="60" class="stat-label" font-size="10" text-anchor="middle">${trophy.description}</text>
      </g>
    `;
  }).join('');

  return `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: 600 18px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.titleColor}; }
      .stat-label { font: 400 12px 'Segoe UI', Ubuntu, Sans-Serif; fill: ${theme.textColor}; }
      .bg { fill: ${theme.bg}; stroke: ${theme.borderColor}; stroke-width: 1px; rx: 12px; }
    </style>
    <rect width="${width - 2}" height="${height - 2}" x="1" y="1" class="bg"/>
    <text x="25" y="30" class="header">${username}'s Trophies</text>
    ${trophyElements}
  </svg>
  `;
}

export function generateErrorSVG(message: string) {
  return `
  <svg width="420" height="100" viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
     <rect width="100%" height="100%" rx="12" fill="#0d1117" stroke="#dc2626" />
     <text x="20" y="40" font-family="sans-serif" fill="#f85149" font-weight="bold">GitPulse Error</text>
     <text x="20" y="70" font-family="sans-serif" fill="#8b949e" font-size="12">${message}</text>
  </svg>
  `;
}
