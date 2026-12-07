// חלק ד - הגינה שלי
let plant;
let log;
let day;

function createPlant(choice) {
  // if: 1 חמניה, 2 עגבנייה, כל השאר גזר (return בתוך כל תנאי)
  // name, emoji, height, goal, health, maxHealth, power, fertilizer - אלה המאפיינים של האובייקט
if (choice === 1) {
    return {
      name: "חמניה",
      emoji: "🌻",
      height: 0,
      goal: 100,
      health: 120,
      maxHealth: 120,
      power: 10,
      fertilizer: 2
    };
  }
  if (choice === 2) {
    return {
      name: "עגבנייה",
      emoji: "🍅",
      height: 0,
      goal: 100,
      health: 90,
      maxHealth: 90,
      power: 14,
      fertilizer: 2
    };
  }
  return {
    name: "גזר",
    emoji: "🥕",
    height: 0,
    goal: 100,
    health: 100,
    maxHealth: 100,
    power: 12,
    fertilizer: 2
  };
}
function progressBar(value, max, color) {
  const percent = Math.round(Math.min(value, max) / max * 100);
  return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
    <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
  </div>`;
}
function plantCard(p) {
  // HTML: מחזירה מחרוזת של כרטיס עם אימוג'י, שם, שני פסים והמספרים
  return `<div style="border:2px solid #333;border-radius:12px;padding:12px;width:250px;margin:0 auto;background:#fff">
    <div style="font-size:48px;line-height:1.1">${p.emoji}</div>
    <b>${p.name}</b>
    ${progressBar(p.height, p.goal, "#2e9e5b")}
    <div dir="ltr">📏 ${p.height} / ${p.goal} ס״מ</div>
    ${progressBar(p.health, p.maxHealth, "#e0a030")}
    <div dir="ltr">💚 ${p.health} / ${p.maxHealth}</div>
  </div>`
}

function startGame() {
  plant = createPlant(Math.floor(Math.random() * 3) + 1);
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

const roll = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function water(p) {
  const growth = roll(p.power - 3, p.power + 3);
  const prevHeight = p.height;
  p.height = Math.min(p.goal, p.height + growth);
  const actualGrowth = p.height - prevHeight;
  return `💧 ${p.emoji} ${p.name}: השקיה, הצמח גבה ב-${actualGrowth} ס״מ`;
}

function sun(p) {
  if (Math.random() < 0.3) {
    return `☁️ ${p.emoji} ${p.name}: ענן כיסה את השמש, הצמח לא גבה היום`;
  }
  const growth = roll(p.power + 5, p.power * 2);
  const prevHeight = p.height;
  p.height = Math.min(p.goal, p.height + growth);
  const actualGrowth = p.height - prevHeight;
  return `☀️ ${p.emoji} ${p.name}: יום שמשי, הצמח גבה ב-${actualGrowth} ס״מ!`;
}

function fertilize(p, amount = 30) {
  if (p.fertilizer === 0) {
    return `🧪 ${p.emoji} ${p.name}: נגמר הדשן!`;
  }
  p.fertilizer -= 1;
  const prevHealth = p.health;
  p.health = Math.min(p.maxHealth, p.health + amount);
  const healed = p.health - prevHealth;
  return `🧪 ${p.emoji} ${p.name}: דישון, הבריאות עלתה ב-${healed} נקודות`;
}

function heatWave(p) {
  const damage = roll(10, 18);
  p.health = Math.max(0, p.health - damage);
  return `🔥 גל חום פגע בצמח: ירדו ${damage} נקודות בריאות`;
}

function caterpillars(p) {
  const damage = roll(12, 22);
  p.health = Math.max(0, p.health - damage);
  return `🐛 זחלים אכלו מהעלים: ${damage} נקודות בריאות`;
}
function nextDay(careAction) {
  if (getResult() !== null) {
    return;
  }
  log = careAction(plant);
  if (plant.height < plant.goal) {
    const problem = Math.random() < 0.7 ? caterpillars : heatWave;
    log = log + "<br>" + problem(plant);
  }
  day += 1;
  render();
}

function getResult() {
  if (plant.height >= plant.goal) {
    return "grown";
  }
  if (plant.health <= 0) {
    return "wilted";
  }
  return null;
}

function render() {
  const result = getResult();
  let title = `יום ${day}`;
  let controls = `<button onclick="nextDay(water)">💧 השקיה</button>
    <button onclick="nextDay(sun)">☀️ שמש</button>
    <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>`;

  if (result === "grown") {
    title = `${plant.emoji} הצמח גדל! כל הכבוד`;
    controls = `<button onclick="startGame()">🔄 משחק חדש</button>`;
  } else if (result === "wilted") {
    title = `🥀 הצמח נבל`;
    controls = `<button onclick="startGame()">🔄 משחק חדש</button>`;
  }

  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    <h2>${title}</h2>
    ${plantCard(plant)}
    <p style="min-height:50px">${log}</p>
    <div>${controls}</div>
  </div>`;
}
startGame();