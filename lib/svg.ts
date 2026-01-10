
export function generateStatsSVG(data: any) {
  const { login, public_repos, followers, following, created_at } = data;

  return `
  <svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: bold 20px sans-serif; fill: #58a6ff; }
      .stat-label { font: 14px sans-serif; fill: #8b949e; }
      .stat-value { font: bold 14px sans-serif; fill: #c9d1d9; }
      .bg { fill: #0d1117; stroke: #30363d; stroke-width: 1px; }
    </style>
    <rect width="100%" height="100%" rx="10" class="bg"/>
    <text x="25" y="45" class="header">${login}'s GitHub Stats</text>
    
    <g transform="translate(25, 80)">
      <text x="0" y="0" class="stat-label">Repositories:</text>
      <text x="120" y="0" class="stat-value">${public_repos}</text>
      
      <text x="0" y="30" class="stat-label">Followers:</text>
      <text x="120" y="30" class="stat-value">${followers}</text>
      
      <text x="0" y="60" class="stat-label">Following:</text>
      <text x="120" y="60" class="stat-value">${following}</text>
      
      <text x="0" y="90" class="stat-label">Joined:</text>
      <text x="120" y="90" class="stat-value">${new Date(created_at).toLocaleDateString()}</text>
    </g>
  </svg>
  `;
}

export function generateStreakSVG(streak: number, username: string) {
  return `
  <svg width="400" height="150" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: bold 18px sans-serif; fill: #58a6ff; }
      .streak-count { font: bold 40px sans-serif; fill: #3fb950; }
      .label { font: 14px sans-serif; fill: #8b949e; }
      .bg { fill: #0d1117; stroke: #30363d; stroke-width: 1px; }
    </style>
    <rect width="100%" height="100%" rx="10" class="bg"/>
    <text x="25" y="40" class="header">${username}'s Streak</text>
    
    <g transform="translate(25, 100)">
       <text x="0" y="0" class="streak-count">${streak}</text>
       <text x="60" y="-10" class="label">Current Streak</text>
       <text x="60" y="10" class="label">days continuously!</text>
    </g>
    
    <text x="350" y="40" font-size="24">🔥</text>
  </svg>
  `;
}

export function generateTrophiesSVG(trophies: any[], username: string) {
  const trophyWidth = 100;
  const trophyHeight = 80;
  const cols = 3;
  const rows = Math.ceil(trophies.length / cols);

  const height = Math.max(150, rows * trophyHeight + 60);

  const trophyElements = trophies.map((trophy, i) => {
    const x = (i % cols) * 120 + 30;
    const y = Math.floor(i / cols) * 80 + 50;
    return `
      <g transform="translate(${x}, ${y})">
        <text x="30" y="25" font-size="24">${trophy.icon}</text>
        <text x="30" y="45" class="trophy-name" text-anchor="middle">${trophy.name}</text>
        <text x="30" y="60" class="trophy-desc" text-anchor="middle">${trophy.description}</text>
      </g>
    `;
  }).join('');

  return `
  <svg width="400" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <style>
      .header { font: bold 18px sans-serif; fill: #58a6ff; }
      .trophy-name { font: bold 12px sans-serif; fill: #c9d1d9; }
      .trophy-desc { font: 10px sans-serif; fill: #8b949e; }
      .bg { fill: #0d1117; stroke: #30363d; stroke-width: 1px; }
    </style>
    <rect width="100%" height="100%" rx="10" class="bg"/>
    <text x="25" y="30" class="header">${username}'s Trophies</text>
    
    ${trophyElements}
  </svg>
  `;
}
