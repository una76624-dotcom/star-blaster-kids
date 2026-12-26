// =========================================================================
// 🌟 星際特攻隊：雙人鑰匙武器大亂鬥（單人闖關 ＋ 雙手機/iPad 即時競技）
// 武器資料（25 種槍 ＋ 25 種刀）與造型繪製引擎定義於 weapons.js
// =========================================================================

// -------------------- 2. 六大主題場地資料（全部加入會動的動態障礙物！） --------------------
const MAPS = [
  {
    id: "meadow",
    name: "陽光大草原",
    icon: "🌳",
    desc: "綠草花地＋會滑動的巡邏木箱掩體，跑位超有趣！",
    cardBg: "linear-gradient(135deg, #2ecc71, #1e8449)",
    floorColor: "#388e3c",
    gridColor: "rgba(255, 255, 255, 0.08)",
    obstacleColor: "#a0683c",
    obstacleBorder: "#ffe082",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.25, y: 0.26, w: 92, h: 52, move: "horizontal", range: 130, speed: 1.3, phase: 0 },
      { x: 0.75, y: 0.74, w: 92, h: 52, move: "horizontal", range: 130, speed: 1.3, phase: Math.PI },
      { x: 0.22, y: 0.70, w: 72, h: 72, move: "static" },
      { x: 0.78, y: 0.30, w: 72, h: 72, move: "static" },
      { x: 0.50, y: 0.50, w: 84, h: 40, move: "orbit", range: 150, speed: 0.9, phase: 0 }
    ]
  },
  {
    id: "castle",
    name: "積木城堡",
    icon: "🏰",
    desc: "會上下開合的彩色積木城門，躲門後偷襲超刺激！",
    cardBg: "linear-gradient(135deg, #f39c12, #d35400)",
    floorColor: "#5c4d7d",
    gridColor: "rgba(255, 230, 180, 0.08)",
    obstacleColor: "#e67e22",
    obstacleBorder: "#ffd54f",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.32, y: 0.50, w: 46, h: 120, move: "vertical", range: 145, speed: 1.5, phase: 0 },
      { x: 0.68, y: 0.50, w: 46, h: 120, move: "vertical", range: 145, speed: 1.5, phase: Math.PI },
      { x: 0.50, y: 0.24, w: 145, h: 42, move: "horizontal", range: 120, speed: 1.1, phase: 0 },
      { x: 0.50, y: 0.76, w: 145, h: 42, move: "horizontal", range: 120, speed: 1.1, phase: Math.PI }
    ]
  },
  {
    id: "ice",
    name: "冰雪滑冰場",
    icon: "❄️",
    desc: "滑溜冰面＋到處滑行的發光巨冰塊，飄移對決超爽！",
    cardBg: "linear-gradient(135deg, #3498db, #1b4f72)",
    floorColor: "#2471a3",
    gridColor: "rgba(210, 245, 255, 0.14)",
    obstacleColor: "#85c1e9",
    obstacleBorder: "#ffffff",
    slippery: true,
    hasLava: false,
    obstacles: [
      { x: 0.50, y: 0.30, w: 86, h: 56, move: "horizontal", range: 230, speed: 1.7, phase: 0 },
      { x: 0.50, y: 0.70, w: 86, h: 56, move: "horizontal", range: 230, speed: 1.7, phase: Math.PI },
      { x: 0.50, y: 0.50, w: 66, h: 66, move: "orbit", range: 170, speed: 1.2, phase: 0 },
      { x: 0.50, y: 0.50, w: 66, h: 66, move: "orbit", range: 170, speed: 1.2, phase: Math.PI }
    ]
  },
  {
    id: "volcano",
    name: "熔岩火山口",
    icon: "🌋",
    desc: "發光岩漿池＋移動黑曜石護盾牆，邊閃邊打超刺激！",
    cardBg: "linear-gradient(135deg, #e74c3c, #7b241c)",
    floorColor: "#2c2228",
    gridColor: "rgba(255, 110, 64, 0.10)",
    obstacleColor: "#54414e",
    obstacleBorder: "#ff7043",
    slippery: false,
    hasLava: true,
    obstacles: [
      { x: 0.50, y: 0.50, w: 78, h: 48, move: "orbit", range: 195, speed: 1.15, phase: 0 },
      { x: 0.50, y: 0.50, w: 78, h: 48, move: "orbit", range: 195, speed: 1.15, phase: Math.PI },
      { x: 0.22, y: 0.50, w: 50, h: 105, move: "vertical", range: 140, speed: 1.4, phase: 0 },
      { x: 0.78, y: 0.50, w: 50, h: 105, move: "vertical", range: 140, speed: 1.4, phase: Math.PI }
    ]
  },
  {
    id: "space",
    name: "星際太空站",
    icon: "🚀",
    desc: "繞行公轉的科幻衛星掩體＋自動開合雷射貨櫃！",
    cardBg: "linear-gradient(135deg, #6c5ce7, #192a56)",
    floorColor: "#141a33",
    gridColor: "rgba(77, 238, 234, 0.12)",
    obstacleColor: "#2d3a6e",
    obstacleBorder: "#4deeea",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.50, y: 0.50, w: 70, h: 70, move: "orbit", range: 175, speed: 1.0, phase: 0 },
      { x: 0.50, y: 0.50, w: 70, h: 70, move: "orbit", range: 175, speed: 1.0, phase: Math.PI * 0.66 },
      { x: 0.50, y: 0.50, w: 70, h: 70, move: "orbit", range: 175, speed: 1.0, phase: Math.PI * 1.33 },
      { x: 0.50, y: 0.20, w: 120, h: 38, move: "horizontal", range: 180, speed: 1.5, phase: 0 },
      { x: 0.50, y: 0.80, w: 120, h: 38, move: "horizontal", range: 180, speed: 1.5, phase: Math.PI }
    ]
  },
  {
    id: "candy",
    name: "糖果樂園",
    icon: "🍬",
    desc: "餅乾地板＋會左右彈跳滑動的巨型彩色棒棒糖！",
    cardBg: "linear-gradient(135deg, #ff7eb3, #8e44ad)",
    floorColor: "#6c3461",
    gridColor: "rgba(255, 215, 240, 0.12)",
    obstacleColor: "#ff85b3",
    obstacleBorder: "#fff0f6",
    slippery: false,
    hasLava: false,
    obstacles: [
      { x: 0.30, y: 0.32, w: 76, h: 76, move: "horizontal", range: 140, speed: 1.4, phase: 0 },
      { x: 0.70, y: 0.68, w: 76, h: 76, move: "horizontal", range: 140, speed: 1.4, phase: Math.PI },
      { x: 0.28, y: 0.68, w: 72, h: 72, move: "vertical", range: 120, speed: 1.3, phase: 0.5 },
      { x: 0.72, y: 0.32, w: 72, h: 72, move: "vertical", range: 120, speed: 1.3, phase: 3.6 }
    ]
  }
];

// -------------------- 3. 音效合成器 --------------------
const SoundFX = {
  ctx: null,
  enabled: true,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  },

  playTone(freqStart, freqEnd, duration, type = "sine", volume = 0.12) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },

  shoot() { this.playTone(620, 220, 0.09, "triangle", 0.11); },
  shotgun() { this.playTone(320, 90, 0.16, "sawtooth", 0.12); },
  laser() { this.playTone(1100, 380, 0.12, "square", 0.08); },
  rocket() { this.playTone(260, 80, 0.22, "sawtooth", 0.14); },
  slash() { this.playTone(520, 140, 0.11, "sine", 0.13); },
  deflect() { this.playTone(900, 1450, 0.10, "triangle", 0.14); },
  hit() { this.playTone(280, 160, 0.06, "triangle", 0.08); },
  pop() { this.playTone(440, 880, 0.12, "sine", 0.13); },
  key() {
    this.playTone(880, 1320, 0.09, "sine", 0.14);
    setTimeout(() => this.playTone(1320, 1760, 0.12, "sine", 0.12), 70);
  },
  buy() {
    this.playTone(523, 784, 0.10, "triangle", 0.14);
    setTimeout(() => this.playTone(784, 1046, 0.16, "triangle", 0.14), 90);
  },
  dash() { this.playTone(300, 720, 0.11, "sine", 0.10); },
  hurt() { this.playTone(180, 90, 0.18, "sawtooth", 0.12); }
};

// -------------------- 3.5 Energy《星期五晚上》單一直接播放引擎（官方原曲綁定） --------------------
const ENERGY_VIDEO_ID = "btPv0-d3NbE"; // 相信音樂官方 Energy《星期五晚上》MV

const EnergyMusicPlayer = {
  ytPlayer: null,
  ready: false,
  isPlaying: false,
  pendingPlay: false,
  userPaused: false,

  // 初始化 YouTube 隱形背景原曲播放器
  initPlayer() {
    if (this.ytPlayer || !window.YT || !window.YT.Player) return;
    this.ytPlayer = new window.YT.Player("ytFridayPlayer", {
      height: "2",
      width: "2",
      videoId: ENERGY_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: ENERGY_VIDEO_ID,
        playsinline: 1, // 讓 iPhone / iPad 背景播歌不跳全螢幕
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          this.ready = true;
          this.ytPlayer.setVolume(80);
          if (this.pendingPlay) {
            this.pendingPlay = false;
            this.play();
          }
        },
        onStateChange: e => {
          if (e.data === 1) {
            this.isPlaying = true;
            this.updateUI();
          } else if (e.data === 2) {
            this.isPlaying = false;
            this.updateUI();
          } else if (e.data === 0 && this.ytPlayer) {
            this.ytPlayer.playVideo();
          }
        },
        onError: () => {
          this.isPlaying = false;
          this.updateUI();
          showBanner("🎵 網路較慢，再按一次播放《星期五晚上》試試看！", 2.5);
        }
      }
    });
  },

  // 一鍵直接播放 Energy《星期五晚上》
  play() {
    this.userPaused = false;
    if (!this.ytPlayer) this.initPlayer();
    if (this.ready && this.ytPlayer && typeof this.ytPlayer.playVideo === "function") {
      this.ytPlayer.unMute();
      this.ytPlayer.setVolume(80);
      this.ytPlayer.playVideo();
      this.isPlaying = true;
      this.updateUI();
    } else {
      this.pendingPlay = true;
      this.updateUI(true);
    }
  },

  // 暫停播放
  pause() {
    this.userPaused = true;
    this.pendingPlay = false;
    if (this.ready && this.ytPlayer && typeof this.ytPlayer.pauseVideo === "function") {
      this.ytPlayer.pauseVideo();
    }
    this.isPlaying = false;
    this.updateUI();
  },

  // 單一按鈕切換播放／暫停
  toggle() {
    if (this.isPlaying || this.pendingPlay) this.pause();
    else this.play();
  },

  updateUI(loading = false) {
    const btnLobby = document.getElementById("btnLobbyMusic");
    const btnHud = document.getElementById("btnMusicBox");
    if (btnLobby) {
      btnLobby.classList.toggle("playing", this.isPlaying);
      btnLobby.textContent = loading ? "⏳ 載入《星期五晚上》…" : (this.isPlaying ? "⏸️ 暫停《星期五晚上》" : "🎵 播放《星期五晚上》");
    }
    if (btnHud) {
      btnHud.classList.toggle("playing", this.isPlaying);
      btnHud.textContent = loading ? "⏳ 載入中…" : (this.isPlaying ? "⏸️ 暫停星期五晚上" : "🎵 播星期五晚上");
    }
  }
};

window.onYouTubeIframeAPIReady = function () {
  EnergyMusicPlayer.initPlayer();
};

// -------------------- 4. 玩家存檔狀態（localStorage） --------------------
const SAVE_KEY = "star_blaster_kids_save_v1";

let saveData = {
  level: 1, // 玩家冒險等級（越高等解鎖越強武器＋血量上限更高！）
  xp: 0,    // 目前經驗值
  keys: 0,  // 鑰匙必須靠打敗怪物獲得！
  unlockedGuns: ["water_pistol"],
  unlockedMelees: ["wood_sword"],
  equippedGun: "water_pistol",
  equippedMelee: "wood_sword",
  selectedMap: "meadow",
  bestScore: 0
};

// 計算升到下一級所需的經驗值（Lv.1 → Lv.15 流暢成長）
function getXpToNextLevel(lv) {
  return 75 + (lv - 1) * 45;
}

// 獲得經驗值並自動檢查升級
function gainXp(amount) {
  saveData.xp += amount;
  let leveledUp = false;
  while (saveData.xp >= getXpToNextLevel(saveData.level)) {
    saveData.xp -= getXpToNextLevel(saveData.level);
    saveData.level += 1;
    leveledUp = true;
  }
  persistSave();
  if (leveledUp) {
    SoundFX.buy();
    if (player) {
      player.maxHp = 100 + (saveData.level - 1) * 10;
      player.hp = player.maxHp; // 升級貼心自動補滿血！
      spawnBurst(player.x, player.y, "#e0aaff", 30, 260);
    }
    showBanner(`🎉 升級啦！達到 Lv.${saveData.level}！去武器店看新神武！`, 2.8);
  }
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      saveData = { ...saveData, ...JSON.parse(raw) };
      if (saveData.equippedGun === "bubble_gun") saveData.equippedGun = "water_pistol";
      if (!saveData.unlockedGuns.includes("water_pistol")) saveData.unlockedGuns.push("water_pistol");
    }
  } catch (e) {
    console.warn("讀取存檔失敗", e);
  }
}

function persistSave() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (e) {
    console.warn("寫入存檔失敗", e);
  }
}

function getGunById(id) { return GUN_WEAPONS.find(w => w.id === id) || GUN_WEAPONS[0]; }
function getMeleeById(id) { return MELEE_WEAPONS.find(w => w.id === id) || MELEE_WEAPONS[0]; }
function getEquippedGun() { return getGunById(saveData.equippedGun); }
function getEquippedMelee() { return getMeleeById(saveData.equippedMelee); }
function getMapById(id) { return MAPS.find(m => m.id === id) || MAPS[0]; }
function getSelectedMap() { return getMapById(activeMapId || saveData.selectedMap); }

// -------------------- 5. DOM 參照與畫布初始化 --------------------
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const WORLD_W = 1440;
const WORLD_H = 960;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const hudTop = document.getElementById("hudTop");
const hudBottom = document.getElementById("hudBottom");
const hpBarFill = document.getElementById("hpBarFill");
const hpText = document.getElementById("hpText");
const hudLevel = document.getElementById("hudLevel");
const hudXpFill = document.getElementById("hudXpFill");
const waveIcon = document.getElementById("waveIcon");
const waveText = document.getElementById("waveText");
const mapBadgeText = document.getElementById("mapBadgeText");
const hudKeys = document.getElementById("hudKeys");
const hudScore = document.getElementById("hudScore");
const scorePill = document.getElementById("scorePill");
const vsScoreBoard = document.getElementById("vsScoreBoard");
const vsP1Score = document.getElementById("vsP1Score");
const vsP2Score = document.getElementById("vsP2Score");
const vsTimerEl = document.getElementById("vsTimer");
const bossBarWrap = document.getElementById("bossBarWrap");
const bossNameEl = document.getElementById("bossName");
const bossHpFill = document.getElementById("bossHpFill");
const centerBanner = document.getElementById("centerBanner");
const dashBarFill = document.getElementById("dashBarFill");
const touchControls = document.getElementById("touchControls");

const slotGun = document.getElementById("slotGun");
const slotMelee = document.getElementById("slotMelee");
const slotGunIcon = document.getElementById("slotGunIcon");
const slotGunName = document.getElementById("slotGunName");
const slotMeleeIcon = document.getElementById("slotMeleeIcon");
const slotMeleeName = document.getElementById("slotMeleeName");

const lobbyOverlay = document.getElementById("lobbyOverlay");
const mpOverlay = document.getElementById("mpOverlay");
const shopOverlay = document.getElementById("shopOverlay");
const pauseOverlay = document.getElementById("pauseOverlay");
const gameOverOverlay = document.getElementById("gameOverOverlay");

// -------------------- 6. 遊戲與雙人連線核心狀態 --------------------
let gameState = "lobby"; // lobby | playing | paused | gameover
let gameMode = "solo";   // solo（單人闖關） | vs（雙人即時搶鑰匙大賽）
let activeMapId = "meadow";
let shopReturnState = "lobby";
let currentShopTab = "guns";

// 雙人連線狀態（WebSocket）
let ws = null;
let myRole = "solo"; // "solo" | "p1"（藍隊房主） | "p2"（粉隊挑戰者）
let currentRoomCode = "";
let netSyncAccum = 0;

// 雙人比賽狀態
let vsTimeLeft = 90;
let p1Score = 0;
let p2Score = 0;
let p2RemoteInput = { moveX: 0, moveY: 0, angle: Math.PI, firing: false, activeSlot: "gun", gunId: "water_pistol", meleeId: "wood_sword", dashReq: false };

// 實體清單
let player = null;     // 本機控制的英雄（單人為唯一英雄；雙人若為 p1 則是藍隊，若為 p2 則是粉隊）
let rival = null;      // 雙人模式中的對手英雄
let bullets = [];
let enemyBullets = [];
let enemies = [];
let pickups = [];
let particles = [];
let slashEffects = [];
let floatingTexts = [];
let activeObstacles = [];

// 單人波次與通用狀態
let wave = 1;
let enemiesToSpawn = 0;
let spawnTimer = 0;
let vsSpawnTimer = 0;
let vsKeyTimer = 0;
let score = 0;
let sessionKeys = 0;
let combo = 0;
let comboTimer = 0;
let screenShake = 0;
let bannerTimer = 0;
let starField = [];

const camera = { x: 0, y: 0 };

// 鍵盤、滑鼠與手機虛擬搖桿輸入狀態
const keysPressed = {};
const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, down: false };
const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
let touchEnabled = isTouchDevice;
const joyState = { active: false, id: null, dx: 0, dy: 0 };
let touchFiring = false;

// -------------------- 7. 介面渲染（大廳與商店） --------------------
function renderLobby() {
  document.getElementById("lobbyLevel").textContent = `Lv.${saveData.level}`;
  document.getElementById("lobbyKeys").textContent = saveData.keys;
  const gun = getEquippedGun();
  const melee = getEquippedMelee();
  document.getElementById("lobbyGun").textContent = `${gun.icon} ${gun.name}`;
  document.getElementById("lobbyMelee").textContent = `${melee.icon} ${melee.name}`;

  const mapGrid = document.getElementById("mapGrid");
  mapGrid.innerHTML = "";
  MAPS.forEach(map => {
    const isSelected = map.id === saveData.selectedMap;
    const card = document.createElement("button");
    card.className = `map-card ${isSelected ? "selected" : ""}`;
    card.style.background = map.cardBg;
    card.innerHTML = `
      <div class="map-card-top">
        <span class="map-card-title">${map.icon} ${map.name}</span>
        ${isSelected ? '<span class="map-check">已選擇</span>' : ""}
      </div>
      <div class="map-card-desc">${map.desc}</div>
    `;
    card.addEventListener("click", () => {
      SoundFX.pop();
      saveData.selectedMap = map.id;
      activeMapId = map.id;
      persistSave();
      buildMapObstacles();
      renderLobby();
    });
    mapGrid.appendChild(card);
  });
}

function renderShop() {
  document.getElementById("shopLevel").textContent = `Lv.${saveData.level}`;
  document.getElementById("shopKeys").textContent = saveData.keys;
  document.getElementById("tabGuns").classList.toggle("active", currentShopTab === "guns");
  document.getElementById("tabMelees").classList.toggle("active", currentShopTab === "melees");

  const isGunTab = currentShopTab === "guns";
  const list = isGunTab ? GUN_WEAPONS : MELEE_WEAPONS;
  const unlockedList = isGunTab ? saveData.unlockedGuns : saveData.unlockedMelees;
  const equippedId = isGunTab ? saveData.equippedGun : saveData.equippedMelee;

  const shopGrid = document.getElementById("shopGrid");
  shopGrid.innerHTML = "";

  list.forEach((item, index) => {
    const owned = unlockedList.includes(item.id);
    const equipped = equippedId === item.id;
    const levelMet = saveData.level >= (item.reqLevel || 1);
    const canAfford = saveData.keys >= item.cost && levelMet;

    const card = document.createElement("div");
    card.className = `weapon-item-card ${equipped ? "equipped" : ""}`;

    let btnHtml = "";
    if (equipped) btnHtml = `<button class="weapon-buy-btn btn-equipped" disabled>✅ 裝備中</button>`;
    else if (owned) btnHtml = `<button class="weapon-buy-btn btn-equip">⚡ 立即裝備</button>`;
    else if (!levelMet) btnHtml = `<button class="weapon-buy-btn btn-buy-key" disabled>🔒 需要 Lv.${item.reqLevel} 解鎖</button>`;
    else btnHtml = `<button class="weapon-buy-btn btn-buy-key" ${canAfford ? "" : "disabled"}>🔑 ${item.cost} 把鑰匙購買</button>`;

    card.innerHTML = `
      <div>
        <div class="weapon-head">
          <span class="weapon-big-icon">${item.icon}</span>
          <div>
            <div class="weapon-name">#${index + 1} ${item.name}<span class="weapon-lv-badge ${levelMet ? "" : "locked"}">Lv.${item.reqLevel || 1}</span></div>
            <div class="weapon-role">${item.role}</div>
          </div>
        </div>
        <div class="weapon-preview-box">
          <canvas width="160" height="50"></canvas>
        </div>
        <p class="weapon-desc">${item.desc}</p>
      </div>
      <div class="weapon-bars">
        <div class="mini-stat-row">
          <span>威力</span>
          <div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${item.powerBar}%"></div></div>
        </div>
        <div class="mini-stat-row">
          <span>攻速</span>
          <div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${item.speedBar}%"></div></div>
        </div>
      </div>
      ${btnHtml}
    `;

    // 在每張商品卡裡即時畫出該把槍／刀獨一無二的造型預覽！
    const previewCanvas = card.querySelector("canvas");
    if (previewCanvas) {
      const pctx = previewCanvas.getContext("2d");
      pctx.save();
      pctx.translate(isGunTab ? 52 : 42, 25);
      drawWeaponShape(pctx, item, isGunTab, 1.45);
      pctx.restore();
    }

    const btn = card.querySelector("button");
    if (btn && !btn.disabled) {
      btn.addEventListener("click", () => {
        if (!owned) {
          if (saveData.keys < item.cost) return;
          saveData.keys -= item.cost;
          unlockedList.push(item.id);
          SoundFX.buy();
        } else {
          SoundFX.pop();
        }
        if (isGunTab) {
          saveData.equippedGun = item.id;
          if (player) { player.gunId = item.id; player.activeSlot = "gun"; }
        } else {
          saveData.equippedMelee = item.id;
          if (player) { player.meleeId = item.id; player.activeSlot = "melee"; }
        }
        persistSave();
        renderShop();
        renderLobby();
        updateHudWeaponSlots();
        hudKeys.textContent = saveData.keys;
      });
    }
    shopGrid.appendChild(card);
  });
}

function updateHudWeaponSlots() {
  const gun = getEquippedGun();
  const melee = getEquippedMelee();
  slotGunIcon.textContent = gun.icon;
  slotGunName.textContent = gun.name;
  slotMeleeIcon.textContent = melee.icon;
  slotMeleeName.textContent = melee.name;
  if (player) {
    slotGun.classList.toggle("active", player.activeSlot === "gun");
    slotMelee.classList.toggle("active", player.activeSlot === "melee");
  }
}

function showBanner(text, seconds = 2.0) {
  centerBanner.textContent = text;
  centerBanner.classList.remove("hidden");
  bannerTimer = seconds;
}

// -------------------- 8. 雙人即時連線（免開電腦伺服器！PeerJS WebRTC 點對點直連） --------------------
const mpStatusBanner = document.getElementById("mpStatusBanner");
const mpEntryView = document.getElementById("mpEntryView");
const mpWaitingView = document.getElementById("mpWaitingView");
const displayRoomCode = document.getElementById("displayRoomCode");
const waitMapHint = document.getElementById("waitMapHint");

const PEER_PREFIX = "starblaster-tw-";
const ICE_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};

let peerInstance = null; // 本機 PeerJS 節點
let peerConn = null;     // 與對手建立的點對點連線

function setMpStatus(text, isError = false) {
  mpStatusBanner.textContent = text;
  mpStatusBanner.classList.toggle("error", isError);
}

// 銷毀舊的點對點連線，避免重複佔用
function cleanupPeer() {
  try {
    if (peerConn) { peerConn.close(); peerConn = null; }
    if (peerInstance) { peerInstance.destroy(); peerInstance = null; }
  } catch (e) {}
}

// 傳送即時封包給對手（直接點對點傳送，不需自架伺服器！）
function wsSend(obj) {
  if (peerConn && peerConn.open) {
    try { peerConn.send(obj); } catch (e) {}
  }
}

// 更新分享網址與掃碼 QR Code（自動帶入 ?room=房號，對手一掃連房號都幫她填好！）
function updateShareQr(roomCode) {
  const baseUrl = location.href.split("?")[0].split("#")[0];
  const applyQr = url => {
    const joinUrl = `${url}?room=${roomCode}`;
    const urlEl = document.getElementById("shareLanUrl");
    const qrEl = document.getElementById("qrJoinImg");
    if (urlEl) urlEl.textContent = url;
    if (qrEl) qrEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(joinUrl)}`;
  };

  // 若在電腦 localhost 開啟，嘗試抓取區網網址；在雲端網址開啟則直接使用目前網址
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    fetch("/api/info")
      .then(r => r.json())
      .then(info => applyQr(info.lanUrl || baseUrl))
      .catch(() => applyQr(baseUrl));
  } else {
    applyQr(baseUrl);
  }
}

// 1 號玩家（房主）建立免伺服器點對點房間
function createP2PRoom(retryCount = 0) {
  if (typeof window.Peer === "undefined") {
    setMpStatus("❌ 連線元件尚未載入，請確認手機／電腦有連上網際網路後再重新整理喔！", true);
    return;
  }
  cleanupPeer();
  const code = String(Math.floor(1000 + Math.random() * 9000));
  setMpStatus("📡 正在建立免伺服器雙人房間…");

  peerInstance = new window.Peer(PEER_PREFIX + code, { config: ICE_CONFIG });

  peerInstance.on("open", () => {
    currentRoomCode = code;
    myRole = "p1";
    displayRoomCode.textContent = code;
    const map = getMapById(saveData.selectedMap);
    waitMapHint.textContent = `🗺️ 本場場地：${map.icon} ${map.name}`;
    mpEntryView.classList.add("hidden");
    mpWaitingView.classList.remove("hidden");
    setMpStatus("✅ 房間開好囉！對方掃碼或輸入 4 碼房號就會自動開戰！");
    updateShareQr(code);
  });

  // 等待 2 號玩家連進來
  peerInstance.on("connection", conn => {
    if (peerConn && peerConn.open) {
      conn.on("open", () => {
        conn.send({ type: "room_error", message: "這個房間已經滿 2 個人囉！" });
        setTimeout(() => conn.close(), 300);
      });
      return;
    }
    peerConn = conn;
    setupPeerConnEvents(conn, true);
  });

  peerInstance.on("error", err => {
    if (err.type === "unavailable-id" && retryCount < 3) {
      createP2PRoom(retryCount + 1);
      return;
    }
    setMpStatus(`❌ 建立房間失敗（${err.type || "請確認網路連線"}），請再點一次試試！`, true);
  });
}

// 2 號玩家輸入 4 碼房號直連房主！
function joinP2PRoom(code) {
  if (typeof window.Peer === "undefined") {
    setMpStatus("❌ 連線元件尚未載入，請確認手機／電腦有連上網際網路後再試喔！", true);
    return;
  }
  cleanupPeer();
  setMpStatus(`📡 正在加入房間 ${code}…`);

  peerInstance = new window.Peer({ config: ICE_CONFIG });

  peerInstance.on("open", () => {
    const conn = peerInstance.connect(PEER_PREFIX + code, { reliable: true });
    peerConn = conn;
    setupPeerConnEvents(conn, false);

    // 若超過 8 秒連不上，給清楚提示
    setTimeout(() => {
      if (peerConn === conn && !conn.open) {
        setMpStatus(`❌ 找不到房號 ${code} 或連線逾時，請確認房主還在等待畫面喔！`, true);
      }
    }, 8000);
  });

  peerInstance.on("error", err => {
    if (err.type === "peer-unavailable") {
      setMpStatus(`❌ 找不到房號 ${code}，請確認 4 個數字有沒有打錯喔！`, true);
    } else {
      setMpStatus(`❌ 連線遇到問題（${err.type || "網路不穩"}），請再試一次！`, true);
    }
  });
}

// 綁定點對點資料通道事件（雙方通用）
function setupPeerConnEvents(conn, isHost) {
  conn.on("open", () => {
    if (isHost) {
      // 房主通知 2 號玩家同步場地並立刻開戰！
      const mapId = saveData.selectedMap || "meadow";
      conn.send({ type: "match_start", code: currentRoomCode, role: "p2", mapId });
      handleServerMessage({ type: "match_start", code: currentRoomCode, role: "p1", mapId });
    }
  });

  conn.on("data", data => {
    if (data && typeof data === "object") {
      handleServerMessage(data);
    }
  });

  conn.on("close", () => {
    handleServerMessage({ type: "peer_left" });
  });

  conn.on("error", () => {
    if (gameMode === "vs" && gameState === "playing") {
      showBanner("📡 連線中斷", 2.5);
    }
  });
}

// 處理雙人配對與即時同步訊息
function handleServerMessage(msg) {
  if (msg.type === "room_error") {
    setMpStatus(`❌ ${msg.message}`, true);
  } else if (msg.type === "match_start") {
    currentRoomCode = msg.code;
    myRole = msg.role; // "p1" 或 "p2"
    activeMapId = msg.mapId || "meadow";
    mpOverlay.classList.add("hidden");
    startVersusMatch();
  } else if (msg.type === "p2_input" && myRole === "p1") {
    p2RemoteInput = { ...p2RemoteInput, ...msg.input };
    if (msg.input.dashReq) p2RemoteInput.dashReq = true;
  } else if (msg.type === "world_state" && myRole === "p2") {
    applyWorldSnapshot(msg.state);
  } else if (msg.type === "p2_got_key" && myRole === "p2") {
    saveData.keys += msg.amount;
    sessionKeys += msg.amount;
    persistSave();
    SoundFX.key();
  } else if (msg.type === "vs_end" && myRole === "p2") {
    p1Score = msg.p1Score;
    p2Score = msg.p2Score;
    endVersusMatch();
  } else if (msg.type === "peer_left") {
    if (gameMode === "vs" && gameState === "playing") {
      showBanner("👋 對手離開房間了！", 2.5);
      setTimeout(() => backToLobby(), 1800);
    }
  }
}

// -------------------- 9. 建立英雄與場地初始化 --------------------
function createHero(x, y, team, gunId, meleeId) {
  const lvMaxHp = 100 + (saveData.level - 1) * 10;
  return {
    team, // "p1"（藍隊）或 "p2"（粉隊）
    x,
    y,
    vx: 0,
    vy: 0,
    radius: 20,
    hp: lvMaxHp,
    maxHp: lvMaxHp,
    speed: 315,
    angle: team === "p1" ? 0 : Math.PI,
    activeSlot: "gun",
    gunId,
    meleeId,
    attackCd: 0,
    dashCd: 0,
    dashMaxCd: 2.0,
    dashTime: 0,
    invulnTime: 0,
    starPowerTime: 0,
    slowTimer: 0,
    respawnTimer: 0, // 雙人模式被彈飛時的泡泡保護重生倒數（零血腥！）
    muzzleFlash: 0,  // 開火瞬間的酷炫星星火光
    walkAnim: 0,     // 角色跑步擺動計時
    dashTrail: []
  };
}

let mapClock = 0; // 控制動態障礙物平順移動的時間軸
let mapDecor = []; // 場地主題地板裝飾（草花、星點、糖果珠、磚塊等）

function buildMapObstacles() {
  const map = getSelectedMap();
  mapClock = 0;
  activeObstacles = map.obstacles.map(o => {
    const baseCx = o.x * WORLD_W;
    const baseCy = o.y * WORLD_H;
    return {
      baseCx,
      baseCy,
      x: baseCx - o.w / 2,
      y: baseCy - o.h / 2,
      w: o.w,
      h: o.h,
      move: o.move || "static",
      range: o.range || 0,
      speed: o.speed || 1,
      phase: o.phase || 0
    };
  });

  // 依主題場地建立豐富不單調的地板裝飾
  mapDecor = [];
  for (let i = 0; i < 42; i++) {
    mapDecor.push({
      x: 60 + Math.random() * (WORLD_W - 120),
      y: 60 + Math.random() * (WORLD_H - 120),
      size: 6 + Math.random() * 14,
      rot: Math.random() * Math.PI * 2,
      color: ["#ffe066", "#ff85b3", "#74ee15", "#4deeea", "#ffffff"][i % 5]
    });
  }

  starField = [];
  for (let i = 0; i < 90; i++) {
    starField.push({
      x: Math.random() * WORLD_W,
      y: Math.random() * WORLD_H,
      r: 1 + Math.random() * 2.2,
      a: 0.3 + Math.random() * 0.7
    });
  }
}

// 每幀更新會動的障礙物座標（左右巡邏、上下開合、繞圈公轉！）
function updateDynamicObstacles(dt) {
  mapClock += dt;
  for (const obs of activeObstacles) {
    if (obs.move === "horizontal") {
      const cx = obs.baseCx + Math.sin(mapClock * obs.speed + obs.phase) * obs.range;
      obs.x = cx - obs.w / 2;
      obs.y = obs.baseCy - obs.h / 2;
    } else if (obs.move === "vertical") {
      const cy = obs.baseCy + Math.sin(mapClock * obs.speed + obs.phase) * obs.range;
      obs.x = obs.baseCx - obs.w / 2;
      obs.y = cy - obs.h / 2;
    } else if (obs.move === "orbit") {
      const ang = mapClock * obs.speed + obs.phase;
      const cx = obs.baseCx + Math.cos(ang) * obs.range;
      const cy = obs.baseCy + Math.sin(ang) * obs.range;
      obs.x = cx - obs.w / 2;
      obs.y = cy - obs.h / 2;
    }
  }
}

// 開始「單人闖關模式」
function startSoloGame() {
  SoundFX.init();
  SoundFX.buy();
  // 若玩家沒有手動暫停，開打就直接播放 Energy《星期五晚上》！
  if (!EnergyMusicPlayer.isPlaying && !EnergyMusicPlayer.userPaused) {
    EnergyMusicPlayer.play();
  }

  gameMode = "solo";
  myRole = "solo";
  activeMapId = saveData.selectedMap;
  buildMapObstacles();

  player = createHero(WORLD_W / 2, WORLD_H / 2 + 95, "p1", saveData.equippedGun, saveData.equippedMelee);
  rival = null;

  resetArenaEntities();
  wave = 1;
  score = 0;
  sessionKeys = 0;
  combo = 0;
  comboTimer = 0;

  showPlayingUI(false);
  gameState = "playing";
  startWave(1);
}

// 開始「雙人即時搶鑰匙大賽」
function startVersusMatch() {
  SoundFX.init();
  SoundFX.buy();
  // 雙人比賽開打直接播放 Energy《星期五晚上》！
  if (!EnergyMusicPlayer.isPlaying && !EnergyMusicPlayer.userPaused) {
    EnergyMusicPlayer.play();
  }

  gameMode = "vs";
  buildMapObstacles();
  resetArenaEntities();

  vsTimeLeft = 90;
  p1Score = 0;
  p2Score = 0;
  sessionKeys = 0;
  vsSpawnTimer = 1.5;
  vsKeyTimer = 2.0;

  // 建立雙人英雄（藍隊在左、粉隊在右）
  const blueHero = createHero(180, WORLD_H / 2, "p1", saveData.equippedGun, saveData.equippedMelee);
  const pinkHero = createHero(WORLD_W - 180, WORLD_H / 2, "p2", saveData.equippedGun, saveData.equippedMelee);

  if (myRole === "p1") {
    player = blueHero;
    rival = pinkHero;
    // 雙人比賽開局先在場中派出可愛怪物，打敗怪物就能拿金鑰匙！
    spawnEnemy("slime");
    spawnEnemy("slime");
    spawnEnemy("shooter");
  } else {
    player = pinkHero;
    rival = blueHero;
  }

  showPlayingUI(true);
  gameState = "playing";
  showBanner(myRole === "p1" ? "🟦 你是藍隊！90 秒搶鑰匙大賽開始！" : "🟥 你是粉紅隊！90 秒搶鑰匙大賽開始！", 2.5);
}

function resetArenaEntities() {
  bullets = [];
  enemyBullets = [];
  enemies = [];
  pickups = [];
  particles = [];
  slashEffects = [];
  floatingTexts = [];
  screenShake = 0;
}

function showPlayingUI(isVs) {
  lobbyOverlay.classList.add("hidden");
  mpOverlay.classList.add("hidden");
  shopOverlay.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  hudTop.classList.remove("hidden");
  hudBottom.classList.remove("hidden");
  bossBarWrap.classList.add("hidden");

  vsScoreBoard.classList.toggle("hidden", !isVs);
  scorePill.classList.toggle("hidden", isVs);
  waveIcon.textContent = isVs ? "⚔️" : "🌊";
  waveText.textContent = isVs ? (myRole === "p1" ? "藍隊英雄" : "粉隊英雄") : "第 1 波";

  // 雙人比賽中暫不開放中途暫停與開商店，避免打斷對手
  document.getElementById("btnOpenShopInGame").classList.toggle("hidden", isVs);
  document.getElementById("btnPause").classList.toggle("hidden", isVs);

  // 手機／iPad 自動顯示虛擬搖桿與大按鈕
  touchControls.classList.toggle("hidden", !touchEnabled);

  const map = getSelectedMap();
  mapBadgeText.textContent = `${map.icon} ${map.name}`;
  updateHudWeaponSlots();
  updateHudNumbers();
}

// -------------------- 10. 單人波次與持武怪物生成（怪物精簡不擠、每隻都拿武器跟玩家對打！） --------------------
function startWave(waveNum) {
  wave = waveNum;
  waveText.textContent = `第 ${wave} 波`;
  const isBossWave = wave % 3 === 0;
  // 精簡怪物數量：每波只要對付幾隻有武器的精英對手，刺激又不擁擠！
  enemiesToSpawn = isBossWave ? 3 + Math.min(4, Math.floor(wave / 2)) : 5 + Math.min(7, wave * 2);
  spawnTimer = 0.6;
  if (isBossWave) {
    spawnEnemy("boss");
    showBanner(`👑 第 ${wave} 波：持砲機甲王登場對決！`, 2.6);
  } else {
    showBanner(`⚔️ 第 ${wave} 波：武裝對手進場開戰！`, 1.9);
  }
}

function spawnEnemy(forceType = null) {
  const edge = Math.floor(Math.random() * 4);
  let x = 0, y = 0;
  const pad = 55;
  if (edge === 0) { x = Math.random() * WORLD_W; y = pad; }
  else if (edge === 1) { x = WORLD_W - pad; y = Math.random() * WORLD_H; }
  else if (edge === 2) { x = Math.random() * WORLD_W; y = WORLD_H - pad; }
  else { x = pad; y = Math.random() * WORLD_H; }

  let type = forceType;
  if (!type) {
    const r = Math.random();
    if (gameMode === "vs") {
      type = r < 0.35 ? "slime" : r < 0.70 ? "shooter" : r < 0.90 ? "ufo" : "tank";
    } else {
      // 第一波就有劍士與神槍手跟主角對打，越後面出現雙槍俠與巨斧騎士！
      if (r < 0.38) type = "slime";
      else if (r < 0.72) type = "shooter";
      else if (wave >= 2 && r < 0.90) type = "ufo";
      else type = wave >= 2 ? "tank" : "shooter";
    }
  }

  // 每隻怪物都有專屬武器（weaponType: gun/melee 與專屬外型）且必掉鑰匙！
  const hpScale = gameMode === "vs" ? 0.95 : (1 + (wave - 1) * 0.16);
  const defs = {
    slime:   { radius: 22, hp: 46,  speed: 138, color: "#a29bfe", armor: "#6c5ce7", score: 100, keyDrop: 1, wIsGun: false, wId: "light_saber" },
    shooter: { radius: 23, hp: 58,  speed: 112, color: "#fdcb6e", armor: "#e17055", score: 160, keyDrop: 2, wIsGun: true,  wId: "lightning_laser" },
    ufo:     { radius: 21, hp: 50,  speed: 175, color: "#00cec9", armor: "#0984e3", score: 150, keyDrop: 2, wIsGun: true,  wId: "neon_smg" },
    tank:    { radius: 31, hp: 145, speed: 84,  color: "#ff7675", armor: "#d63031", score: 280, keyDrop: 4, wIsGun: false, wId: "blizzard_axe" },
    boss:    { radius: 48, hp: 520, speed: 94,  color: "#ff477e", armor: "#ffd54f", score: 1000, keyDrop: 10, wIsGun: true, wId: "dragon_cannon" }
  };

  const d = defs[type];
  enemies.push({
    type,
    x,
    y,
    radius: d.radius,
    hp: Math.round(d.hp * hpScale),
    maxHp: Math.round(d.hp * hpScale),
    speed: d.speed + (gameMode === "solo" ? Math.min(35, wave * 3) : 0),
    color: d.color,
    armor: d.armor,
    scoreValue: d.score,
    keyDrop: d.keyDrop,
    wIsGun: d.wIsGun,
    wId: d.wId,
    aimAngle: 0,
    shootCd: 1.0 + Math.random() * 0.8,
    slowTimer: 0,
    hitFlash: 0,
    wobble: Math.random() * Math.PI * 2
  });
}

// -------------------- 11. 碰撞與零血腥特效工具 --------------------
function resolveCircleRect(entity, rect) {
  const closestX = Math.max(rect.x, Math.min(entity.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(entity.y, rect.y + rect.h));
  const dx = entity.x - closestX;
  const dy = entity.y - closestY;
  const distSq = dx * dx + dy * dy;
  if (distSq < entity.radius * entity.radius) {
    const dist = Math.sqrt(distSq) || 0.001;
    const overlap = entity.radius - dist;
    entity.x += (dx / dist) * overlap;
    entity.y += (dy / dist) * overlap;
    return true;
  }
  return false;
}

function pointHitsObstacle(x, y, radius = 0) {
  for (const r of activeObstacles) {
    if (x + radius > r.x && x - radius < r.x + r.w && y + radius > r.y && y - radius < r.y + r.h) {
      return true;
    }
  }
  return false;
}

function spawnBurst(x, y, color, count = 12, speed = 180) {
  const palette = [color, "#ffd54f", "#ffffff", "#4deeea", "#ff6b9d"];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = speed * (0.35 + Math.random() * 0.85);
    particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      size: 3 + Math.random() * 5,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 0.35 + Math.random() * 0.35,
      maxLife: 0.7,
      isStar: Math.random() < 0.55
    });
  }
}

function spawnFloatingText(x, y, text, color = "#ffd54f", size = 18) {
  floatingTexts.push({ x, y, text, color, size, life: 0.9, maxLife: 0.9 });
}

function spawnPickup(x, y, type) {
  pickups.push({
    x: Math.max(50, Math.min(WORLD_W - 50, x)),
    y: Math.max(50, Math.min(WORLD_H - 50, y)),
    type,
    bob: Math.random() * Math.PI * 2,
    life: 20
  });
}

// -------------------- 12. 英雄攻擊（槍類射擊 & 刀類揮斬） --------------------
function performHeroAttack(hero) {
  if (!hero || hero.attackCd > 0 || hero.respawnTimer > 0) return;

  const isLocal = hero === player;
  if (hero.activeSlot === "gun") {
    const gun = getGunById(hero.gunId);
    hero.attackCd = gun.cooldown;
    hero.muzzleFlash = 0.09; // 觸發開火槍口閃光特效！

    if (isLocal) {
      if (gun.id === "rainbow_shotgun") SoundFX.shotgun();
      else if (gun.id === "lightning_laser") SoundFX.laser();
      else if (gun.id === "candy_bazooka") SoundFX.rocket();
      else SoundFX.shoot();
      screenShake = Math.max(screenShake, gun.splash > 0 ? 7 : 2.2);
    }

    const rainbowColors = ["#ff6b9d", "#ffd54f", "#74ee15", "#4deeea", "#a29bfe"];
    for (let i = 0; i < gun.pellets; i++) {
      const offset = gun.pellets === 1
        ? (Math.random() - 0.5) * gun.spread
        : -gun.spread / 2 + (gun.spread / (gun.pellets - 1)) * i;
      const ang = hero.angle + offset;
      const bColor = (gun.id === "rainbow_shotgun" || gun.id === "unicorn_blaster" || gun.id === "aurora_prism" || gun.id === "cosmic_king_cannon")
        ? rainbowColors[i % rainbowColors.length] : gun.color;

      bullets.push({
        owner: hero.team,
        x: hero.x + Math.cos(ang) * 24,
        y: hero.y + Math.sin(ang) * 24,
        vx: Math.cos(ang) * gun.speed,
        vy: Math.sin(ang) * gun.speed,
        radius: gun.bulletRadius,
        damage: gun.damage,
        color: bColor,
        pierceLeft: gun.pierce,
        splash: gun.splash,
        slow: !!gun.slow,
        hitIds: new Set(),
        life: 1.7
      });
    }
  } else {
    const melee = getMeleeById(hero.meleeId);
    hero.attackCd = melee.cooldown;
    if (isLocal) {
      SoundFX.slash();
      screenShake = Math.max(screenShake, 3.8);
    }

    slashEffects.push({
      x: hero.x,
      y: hero.y,
      angle: hero.angle,
      range: melee.range,
      arc: melee.arc,
      color: melee.color,
      life: 0.18,
      maxLife: 0.18
    });

    // 1. 砍中場上怪物
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      const dx = e.x - hero.x;
      const dy = e.y - hero.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= melee.range + e.radius) {
        let diff = Math.atan2(dy, dx) - hero.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) <= melee.arc / 2 + 0.25) {
          damageEnemy(e, melee.damage, melee.color, hero.team);
          const push = e.type === "boss" ? 10 : 36;
          e.x += (dx / (dist || 1)) * push;
          e.y += (dy / (dist || 1)) * push;
          if (melee.slowEffect) e.slowTimer = 3.0;
        }
      }
    }

    // 2. 雙人模式：砍中對手英雄（無血腥泡泡擊飛！）
    if (gameMode === "vs") {
      const targetHero = hero.team === "p1" ? rival : player;
      if (targetHero && targetHero.respawnTimer <= 0) {
        const dx = targetHero.x - hero.x;
        const dy = targetHero.y - hero.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= melee.range + targetHero.radius) {
          let diff = Math.atan2(dy, dx) - hero.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          if (Math.abs(diff) <= melee.arc / 2 + 0.25) {
            hurtHero(targetHero, Math.round(melee.damage * 0.65), hero.team);
            if (melee.slowEffect) targetHero.slowTimer = 2.5;
          }
        }
      }
    }

    // 3. 劈開敵人或對手飛來的子彈！
    let deflected = 0;
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
      const eb = enemyBullets[i];
      if (Math.hypot(eb.x - hero.x, eb.y - hero.y) <= melee.range + 16) {
        spawnBurst(eb.x, eb.y, "#4deeea", 8, 160);
        enemyBullets.splice(i, 1);
        deflected++;
      }
    }
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      if (b.owner !== hero.team && Math.hypot(b.x - hero.x, b.y - hero.y) <= melee.range + 16) {
        spawnBurst(b.x, b.y, "#4deeea", 8, 160);
        bullets.splice(i, 1);
        deflected++;
      }
    }
    if (deflected > 0 && isLocal) {
      SoundFX.deflect();
      spawnFloatingText(hero.x, hero.y - 34, "⚔️ 劈開子彈！", "#4deeea", 16);
      if (gameMode === "solo") score += deflected * 30;
    }

    // 4. 高階神劍劍氣波（烈焰龍紋太刀 1 道、彩虹星河神劍 3 道！）
    if (melee.waveCount > 0) {
      const count = melee.waveCount;
      const spread = 0.34;
      for (let w = 0; w < count; w++) {
        const ang = count === 1 ? hero.angle : hero.angle - spread + (spread * 2 / (count - 1)) * w;
        bullets.push({
          owner: hero.team,
          x: hero.x + Math.cos(ang) * 28,
          y: hero.y + Math.sin(ang) * 28,
          vx: Math.cos(ang) * 640,
          vy: Math.sin(ang) * 640,
          radius: 16,
          damage: count > 1 ? 46 : 40,
          color: melee.color,
          pierceLeft: 4,
          splash: 0,
          isWave: true,
          angle: ang,
          hitIds: new Set(),
          life: 0.68
        });
      }
    }
  }
}

function damageEnemy(enemy, dmg, color, attackerTeam = "p1") {
  enemy.hp -= dmg;
  enemy.hitFlash = 0.1;
  SoundFX.hit();
  spawnBurst(enemy.x, enemy.y, color, 6, 120);

  if (enemy.hp <= 0) {
    SoundFX.pop();
    spawnBurst(enemy.x, enemy.y, enemy.color, enemy.type === "boss" ? 40 : 18, enemy.type === "boss" ? 320 : 220);

    if (gameMode === "solo") {
      combo++;
      comboTimer = 3.2;
      score += Math.round(enemy.scoreValue * (1 + Math.min(combo, 15) * 0.08));
      gainXp(enemy.type === "boss" ? 95 : enemy.type === "tank" ? 32 : 16);
      if (combo >= 5 && combo % 5 === 0) {
        spawnFloatingText(player.x, player.y - 44, `🔥 ${combo} 連擊！`, "#ffd54f", 20);
      }
    } else {
      // 雙人比賽打敗怪物加分＋加經驗！
      if (attackerTeam === "p1") {
        p1Score += 1;
        if (myRole === "p1") gainXp(16);
      } else {
        p2Score += 1;
      }
    }

    // 打敗怪物 100% 必定掉落金鑰匙！越強的怪物掉越多把（1 / 2 / 4 / 10 把）
    const dropCount = enemy.keyDrop || 1;
    for (let k = 0; k < dropCount; k++) {
      const spreadR = dropCount === 1 ? 0 : 18 + dropCount * 4;
      const ang = (Math.PI * 2 / dropCount) * k + Math.random() * 0.4;
      spawnPickup(enemy.x + Math.cos(ang) * spreadR, enemy.y + Math.sin(ang) * spreadR, "key");
    }

    if (enemy.type === "boss") {
      spawnPickup(enemy.x, enemy.y, "heart");
      showBanner("🎉 太神啦！打敗機甲王噴出 10 把金鑰匙！", 2.6);
      screenShake = 14;
    }

    if (Math.random() < 0.12) spawnPickup(enemy.x + 14, enemy.y + 14, "heart");
    else if (Math.random() < 0.04) spawnPickup(enemy.x - 14, enemy.y, "star");

    const idx = enemies.indexOf(enemy);
    if (idx !== -1) enemies.splice(idx, 1);
  }
}

// 英雄受傷（雙人模式 HP 歸零不會血腥死亡，而是變「泡泡保護罩重生」並掉出 2 把金鑰匙！）
function hurtHero(hero, amount, attackerTeam = null) {
  if (!hero || hero.invulnTime > 0 || hero.dashTime > 0 || hero.respawnTimer > 0 || hero.starPowerTime > 0) return;

  hero.hp = Math.max(0, hero.hp - amount);
  hero.invulnTime = 0.65;
  if (hero === player) {
    screenShake = 8;
    SoundFX.hurt();
  }
  spawnBurst(hero.x, hero.y, "#ff6b9d", 10, 160);

  if (hero.hp <= 0) {
    if (gameMode === "solo") {
      endSoloGame();
    } else {
      // 雙人歡樂泡泡彈飛重生！對手直接加 3 分（鑰匙全靠打敗怪物獲得）
      hero.respawnTimer = 2.6;
      hero.hp = hero.maxHp;
      spawnBurst(hero.x, hero.y, "#ffd54f", 24, 240);
      spawnFloatingText(hero.x, hero.y - 26, "🫧 泡泡重生中！", "#4deeea", 20);
      if (attackerTeam === "p1") p1Score += 3;
      if (attackerTeam === "p2") p2Score += 3;
    }
  }
}

function triggerSplashExplosion(b) {
  SoundFX.rocket();
  screenShake = Math.max(screenShake, 9);
  spawnBurst(b.x, b.y, "#ff9f43", 26, 260);
  for (let j = enemies.length - 1; j >= 0; j--) {
    const e = enemies[j];
    if (Math.hypot(b.x - e.x, b.y - e.y) <= b.splash + e.radius) {
      damageEnemy(e, b.damage, "#ffd54f", b.owner);
    }
  }
  if (gameMode === "vs") {
    const target = b.owner === "p1" ? rival : player;
    if (target && Math.hypot(b.x - target.x, b.y - target.y) <= b.splash + target.radius) {
      hurtHero(target, Math.round(b.damage * 0.6), b.owner);
    }
  }
}

// -------------------- 13. 智慧瞄準（讓手機與 iPad 超好操作！） --------------------
function getLocalMoveInput() {
  let mx = 0, my = 0;
  if (keysPressed["KeyW"] || keysPressed["ArrowUp"]) my -= 1;
  if (keysPressed["KeyS"] || keysPressed["ArrowDown"]) my += 1;
  if (keysPressed["KeyA"] || keysPressed["ArrowLeft"]) mx -= 1;
  if (keysPressed["KeyD"] || keysPressed["ArrowRight"]) mx += 1;

  if (joyState.active) {
    mx = joyState.dx;
    my = joyState.dy;
  } else if (mx !== 0 || my !== 0) {
    const len = Math.hypot(mx, my);
    mx /= len;
    my /= len;
  }
  return { mx, my };
}

function computeSmartAimAngle(hero, moveX, moveY) {
  // 如果是電腦滑鼠操作且沒啟用觸控搖桿，就用滑鼠方向
  if (!touchEnabled && !joyState.active && !touchFiring) {
    return Math.atan2(mouse.y + camera.y - hero.y, mouse.x + camera.x - hero.x);
  }

  // 手機／iPad 智慧鎖定：自動瞄準畫面內最近的對手或怪物！
  let bestTarget = null;
  let bestDist = 460;

  if (gameMode === "vs" && rival && rival.respawnTimer <= 0) {
    const d = Math.hypot(rival.x - hero.x, rival.y - hero.y);
    if (d < bestDist) {
      bestDist = d;
      bestTarget = rival;
    }
  }
  for (const e of enemies) {
    const d = Math.hypot(e.x - hero.x, e.y - hero.y);
    if (d < bestDist) {
      bestDist = d;
      bestTarget = e;
    }
  }

  if (bestTarget) {
    return Math.atan2(bestTarget.y - hero.y, bestTarget.x - hero.x);
  }
  if (Math.hypot(moveX, moveY) > 0.15) {
    return Math.atan2(moveY, moveX);
  }
  return hero.angle;
}

// -------------------- 14. 英雄物理更新（單人與雙人共用） --------------------
function stepHeroMovement(hero, moveX, moveY, dt, map) {
  if (hero.attackCd > 0) hero.attackCd -= dt;
  if (hero.dashCd > 0) hero.dashCd -= dt;
  if (hero.dashTime > 0) hero.dashTime -= dt;
  if (hero.invulnTime > 0) hero.invulnTime -= dt;
  if (hero.starPowerTime > 0) hero.starPowerTime -= dt;
  if (hero.slowTimer > 0) hero.slowTimer -= dt;
  if (hero.muzzleFlash > 0) hero.muzzleFlash -= dt;

  // 跑動時累計腳步動畫並偶爾噴出推進小星光
  if (Math.hypot(moveX, moveY) > 0.1) {
    hero.walkAnim = (hero.walkAnim || 0) + dt * 14;
    if (Math.random() < 0.25) {
      particles.push({
        x: hero.x - moveX * 14 + (Math.random() - 0.5) * 8,
        y: hero.y - moveY * 14 + 10,
        vx: -moveX * 40, vy: -moveY * 40,
        size: 2.5 + Math.random() * 2,
        color: hero.team === "p1" ? "#4deeea" : "#ff85b3",
        life: 0.22, maxLife: 0.22, isStar: true
      });
    }
  }

  // 泡泡重生保護中：飄回己方出生點
  if (hero.respawnTimer > 0) {
    hero.respawnTimer -= dt;
    const homeX = hero.team === "p1" ? 180 : WORLD_W - 180;
    const homeY = WORLD_H / 2;
    hero.x += (homeX - hero.x) * Math.min(1, dt * 4);
    hero.y += (homeY - hero.y) * Math.min(1, dt * 4);
    if (hero.respawnTimer <= 0) {
      hero.invulnTime = 1.5;
    }
    return;
  }

  let spd = hero.speed;
  if (hero.starPowerTime > 0) spd *= 1.38;
  if (hero.slowTimer > 0) spd *= 0.52;
  if (map.hasLava && Math.hypot(hero.x - WORLD_W / 2, hero.y - WORLD_H / 2) < 120) spd *= 0.72;

  if (hero.dashTime > 0) {
    hero.dashTrail.push({ x: hero.x, y: hero.y, life: 0.2 });
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  } else if (map.slippery) {
    hero.vx += (moveX * spd - hero.vx) * Math.min(1, 9.5 * dt);
    hero.vy += (moveY * spd - hero.vy) * Math.min(1, 9.5 * dt);
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  } else {
    hero.vx = moveX * spd;
    hero.vy = moveY * spd;
    hero.x += hero.vx * dt;
    hero.y += hero.vy * dt;
  }

  for (let i = hero.dashTrail.length - 1; i >= 0; i--) {
    hero.dashTrail[i].life -= dt;
    if (hero.dashTrail[i].life <= 0) hero.dashTrail.splice(i, 1);
  }

  hero.x = Math.max(hero.radius + 10, Math.min(WORLD_W - hero.radius - 10, hero.x));
  hero.y = Math.max(hero.radius + 10, Math.min(WORLD_H - hero.radius - 10, hero.y));
  for (const obs of activeObstacles) resolveCircleRect(hero, obs);
}

function executeDashForHero(hero, dx, dy) {
  if (!hero || hero.dashCd > 0 || hero.respawnTimer > 0) return;
  const ang = (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) ? hero.angle : Math.atan2(dy, dx);
  hero.vx = Math.cos(ang) * 780;
  hero.vy = Math.sin(ang) * 780;
  hero.dashTime = 0.16;
  hero.dashCd = hero.dashMaxCd;
  if (hero === player) SoundFX.dash();
  spawnBurst(hero.x, hero.y, "#4deeea", 8, 120);
}

// -------------------- 15. 每幀核心遊戲更新（Update） --------------------
function updateGame(dt) {
  const map = getSelectedMap();

  if (bannerTimer > 0) {
    bannerTimer -= dt;
    if (bannerTimer <= 0) centerBanner.classList.add("hidden");
  }
  if (comboTimer > 0) {
    comboTimer -= dt;
    if (comboTimer <= 0) combo = 0;
  }
  if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 28);

  const { mx, my } = getLocalMoveInput();
  const isFiringNow = mouse.down || touchFiring;

  // 若為雙人比賽的 2 號玩家（客端）：只傳送自己的操作給房主，並跟隨同步畫面
  if (gameMode === "vs" && myRole === "p2") {
    player.angle = computeSmartAimAngle(player, mx, my);
    netSyncAccum += dt;
    if (netSyncAccum >= 0.04) {
      netSyncAccum = 0;
      wsSend({
        type: "p2_input",
        input: {
          moveX: mx,
          moveY: my,
          angle: player.angle,
          firing: isFiringNow,
          activeSlot: player.activeSlot,
          gunId: saveData.equippedGun,
          meleeId: saveData.equippedMelee,
          dashReq: false
        }
      });
    }
    updateCamera(dt);
    updateParticlesOnly(dt);
    updateHudNumbers();
    return;
  }

  // ---- 以下由單人模式 或 雙人房主（P1）執行完整物理與判定 ----
  // 每幀驅動會移動的動態障礙物！
  updateDynamicObstacles(dt);

  player.gunId = saveData.equippedGun;
  player.meleeId = saveData.equippedMelee;
  player.angle = computeSmartAimAngle(player, mx, my);
  stepHeroMovement(player, mx, my, dt, map);
  if (isFiringNow) performHeroAttack(player);

  // 雙人房主同時模擬 P2（粉隊英雄）的移動與攻擊
  if (gameMode === "vs" && rival) {
    rival.gunId = p2RemoteInput.gunId || "water_pistol";
    rival.meleeId = p2RemoteInput.meleeId || "wood_sword";
    rival.activeSlot = p2RemoteInput.activeSlot || "gun";
    rival.angle = p2RemoteInput.angle;
    if (p2RemoteInput.dashReq) {
      executeDashForHero(rival, p2RemoteInput.moveX, p2RemoteInput.moveY);
      p2RemoteInput.dashReq = false;
    }
    stepHeroMovement(rival, p2RemoteInput.moveX, p2RemoteInput.moveY, dt, map);
    if (p2RemoteInput.firing) performHeroAttack(rival);

    // 雙人比賽 90 秒倒數
    vsTimeLeft = Math.max(0, vsTimeLeft - dt);
    if (vsTimeLeft <= 0) {
      wsSend({ type: "vs_end", p1Score, p2Score });
      endVersusMatch();
      return;
    }

    // 雙人模式保持場上最多 3 隻武裝怪物，清爽搶打不擁擠！
    vsSpawnTimer -= dt;
    if (vsSpawnTimer <= 0 && enemies.length < 3) {
      const r = Math.random();
      spawnEnemy(r < 0.20 ? "tank" : null);
      vsSpawnTimer = 2.6;
    }
  }

  // 單人模式波次刷怪（同場最多同時存在 4 隻，不讓螢幕擠滿怪物！）
  if (gameMode === "solo") {
    const maxConcurrent = Math.min(4, 3 + Math.floor(wave / 3));
    if (enemiesToSpawn > 0) {
      if (enemies.length < maxConcurrent) {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnEnemy();
          enemiesToSpawn--;
          spawnTimer = 1.45;
        }
      }
    } else if (enemies.length === 0) {
      SoundFX.buy();
      spawnFloatingText(player.x, player.y - 45, "🎉 過關回血 +25 ❤️！", "#38ef7d", 22);
      player.hp = Math.min(player.maxHp, player.hp + 25);
      startWave(wave + 1);
    }
  }

  // 更新玩家／雙方子彈
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= dt;

    const hitWall = b.x < 0 || b.x > WORLD_W || b.y < 0 || b.y > WORLD_H || (!b.isWave && pointHitsObstacle(b.x, b.y, b.radius * 0.6));
    if (hitWall || b.life <= 0) {
      if (b.splash > 0) triggerSplashExplosion(b);
      else if (hitWall) spawnBurst(b.x, b.y, b.color, 5, 90);
      bullets.splice(i, 1);
      continue;
    }

    let removed = false;
    // 雙人比賽：子彈打中對手英雄！
    if (gameMode === "vs") {
      const targetHero = b.owner === "p1" ? rival : player;
      if (targetHero && targetHero.respawnTimer <= 0 && !b.hitIds.has(targetHero)) {
        if (Math.hypot(b.x - targetHero.x, b.y - targetHero.y) <= b.radius + targetHero.radius) {
          b.hitIds.add(targetHero);
          if (b.splash > 0) {
            triggerSplashExplosion(b);
            bullets.splice(i, 1);
            continue;
          } else {
            hurtHero(targetHero, Math.round(b.damage * 0.6), b.owner);
            if (b.slow) targetHero.slowTimer = 2.2;
            bullets.splice(i, 1);
            continue;
          }
        }
      }
    }

    // 子彈打中怪物
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j];
      if (b.hitIds.has(e)) continue;
      if (Math.hypot(b.x - e.x, b.y - e.y) <= b.radius + e.radius) {
        b.hitIds.add(e);
        if (b.splash > 0) {
          triggerSplashExplosion(b);
          if (b.slow) e.slowTimer = 2.6;
          bullets.splice(i, 1);
          removed = true;
          break;
        } else {
          if (b.slow) e.slowTimer = 2.6;
          damageEnemy(e, b.damage, b.color, b.owner);
          if (b.pierceLeft > 0) b.pierceLeft--;
          else { bullets.splice(i, 1); removed = true; break; }
        }
      }
    }
    if (removed) continue;
  }

  // 更新怪物追擊（雙人模式自動追離自己比較近的英雄）
  const activeHeroes = gameMode === "vs" && rival ? [player, rival] : [player];
  let activeBoss = null;

  for (const e of enemies) {
    if (e.type === "boss") activeBoss = e;
    if (e.hitFlash > 0) e.hitFlash -= dt;
    if (e.slowTimer > 0) e.slowTimer -= dt;
    e.wobble += dt * 7;

    // 選擇最近且非重生中的英雄
    let target = player;
    let bestD = Infinity;
    for (const h of activeHeroes) {
      if (h.respawnTimer > 0) continue;
      const d = Math.hypot(h.x - e.x, h.y - e.y);
      if (d < bestD) { bestD = d; target = h; }
    }

    const dx = target.x - e.x;
    const dy = target.y - e.y;
    const dist = Math.hypot(dx, dy) || 1;
    const aim = Math.atan2(dy, dx);
    e.aimAngle = aim;
    const spd = e.slowTimer > 0 ? e.speed * 0.45 : e.speed;

    // 持槍怪物保持中距離拉扯對射；持刀斧怪物衝上來近戰揮砍！
    if (e.wIsGun && e.type !== "boss" && dist < 270) {
      const dir = (e.wobble % 6 < 3) ? 1 : -1;
      e.x += (-dy / dist) * spd * 0.78 * dir * dt;
      e.y += (dx / dist) * spd * 0.78 * dir * dt;
    } else {
      e.x += (dx / dist) * spd * dt;
      e.y += (dy / dist) * spd * dt;
    }

    for (const obs of activeObstacles) resolveCircleRect(e, obs);
    e.x = Math.max(e.radius, Math.min(WORLD_W - e.radius, e.x));
    e.y = Math.max(e.radius, Math.min(WORLD_H - e.radius, e.y));

    // 所有怪物都會用自己手上的武器主動跟玩家對打！
    e.shootCd -= dt;
    if (e.shootCd <= 0) {
      if (e.type === "boss") {
        // 機甲王發射 6 發扇形彩虹光彈！
        for (let k = -2; k <= 2; k++) {
          const ang = aim + k * 0.22;
          enemyBullets.push({ x: e.x + Math.cos(ang) * 34, y: e.y + Math.sin(ang) * 34, vx: Math.cos(ang) * 265, vy: Math.sin(ang) * 265, radius: 10, color: "#ff9f43", life: 3.8 });
        }
        e.shootCd = 2.0;
      } else if (e.type === "shooter") {
        // 神槍手舉槍射擊！
        enemyBullets.push({ x: e.x + Math.cos(aim) * 24, y: e.y + Math.sin(aim) * 24, vx: Math.cos(aim) * 275, vy: Math.sin(aim) * 275, radius: 7, color: "#ffe600", life: 3.2 });
        e.shootCd = 1.9 + Math.random() * 0.6;
      } else if (e.type === "ufo") {
        // 星際雙槍俠連射 2 發彩色能量彈！
        for (const off of [-0.14, 0.14]) {
          const ang = aim + off;
          enemyBullets.push({ x: e.x + Math.cos(ang) * 22, y: e.y + Math.sin(ang) * 22, vx: Math.cos(ang) * 285, vy: Math.sin(ang) * 285, radius: 6, color: "#ff477e", life: 3.0 });
        }
        e.shootCd = 2.1 + Math.random() * 0.6;
      } else if (e.type === "tank") {
        // 戰斧騎士丟出超大發光冰霜能量斧彈！
        enemyBullets.push({ x: e.x + Math.cos(aim) * 28, y: e.y + Math.sin(aim) * 28, vx: Math.cos(aim) * 225, vy: Math.sin(aim) * 225, radius: 11, color: "#7ee8ff", life: 3.0 });
        e.shootCd = 2.5;
      } else if (e.type === "slime" && dist < 115) {
        // 果凍劍士靠近時揮舞發光光劍砍擊！（產生酷炫刀光）
        slashEffects.push({ x: e.x, y: e.y, angle: aim, range: 82, arc: Math.PI * 0.7, color: "#00f2fe", life: 0.20, maxLife: 0.20 });
        if (dist < 85 && target.starPowerTime <= 0) hurtHero(target, 10);
        e.shootCd = 1.45;
      }
    }

    for (const h of activeHeroes) {
      if (h.respawnTimer > 0) continue;
      if (Math.hypot(h.x - e.x, h.y - e.y) < e.radius + h.radius - 3) {
        if (h.starPowerTime > 0) damageEnemy(e, 999, "#ffd54f", h.team);
        else hurtHero(h, e.type === "boss" ? 18 : 12);
      }
    }
  }

  if (activeBoss && gameMode === "solo") {
    bossBarWrap.classList.remove("hidden");
    bossNameEl.textContent = `👑 第 ${wave} 波大魔王：超級玩具機甲王`;
    bossHpFill.style.width = `${Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100)}%`;
  } else {
    bossBarWrap.classList.add("hidden");
  }

  // 更新怪物子彈
  for (let i = enemyBullets.length - 1; i >= 0; i--) {
    const eb = enemyBullets[i];
    eb.x += eb.vx * dt;
    eb.y += eb.vy * dt;
    eb.life -= dt;
    if (eb.life <= 0 || eb.x < 0 || eb.x > WORLD_W || eb.y < 0 || eb.y > WORLD_H || pointHitsObstacle(eb.x, eb.y, eb.radius)) {
      enemyBullets.splice(i, 1);
      continue;
    }
    for (const h of activeHeroes) {
      if (h.respawnTimer <= 0 && Math.hypot(eb.x - h.x, eb.y - h.y) < eb.radius + h.radius - 2) {
        enemyBullets.splice(i, 1);
        hurtHero(h, 10);
        break;
      }
    }
  }

  // 更新道具磁吸與撿取
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i];
    p.bob += dt * 5;
    p.life -= dt;
    if (p.life <= 0) { pickups.splice(i, 1); continue; }

    let picked = false;
    for (const h of activeHeroes) {
      if (h.respawnTimer > 0) continue;
      const dx = h.x - p.x;
      const dy = h.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        p.x += (dx / (dist || 1)) * 420 * dt;
        p.y += (dy / (dist || 1)) * 420 * dt;
      }
      if (dist < h.radius + 16) {
        if (p.type === "key") {
          if (h === player) {
            saveData.keys += 1;
            sessionKeys += 1;
            persistSave();
            SoundFX.key();
          } else if (gameMode === "vs") {
            wsSend({ type: "p2_got_key", amount: 1 });
          }
          if (gameMode === "vs") {
            if (h.team === "p1") p1Score += 2;
            else p2Score += 2;
          }
          spawnFloatingText(p.x, p.y - 12, "+1 🔑", "#ffd54f", 20);
          spawnBurst(p.x, p.y, "#ffd54f", 10, 140);
        } else if (p.type === "heart") {
          h.hp = Math.min(h.maxHp, h.hp + 28);
          if (h === player) SoundFX.buy();
          spawnFloatingText(p.x, p.y - 12, "+28 ❤️", "#ff6b9d", 19);
        } else if (p.type === "star") {
          h.starPowerTime = 5.0;
          if (h === player) {
            SoundFX.buy();
            showBanner("⭐ 無敵星星啟動！", 1.8);
          }
        }
        pickups.splice(i, 1);
        picked = true;
        break;
      }
    }
    if (picked) continue;
  }

  updateParticlesOnly(dt);
  updateCamera(dt);
  updateHudNumbers();

  // 若為雙人房主（P1），每秒 25 次同步戰場畫面給 P2！
  if (gameMode === "vs" && myRole === "p1") {
    netSyncAccum += dt;
    if (netSyncAccum >= 0.04) {
      netSyncAccum = 0;
      wsSend({
        type: "world_state",
        state: {
          vsTimeLeft,
          p1Score,
          p2Score,
          p1: packHero(player),
          p2: packHero(rival),
          obs: activeObstacles.map(o => ({ x: Math.round(o.x), y: Math.round(o.y) })),
          enemies: enemies.map(e => ({ x: Math.round(e.x), y: Math.round(e.y), r: e.radius, hp: e.hp, maxHp: e.maxHp, c: e.color, ar: e.armor, t: e.type, wi: e.wId, wg: e.wIsGun, ang: Number((e.aimAngle || 0).toFixed(2)), sf: e.slowTimer > 0, hf: e.hitFlash > 0, w: e.wobble })),
          bullets: bullets.map(b => ({ x: Math.round(b.x), y: Math.round(b.y), r: b.radius, c: b.color, iw: !!b.isWave, a: b.angle || 0 })),
          eBullets: enemyBullets.map(eb => ({ x: Math.round(eb.x), y: Math.round(eb.y), r: eb.radius, c: eb.color })),
          pickups: pickups.map(p => ({ x: Math.round(p.x), y: Math.round(p.y), t: p.type, b: p.bob })),
          slashes: slashEffects.map(s => ({ x: Math.round(s.x), y: Math.round(s.y), a: s.angle, rg: s.range, arc: s.arc, c: s.color, al: s.life / s.maxLife }))
        }
      });
    }
  }
}

function packHero(h) {
  return {
    x: Math.round(h.x), y: Math.round(h.y), hp: Math.round(h.hp), maxHp: h.maxHp,
    angle: Number(h.angle.toFixed(2)), activeSlot: h.activeSlot,
    gunId: h.gunId, meleeId: h.meleeId, inv: h.invulnTime > 0,
    star: h.starPowerTime > 0, resp: h.respawnTimer > 0, dashCd: h.dashCd
  };
}

// P2 套用房主傳來的即時快照
function applyWorldSnapshot(st) {
  vsTimeLeft = st.vsTimeLeft;
  p1Score = st.p1Score;
  p2Score = st.p2Score;

  if (rival && st.p1) {
    Object.assign(rival, {
      x: st.p1.x, y: st.p1.y, hp: st.p1.hp, maxHp: st.p1.maxHp,
      angle: st.p1.angle, activeSlot: st.p1.activeSlot, gunId: st.p1.gunId, meleeId: st.p1.meleeId,
      invulnTime: st.p1.inv ? 0.2 : 0, starPowerTime: st.p1.star ? 1 : 0, respawnTimer: st.p1.resp ? 1 : 0
    });
  }
  if (player && st.p2) {
    Object.assign(player, {
      x: st.p2.x, y: st.p2.y, hp: st.p2.hp, maxHp: st.p2.maxHp,
      invulnTime: st.p2.inv ? 0.2 : 0, starPowerTime: st.p2.star ? 1 : 0,
      respawnTimer: st.p2.resp ? 1 : 0, dashCd: st.p2.dashCd
    });
  }

  if (st.obs && st.obs.length === activeObstacles.length) {
    st.obs.forEach((o, idx) => { activeObstacles[idx].x = o.x; activeObstacles[idx].y = o.y; });
  }
  enemies = st.enemies.map(e => ({
    x: e.x, y: e.y, radius: e.r, hp: e.hp, maxHp: e.maxHp, color: e.c, armor: e.ar || "#2d3436",
    type: e.t, wId: e.wi, wIsGun: e.wg, aimAngle: e.ang || 0,
    slowTimer: e.sf ? 1 : 0, hitFlash: e.hf ? 1 : 0, wobble: e.w
  }));
  bullets = st.bullets.map(b => ({ x: b.x, y: b.y, radius: b.r, color: b.c, isWave: b.iw, angle: b.a }));
  enemyBullets = st.eBullets.map(eb => ({ x: eb.x, y: eb.y, radius: eb.r, color: eb.c }));
  pickups = st.pickups.map(p => ({ x: p.x, y: p.y, type: p.t, bob: p.b }));
  slashEffects = st.slashes.map(s => ({ x: s.x, y: s.y, angle: s.a, range: s.rg, arc: s.arc, color: s.c, life: s.al, maxLife: 1 }));
}

function updateParticlesOnly(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx * dt; pt.y += pt.vy * dt;
    pt.vx *= 0.94; pt.vy *= 0.94;
    pt.life -= dt;
    if (pt.life <= 0) particles.splice(i, 1);
  }
  for (let i = slashEffects.length - 1; i >= 0; i--) {
    slashEffects[i].life -= dt;
    if (slashEffects[i].life <= 0) slashEffects.splice(i, 1);
  }
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 42 * dt; ft.life -= dt;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }
}

function updateCamera(dt) {
  if (!player) return;
  const targetCamX = Math.max(0, Math.min(WORLD_W - canvas.width, player.x - canvas.width / 2));
  const targetCamY = Math.max(0, Math.min(WORLD_H - canvas.height, player.y - canvas.height / 2));
  camera.x = canvas.width >= WORLD_W ? (WORLD_W - canvas.width) / 2 : camera.x + (targetCamX - camera.x) * Math.min(1, dt * 8);
  camera.y = canvas.height >= WORLD_H ? (WORLD_H - canvas.height) / 2 : camera.y + (targetCamY - camera.y) * Math.min(1, dt * 8);
}

function endSoloGame() {
  gameState = "gameover";
  if (score > saveData.bestScore) {
    saveData.bestScore = score;
    persistSave();
  }
  document.getElementById("gameOverEmoji").textContent = "🎉";
  document.getElementById("gameOverTitle").textContent = "冒險小隊辛苦囉！";
  document.getElementById("gameOverSubtitle").textContent = "這次表現超棒，鑰匙都幫你存起來了！";
  document.getElementById("resRow1Label").textContent = "🌊 闖關波次";
  document.getElementById("resRow2Label").textContent = "⭐ 本場分數";
  document.getElementById("resWave").textContent = `第 ${wave} 波`;
  document.getElementById("resScore").textContent = score;
  document.getElementById("resKeys").textContent = `+${sessionKeys} 把`;
  touchControls.classList.add("hidden");
  gameOverOverlay.classList.remove("hidden");
  bossBarWrap.classList.add("hidden");
}

function endVersusMatch() {
  gameState = "gameover";
  SoundFX.buy();
  // 雙人賽完賽獎勵經驗值！
  gainXp(65);
  let title = "🤝 勢均力敵！平手！";
  let emoji = "🤝";
  if (p1Score > p2Score) {
    title = myRole === "p1" ? "🏆 恭喜藍隊獲勝！" : "🎉 藍隊贏了，下次再拚！";
    emoji = myRole === "p1" ? "🏆" : "👏";
  } else if (p2Score > p1Score) {
    title = myRole === "p2" ? "🏆 恭喜粉紅隊獲勝！" : "🎉 粉紅隊贏了，下次再拚！";
    emoji = myRole === "p2" ? "🏆" : "👏";
  }
  document.getElementById("gameOverEmoji").textContent = emoji;
  document.getElementById("gameOverTitle").textContent = title;
  document.getElementById("gameOverSubtitle").textContent = "兩位小朋友都很棒！撿到的鑰匙都留著買新武器囉！";
  document.getElementById("resRow1Label").textContent = "🟦 藍隊得分";
  document.getElementById("resRow2Label").textContent = "🟥 粉紅隊得分";
  document.getElementById("resWave").textContent = `${p1Score} 分`;
  document.getElementById("resScore").textContent = `${p2Score} 分`;
  document.getElementById("resKeys").textContent = `+${sessionKeys} 把`;
  touchControls.classList.add("hidden");
  gameOverOverlay.classList.remove("hidden");
}

function updateHudNumbers() {
  if (!player) return;
  hpBarFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
  hpText.textContent = `${Math.ceil(player.hp)}/${player.maxHp}`;
  hudLevel.textContent = `Lv.${saveData.level}`;
  const xpPct = Math.min(100, (saveData.xp / getXpToNextLevel(saveData.level)) * 100);
  hudXpFill.style.width = `${xpPct}%`;
  hudKeys.textContent = saveData.keys;
  hudScore.textContent = score;
  vsP1Score.textContent = p1Score;
  vsP2Score.textContent = p2Score;
  vsTimerEl.textContent = `${Math.ceil(vsTimeLeft)}s`;

  const dashRatio = player.dashCd <= 0 ? 1 : 1 - player.dashCd / player.dashMaxCd;
  dashBarFill.style.width = `${Math.max(0, Math.min(100, dashRatio * 100))}%`;
}

// -------------------- 16. 畫面繪製（Render） --------------------
function drawStar(cx, cy, spikes, outerR, innerR, color) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawHero(hero, labelText) {
  if (!hero) return;
  // 衝刺殘影
  for (const tr of hero.dashTrail || []) {
    ctx.fillStyle = `rgba(77, 238, 234, ${tr.life * 2.2})`;
    ctx.beginPath();
    ctx.arc(tr.x, tr.y, hero.radius * 0.9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(hero.x, hero.y);

  // 泡泡重生保護罩（完全不血腥！）
  if (hero.respawnTimer > 0) {
    ctx.fillStyle = "rgba(120, 235, 255, 0.35)";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, hero.radius + 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = "14px Microsoft JhengHei";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("🫧 重生中", 0, -hero.radius - 20);
    ctx.restore();
    return;
  }

  if (hero.starPowerTime > 0) {
    ctx.strokeStyle = `hsl(${(Date.now() / 4) % 360}, 100%, 60%)`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, hero.radius + 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (hero.invulnTime > 0 && Math.floor(Date.now() / 60) % 2 === 0) ctx.globalAlpha = 0.5;

  // 英雄頭頂標籤（雙人模式清楚辨識藍隊／粉隊）
  if (labelText) {
    ctx.font = '800 13px "Microsoft JhengHei", sans-serif';
    ctx.textAlign = "center";
    ctx.fillStyle = hero.team === "p1" ? "#64d2ff" : "#ff85b3";
    ctx.fillText(labelText, 0, -hero.radius - 18);
  }

  // ---- 超帥立體「星際裝甲小英雄」造型（告別呆板圓球！） ----
  const mainCol = hero.team === "p1" ? "#2e86de" : "#ff477e";
  const lightCol = hero.team === "p1" ? "#54a0ff" : "#ff85b3";
  const capeCol = hero.team === "p1" ? "#00d2d3" : "#ffd54f";
  const stepSwing = Math.sin(hero.walkAnim || 0) * 5;

  // 1. 腳底立體陰影
  ctx.fillStyle = "rgba(0,0,0,0.32)";
  ctx.beginPath(); ctx.ellipse(0, 18, 18, 8, 0, 0, Math.PI * 2); ctx.fill();

  // 2. 旋轉至瞄準方向繪製身體、披風、推進靴、頭盔與超帥名槍
  ctx.rotate(hero.angle);

  // 隨風飄動的英雄披風
  ctx.fillStyle = capeCol;
  ctx.beginPath();
  ctx.moveTo(-8, -11);
  ctx.lineTo(-27 - Math.abs(stepSwing) * 0.5, -14 + stepSwing * 0.4);
  ctx.lineTo(-27 - Math.abs(stepSwing) * 0.5, 14 + stepSwing * 0.4);
  ctx.lineTo(-8, 11);
  ctx.closePath();
  ctx.fill();

  // 左右交替踏步的太空推進靴
  ctx.fillStyle = "#1e272e";
  ctx.beginPath(); ctx.roundRect(-9 + stepSwing, -18, 13, 8, 4); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-9 - stepSwing, 10, 13, 8, 4); ctx.fill();

  // 裝甲肩膀護盾（立體雙肩）
  ctx.fillStyle = mainCol;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(-12, -17, 20, 34, 9); ctx.fill(); ctx.stroke();

  // 胸前發光星核
  ctx.fillStyle = lightCol;
  ctx.beginPath(); ctx.roundRect(-7, -11, 14, 22, 6); ctx.fill();

  // 帥氣科幻頭盔＋反光護目鏡＋小天線
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(1, 0, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = mainCol;
  ctx.beginPath(); ctx.arc(-1, 0, 11.5, Math.PI * 0.45, Math.PI * 1.55); ctx.fill();
  // 發光能量護目鏡
  ctx.fillStyle = "#00f2fe";
  ctx.beginPath(); ctx.roundRect(4, -9, 10, 18, 5); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillRect(8, -6, 3, 7);

  // 雙手握著酷炫放大版名槍或神劍（尺寸放大 1.18 倍，超有氣勢！）
  ctx.save();
  ctx.translate(15, 6);
  if (hero.activeSlot === "gun") {
    const gun = getGunById(hero.gunId);
    drawWeaponShape(ctx, gun, true, 1.15);
    // 開火瞬間槍口炸出超帥星星能量火光！
    if (hero.muzzleFlash > 0) {
      drawStar(36, 0, 5, 13, 5, "#ffe600");
      drawStar(36, 0, 5, 7, 3, "#ffffff");
    }
  } else {
    drawWeaponShape(ctx, getMeleeById(hero.meleeId), false, 1.15);
  }
  ctx.restore();
  ctx.restore();
}

function renderGame() {
  const map = getSelectedMap();
  ctx.fillStyle = "#101526";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
  const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake * 1.4 : 0;
  ctx.translate(-camera.x + shakeX, -camera.y + shakeY);

  // 地板與格線
  ctx.fillStyle = map.floorColor;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  ctx.strokeStyle = map.gridColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let gx = 0; gx <= WORLD_W; gx += 64) { ctx.moveTo(gx, 0); ctx.lineTo(gx, WORLD_H); }
  for (let gy = 0; gy <= WORLD_H; gy += 64) { ctx.moveTo(0, gy); ctx.lineTo(WORLD_W, gy); }
  ctx.stroke();

  if (map.id === "space") {
    for (const s of starField) {
      ctx.fillStyle = `rgba(255,255,255,${s.a})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (map.hasLava) {
    const grad = ctx.createRadialGradient(WORLD_W / 2, WORLD_H / 2, 15, WORLD_W / 2, WORLD_H / 2, 125);
    grad.addColorStop(0, "rgba(255, 220, 70, 0.85)");
    grad.addColorStop(0.6, "rgba(255, 90, 20, 0.7)");
    grad.addColorStop(1, "rgba(255, 60, 0, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(WORLD_W / 2, WORLD_H / 2, 125, 0, Math.PI * 2); ctx.fill();
  }

  // 繪製各場地專屬豐富裝飾物（草地花朵、糖果珠、冰晶、太空光點）
  for (const d of mapDecor) {
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.rotate(d.rot);
    ctx.globalAlpha = 0.25;
    if (map.id === "meadow") {
      ctx.fillStyle = d.color;
      ctx.beginPath(); ctx.arc(0, 0, d.size * 0.45, 0, Math.PI * 2); ctx.fill();
    } else if (map.id === "ice") {
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
      ctx.strokeRect(-d.size / 2, -d.size / 2, d.size, d.size);
    } else if (map.id === "candy") {
      ctx.fillStyle = d.color;
      ctx.beginPath(); ctx.roundRect(-d.size / 2, -4, d.size, 8, 4); ctx.fill();
    } else {
      ctx.fillStyle = d.color;
      ctx.fillRect(-d.size / 2, -d.size / 2, d.size * 0.7, d.size * 0.7);
    }
    ctx.restore();
  }

  ctx.strokeStyle = "#ffd54f";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, WORLD_W - 6, WORLD_H - 6);

  // 先繪製動態障礙物的滑行軌道提示線，讓畫面動態層次更豐富！
  for (const obs of activeObstacles) {
    if (obs.move === "horizontal") {
      ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 6; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(obs.baseCx - obs.range, obs.baseCy); ctx.lineTo(obs.baseCx + obs.range, obs.baseCy); ctx.stroke();
      ctx.setLineDash([]);
    } else if (obs.move === "vertical") {
      ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 6; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(obs.baseCx, obs.baseCy - obs.range); ctx.lineTo(obs.baseCx, obs.baseCy + obs.range); ctx.stroke();
      ctx.setLineDash([]);
    } else if (obs.move === "orbit") {
      ctx.strokeStyle = "rgba(255,255,255,0.16)"; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
      ctx.beginPath(); ctx.arc(obs.baseCx, obs.baseCy, obs.range, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // 繪製立體主題障礙物（會動的掩體附帶發光箭頭／警示條！）
  for (const obs of activeObstacles) {
    ctx.fillStyle = "rgba(0,0,0,0.32)";
    ctx.beginPath(); ctx.roundRect(obs.x + 6, obs.y + 8, obs.w, obs.h, 10); ctx.fill();

    ctx.fillStyle = map.obstacleColor;
    ctx.beginPath(); ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 10); ctx.fill();

    // 內層高光條紋
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(obs.x + 8, obs.y + 8, obs.w - 16, 8);

    ctx.strokeStyle = map.obstacleBorder;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 10); ctx.stroke();

    if (obs.move !== "static") {
      ctx.fillStyle = "#ffd54f";
      ctx.beginPath(); ctx.arc(obs.x + obs.w / 2, obs.y + obs.h / 2, 6, 0, Math.PI * 2); ctx.fill();
    }
  }

  if (!player) { ctx.restore(); return; }

  for (const p of pickups) {
    const oy = Math.sin(p.bob) * 5;
    ctx.fillStyle = p.type === "key" ? "rgba(255, 213, 79, 0.32)" : "rgba(255, 107, 157, 0.32)";
    ctx.beginPath(); ctx.arc(p.x, p.y + oy, 18, 0, Math.PI * 2); ctx.fill();
    ctx.font = "24px sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(p.type === "key" ? "🔑" : p.type === "heart" ? "❤️" : "⭐", p.x, p.y + oy);
  }

  for (const s of slashEffects) {
    const alpha = Math.max(0, s.life / (s.maxLife || 1));
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.globalAlpha = alpha * 0.42;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, s.range, s.angle - s.arc / 2, s.angle + s.arc / 2);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.globalAlpha = alpha * 0.9;
    ctx.stroke();
    ctx.restore();
  }

  for (const e of enemies) {
    const bounce = Math.sin(e.wobble) * 2.5;
    const lookAng = e.aimAngle !== undefined ? e.aimAngle : Math.atan2(player.y - e.y, player.x - e.x);
    ctx.save();
    ctx.translate(e.x, e.y + bounce);

    // 底部立體陰影
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath(); ctx.ellipse(0, e.radius * 0.85, e.radius * 0.9, e.radius * 0.36, 0, 0, Math.PI * 2); ctx.fill();

    // 怪物酷炫護肩裝甲＋主身體（不再只是單調圓球！）
    ctx.save();
    ctx.rotate(lookAng);
    ctx.fillStyle = e.armor || "#2d3436";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(-e.radius * 0.7, -e.radius * 0.92, e.radius * 1.15, e.radius * 1.84, 8); ctx.fill(); ctx.stroke();

    // 怪物手裡拿著自己的酷炫武器跟玩家對打！
    ctx.save();
    ctx.translate(e.radius * 0.65, e.radius * 0.32);
    const enemyWeapon = e.wIsGun ? getGunById(e.wId) : getMeleeById(e.wId);
    drawWeaponShape(ctx, enemyWeapon, !!e.wIsGun, e.type === "boss" ? 1.55 : 0.95);
    ctx.restore();
    ctx.restore();

    // 卡通頭盔身體與炯炯有神表情
    ctx.fillStyle = e.hitFlash > 0 ? "#ffffff" : (e.slowTimer > 0 ? "#7ee8ff" : e.color);
    ctx.beginPath(); ctx.arc(0, 0, e.radius * 0.88, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "#ffffff"; ctx.stroke();

    const ex = Math.cos(lookAng) * e.radius * 0.24;
    const ey = Math.sin(lookAng) * e.radius * 0.24;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-e.radius * 0.28 + ex * 0.5, -3 + ey * 0.5, e.radius * 0.22, 0, Math.PI * 2);
    ctx.arc(e.radius * 0.28 + ex * 0.5, -3 + ey * 0.5, e.radius * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e272e";
    ctx.beginPath();
    ctx.arc(-e.radius * 0.28 + ex, -3 + ey, e.radius * 0.11, 0, Math.PI * 2);
    ctx.arc(e.radius * 0.28 + ex, -3 + ey, e.radius * 0.11, 0, Math.PI * 2);
    ctx.fill();

    if (e.type === "boss") {
      ctx.font = "32px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("👑", 0, -e.radius - 12);
    }
    if (e.hp < e.maxHp && e.type !== "boss") {
      const bw = e.radius * 2;
      ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(-bw / 2, -e.radius - 14, bw, 6);
      ctx.fillStyle = "#38ef7d"; ctx.fillRect(-bw / 2, -e.radius - 14, bw * Math.max(0, e.hp / e.maxHp), 6);
    }
    ctx.restore();
  }

  // 繪製己方與對手英雄
  if (gameMode === "vs" && rival) {
    drawHero(rival, rival.team === "p1" ? "🟦 藍隊對手" : "🟥 粉隊對手");
    drawHero(player, player.team === "p1" ? "🟦 你（藍隊）" : "🟥 你（粉隊）");
  } else {
    drawHero(player, "");
  }

  for (const b of bullets) {
    if (b.isWave) {
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.angle);
      ctx.strokeStyle = b.color; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(-8, 0, 22, -Math.PI * 0.42, Math.PI * 0.42); ctx.stroke();
      ctx.restore();
    } else {
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(b.x - b.radius * 0.25, b.y - b.radius * 0.25, b.radius * 0.35, 0, Math.PI * 2); ctx.fill();
    }
  }

  for (const eb of enemyBullets) {
    ctx.fillStyle = eb.color;
    ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
  }

  for (const pt of particles) {
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    if (pt.isStar) drawStar(pt.x, pt.y, 5, pt.size * 1.4, pt.size * 0.6, pt.color);
    else { ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;

  for (const ft of floatingTexts) {
    ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
    ctx.font = `900 ${ft.size}px "Microsoft JhengHei", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = "#000000"; ctx.fillText(ft.text, ft.x + 2, ft.y + 2);
    ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

// -------------------- 17. 鍵盤、滑鼠與手機虛擬搖桿事件 --------------------
function triggerDash() {
  if (gameState !== "playing" || !player) return;
  const { mx, my } = getLocalMoveInput();
  if (gameMode === "vs" && myRole === "p2") {
    SoundFX.dash();
    wsSend({ type: "p2_input", input: { dashReq: true, moveX: mx, moveY: my } });
  } else {
    executeDashForHero(player, mx, my);
  }
}

function switchWeapon(slot) {
  if (!player) return;
  player.activeSlot = slot;
  SoundFX.pop();
  updateHudWeaponSlots();
}

window.addEventListener("keydown", e => {
  keysPressed[e.code] = true;
  if (gameState === "playing") {
    if (e.code === "Digit1") switchWeapon("gun");
    if (e.code === "Digit2") switchWeapon("melee");
    if (e.code === "KeyQ") switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
    if (e.code === "Space") { e.preventDefault(); triggerDash(); }
    if (e.code === "Escape" && gameMode === "solo") togglePause();
  } else if (gameState === "paused" && e.code === "Escape") {
    togglePause();
  }
});

window.addEventListener("keyup", e => { keysPressed[e.code] = false; });
canvas.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
canvas.addEventListener("mousedown", e => {
  if (gameState !== "playing") return;
  SoundFX.init();
  if (e.button === 0) mouse.down = true;
  if (e.button === 2) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
});
window.addEventListener("mouseup", e => { if (e.button === 0) mouse.down = false; });
canvas.addEventListener("contextmenu", e => e.preventDefault());

// ---- 手機／iPad 虛擬搖桿觸控處理 ----
const joystickZone = document.getElementById("joystickZone");
const joystickKnob = document.getElementById("joystickKnob");

function handleJoyMove(clientX, clientY) {
  const rect = joystickZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = 46;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyState.dx = dx / maxR;
  joyState.dy = dy / maxR;
}

joystickZone.addEventListener("touchstart", e => {
  e.preventDefault();
  SoundFX.init();
  const t = e.changedTouches[0];
  joyState.active = true;
  joyState.id = t.identifier;
  handleJoyMove(t.clientX, t.clientY);
}, { passive: false });

joystickZone.addEventListener("touchmove", e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === joyState.id) handleJoyMove(t.clientX, t.clientY);
  }
}, { passive: false });

function endJoy(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === joyState.id) {
      joyState.active = false;
      joyState.id = null;
      joyState.dx = 0;
      joyState.dy = 0;
      joystickKnob.style.transform = "translate(0px, 0px)";
    }
  }
}
joystickZone.addEventListener("touchend", endJoy);
joystickZone.addEventListener("touchcancel", endJoy);

// 右側觸控攻擊／換槍刀／衝刺大按鈕
const btnTouchFire = document.getElementById("btnTouchFire");
btnTouchFire.addEventListener("touchstart", e => { e.preventDefault(); SoundFX.init(); touchFiring = true; }, { passive: false });
btnTouchFire.addEventListener("touchend", e => { e.preventDefault(); touchFiring = false; }, { passive: false });
btnTouchFire.addEventListener("mousedown", () => { SoundFX.init(); touchFiring = true; });
window.addEventListener("mouseup", () => { touchFiring = false; });

document.getElementById("btnTouchSwitch").addEventListener("touchstart", e => {
  e.preventDefault();
  if (player) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
}, { passive: false });
document.getElementById("btnTouchSwitch").addEventListener("click", () => {
  if (player) switchWeapon(player.activeSlot === "gun" ? "melee" : "gun");
});

document.getElementById("btnTouchDash").addEventListener("touchstart", e => {
  e.preventDefault();
  triggerDash();
}, { passive: false });
document.getElementById("btnTouchDash").addEventListener("click", triggerDash);

// ---- 面板切換按鈕 ----
slotGun.addEventListener("click", () => switchWeapon("gun"));
slotMelee.addEventListener("click", () => switchWeapon("melee"));

function openShop(returnTo) {
  shopReturnState = returnTo;
  if (gameState === "playing") gameState = "paused";
  pauseOverlay.classList.add("hidden");
  lobbyOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  renderShop();
  shopOverlay.classList.remove("hidden");
}

function closeShop() {
  shopOverlay.classList.add("hidden");
  if (shopReturnState === "playing") gameState = "playing";
  else if (shopReturnState === "gameover") gameOverOverlay.classList.remove("hidden");
  else { renderLobby(); lobbyOverlay.classList.remove("hidden"); }
}

function togglePause() {
  if (gameState === "playing") { gameState = "paused"; pauseOverlay.classList.remove("hidden"); }
  else if (gameState === "paused") { gameState = "playing"; pauseOverlay.classList.add("hidden"); }
}

function backToLobby() {
  cleanupPeer();
  gameState = "lobby";
  gameMode = "solo";
  player = null;
  rival = null;
  hudTop.classList.add("hidden");
  hudBottom.classList.add("hidden");
  touchControls.classList.add("hidden");
  bossBarWrap.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  gameOverOverlay.classList.add("hidden");
  shopOverlay.classList.add("hidden");
  mpOverlay.classList.add("hidden");
  activeMapId = saveData.selectedMap;
  buildMapObstacles();
  renderLobby();
  lobbyOverlay.classList.remove("hidden");
}

document.getElementById("btnStartGame").addEventListener("click", startSoloGame);
document.getElementById("btnLobbyShop").addEventListener("click", () => openShop("lobby"));
document.getElementById("btnOpenShopInGame").addEventListener("click", () => openShop("playing"));
document.getElementById("btnPauseShop").addEventListener("click", () => openShop("playing"));
document.getElementById("btnOverShop").addEventListener("click", () => openShop("gameover"));
document.getElementById("btnCloseShop").addEventListener("click", closeShop);

// 打開雙人連線配對視窗（免開電腦伺服器，直接點對點連線！）
function openMultiplayerModal(prefillCode = "") {
  SoundFX.init();
  lobbyOverlay.classList.add("hidden");
  mpEntryView.classList.remove("hidden");
  mpWaitingView.classList.add("hidden");
  mpOverlay.classList.remove("hidden");
  if (prefillCode) {
    document.getElementById("inputRoomCode").value = prefillCode;
    setMpStatus(`🎉 已幫你填好房號 ${prefillCode}！點右下角「加入房間開戰」立刻開打！`);
  } else {
    setMpStatus("✅ 免開電腦伺服器！支援 Wi-Fi 與 4G／5G，輸入 4 碼房號馬上雙打！");
  }
}

document.getElementById("btnOpenMultiplayer").addEventListener("click", () => {
  openMultiplayerModal();
});

document.getElementById("btnCloseMp").addEventListener("click", () => {
  cleanupPeer();
  mpOverlay.classList.add("hidden");
  lobbyOverlay.classList.remove("hidden");
});

document.getElementById("btnCreateRoom").addEventListener("click", () => {
  SoundFX.pop();
  createP2PRoom();
});

document.getElementById("btnJoinRoom").addEventListener("click", () => {
  const code = document.getElementById("inputRoomCode").value.trim();
  if (code.length !== 4) {
    setMpStatus("⚠️ 請輸入 4 位數房間號碼喔！", true);
    return;
  }
  SoundFX.pop();
  joinP2PRoom(code);
});

document.getElementById("btnCancelRoom").addEventListener("click", () => {
  cleanupPeer();
  mpWaitingView.classList.add("hidden");
  mpEntryView.classList.remove("hidden");
  setMpStatus("✅ 已取消等待，可以重新開房或加入房間！");
});

document.getElementById("tabGuns").addEventListener("click", () => { currentShopTab = "guns"; renderShop(); });
document.getElementById("tabMelees").addEventListener("click", () => { currentShopTab = "melees"; renderShop(); });

document.getElementById("btnPause").addEventListener("click", togglePause);
document.getElementById("btnResume").addEventListener("click", togglePause);
document.getElementById("btnBackLobby").addEventListener("click", backToLobby);
document.getElementById("btnOverLobby").addEventListener("click", backToLobby);

document.getElementById("btnRestart").addEventListener("click", () => {
  if (gameMode === "vs") {
    cleanupPeer();
    gameOverOverlay.classList.add("hidden");
    openMultiplayerModal();
  } else {
    startSoloGame();
  }
});

document.getElementById("btnSound").addEventListener("click", () => {
  SoundFX.enabled = !SoundFX.enabled;
  document.getElementById("btnSound").textContent = SoundFX.enabled ? "🔊" : "🔇";
});

document.getElementById("btnToggleTouch").addEventListener("click", () => {
  touchEnabled = !touchEnabled;
  touchControls.classList.toggle("hidden", !touchEnabled || gameState !== "playing");
});

// ---- Energy《星期五晚上》單一直接播放按鈕綁定 ----
document.getElementById("btnLobbyMusic").addEventListener("click", () => {
  SoundFX.init();
  EnergyMusicPlayer.toggle();
});
document.getElementById("btnMusicBox").addEventListener("click", () => {
  SoundFX.init();
  EnergyMusicPlayer.toggle();
});

// -------------------- 18. 主迴圈啟動 --------------------
let lastTime = performance.now();
function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (gameState === "playing") updateGame(dt);
  renderGame();
  requestAnimationFrame(gameLoop);
}

loadSave();
activeMapId = saveData.selectedMap;
buildMapObstacles();
renderLobby();
requestAnimationFrame(gameLoop);

// 若對方是掃描 QR Code 帶著 ?room=XXXX 打開遊戲，自動打開加入畫面並填好 4 碼房號！
const urlRoom = new URLSearchParams(location.search).get("room");
if (urlRoom && /^\d{4}$/.test(urlRoom)) {
  openMultiplayerModal(urlRoom);
}
