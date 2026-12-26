// =========================================================================
// 🌟 星際特攻隊：50 把專屬武器庫（25 種獨特造型槍 ＋ 25 種獨特造型刀）
// 每把武器皆有專屬外觀形狀、等級解鎖門檻、鑰匙價格與零血腥炫彩特效
// =========================================================================

// -------------------- 1. 25 種槍類武器 --------------------
const GUN_WEAPONS = [
  { id: "water_pistol", name: "泡泡水槍", icon: "🔫", reqLevel: 1, cost: 0, role: "入門速射", desc: "透明水箱造型，發射輕快彩色高壓水球！", shape: "water", primary: "#4deeea", accent: "#ffffff", damage: 20, cooldown: 0.23, speed: 680, pellets: 1, spread: 0.04, bulletRadius: 7, color: "#4deeea", pierce: 0, splash: 0, slow: false, powerBar: 18, speedBar: 68 },
  { id: "marble_blaster", name: "彈珠連發槍", icon: "🫧", reqLevel: 1, cost: 5, role: "快速連彈", desc: "圓滾滾彈珠砲管，射速比水槍更快更穩！", shape: "blaster", primary: "#55efc4", accent: "#ffeaa7", damage: 22, cooldown: 0.19, speed: 720, pellets: 1, spread: 0.05, bulletRadius: 7, color: "#55efc4", pierce: 0, splash: 0, slow: false, powerBar: 22, speedBar: 76 },
  { id: "rainbow_shotgun", name: "彩虹散彈槍", icon: "🌈", reqLevel: 1, cost: 8, role: "五連散射", desc: "雙管寬口散彈槍，一次射出 5 顆彩虹星彈！", shape: "shotgun", primary: "#ff6b9d", accent: "#ffd54f", damage: 15, cooldown: 0.54, speed: 620, pellets: 5, spread: 0.36, bulletRadius: 6, color: "#ff6b9d", pierce: 0, splash: 0, slow: false, powerBar: 34, speedBar: 46 },
  { id: "twin_revolver", name: "雙子星左輪", icon: "⭐", reqLevel: 2, cost: 12, role: "雙彈齊發", desc: "酷炫星輪轉軸造型，每次扣扳機連射 2 發金星！", shape: "revolver", primary: "#fdcb6e", accent: "#e17055", damage: 23, cooldown: 0.30, speed: 760, pellets: 2, spread: 0.10, bulletRadius: 7, color: "#ffd54f", pierce: 0, splash: 0, slow: false, powerBar: 38, speedBar: 66 },
  { id: "honey_gun", name: "蜂蜜泡泡槍", icon: "🍯", reqLevel: 2, cost: 15, role: "減速控場", desc: "六角蜂巢槍口，打中怪物會黏呼呼變超慢！", shape: "hive", primary: "#f9ca24", accent: "#f0932b", damage: 25, cooldown: 0.25, speed: 660, pellets: 1, spread: 0.04, bulletRadius: 9, color: "#f9ca24", pierce: 0, splash: 0, slow: true, powerBar: 40, speedBar: 68 },
  { id: "lightning_laser", name: "閃電雷射槍", icon: "⚡", reqLevel: 2, cost: 18, role: "三體穿透", desc: "發光高壓雷射管，閃電光彈一次穿透 3 隻怪物！", shape: "laser", primary: "#ffe600", accent: "#00d2d3", damage: 32, cooldown: 0.32, speed: 960, pellets: 1, spread: 0.01, bulletRadius: 8, color: "#ffe600", pierce: 3, splash: 0, slow: false, powerBar: 46, speedBar: 64 },
  { id: "sonic_blaster", name: "音浪擴音炮", icon: "📢", reqLevel: 3, cost: 22, role: "寬幅音波", desc: "大喇叭音樂造型，射出超大顆穿透音樂泡泡！", shape: "horn", primary: "#a29bfe", accent: "#fd79a8", damage: 34, cooldown: 0.36, speed: 640, pellets: 2, spread: 0.18, bulletRadius: 11, color: "#a29bfe", pierce: 2, splash: 0, slow: false, powerBar: 50, speedBar: 60 },
  { id: "emerald_sniper", name: "翡翠狙擊槍", icon: "🎯", reqLevel: 3, cost: 26, role: "超速穿透", desc: "超長狙擊管加瞄準鏡，一發穿透整排超痛！", shape: "sniper", primary: "#00b894", accent: "#dfe6e9", damage: 64, cooldown: 0.56, speed: 1180, pellets: 1, spread: 0.005, bulletRadius: 7, color: "#00cec9", pierce: 4, splash: 0, slow: false, powerBar: 60, speedBar: 44 },
  { id: "frost_rifle", name: "冰晶冷凍槍", icon: "❄️", reqLevel: 3, cost: 30, role: "三連急凍", desc: "冰柱水晶步槍，連射三發冰晶把怪物凍成冰塊！", shape: "crystal", primary: "#74b9ff", accent: "#ffffff", damage: 22, cooldown: 0.34, speed: 740, pellets: 3, spread: 0.22, bulletRadius: 7, color: "#7ee8ff", pierce: 1, splash: 0, slow: true, powerBar: 56, speedBar: 64 },
  { id: "candy_bazooka", name: "糖果火箭筒", icon: "🚀", reqLevel: 4, cost: 35, role: "煙火轟炸", desc: "紅白條紋火箭炮，炸開超華麗彩虹煙火範圍傷！", shape: "bazooka", primary: "#ff9f43", accent: "#ff6b9d", damage: 56, cooldown: 0.70, speed: 520, pellets: 1, spread: 0.02, bulletRadius: 13, color: "#ff9f43", pierce: 0, splash: 112, slow: false, powerBar: 66, speedBar: 38 },
  { id: "neon_smg", name: "霓虹衝鋒槍", icon: "👾", reqLevel: 4, cost: 40, role: "超快連發", desc: "酷炫霓虹短槍身，子彈像雨點一樣狂噴！", shape: "smg", primary: "#ff477e", accent: "#00f2fe", damage: 17, cooldown: 0.11, speed: 790, pellets: 1, spread: 0.10, bulletRadius: 6, color: "#ff477e", pierce: 0, splash: 0, slow: false, powerBar: 58, speedBar: 94 },
  { id: "plasma_crossbow", name: "光能十字弓", icon: "🏹", reqLevel: 4, cost: 46, role: "三矢貫穿", desc: "未來科技發光弓弩，一次射出 3 支穿透光箭！", shape: "crossbow", primary: "#00f2fe", accent: "#feca57", damage: 30, cooldown: 0.38, speed: 880, pellets: 3, spread: 0.20, bulletRadius: 7, color: "#00f2fe", pierce: 3, splash: 0, slow: false, powerBar: 64, speedBar: 62 },
  { id: "flame_cannon", name: "火焰噴射星炮", icon: "🔥", reqLevel: 5, cost: 52, role: "烈焰扇彈", desc: "雙槽噴火口造型，噴出滾燙星星火球海！", shape: "flamer", primary: "#ff5e57", accent: "#ffdd59", damage: 19, cooldown: 0.15, speed: 600, pellets: 2, spread: 0.24, bulletRadius: 9, color: "#ff5e57", pierce: 1, splash: 0, slow: false, powerBar: 68, speedBar: 86 },
  { id: "unicorn_blaster", name: "獨角獸彩虹槍", icon: "🦄", reqLevel: 5, cost: 58, role: "七彩爆發", desc: "螺旋彩虹角造型，一次轟出 6 顆炫彩星星彈！", shape: "unicorn", primary: "#ff9ff3", accent: "#48dbfb", damage: 22, cooldown: 0.44, speed: 700, pellets: 6, spread: 0.38, bulletRadius: 7, color: "#ff9ff3", pierce: 1, splash: 0, slow: false, powerBar: 72, speedBar: 56 },
  { id: "star_minigun", name: "星辰加特林", icon: "🌟", reqLevel: 6, cost: 65, role: "六管彈幕", desc: "霸氣多管旋轉加特林，超狂極速掃射全場！", shape: "minigun", primary: "#74ee15", accent: "#ffe600", damage: 21, cooldown: 0.08, speed: 840, pellets: 1, spread: 0.11, bulletRadius: 6, color: "#74ee15", pierce: 1, splash: 0, slow: false, powerBar: 76, speedBar: 100 },
  { id: "tesla_coil", name: "特斯拉電弧槍", icon: "🔋", reqLevel: 6, cost: 72, role: "閃電麻痺", desc: "雙線圈閃電槍，射出穿透電球還能讓敵人減速！", shape: "tesla", primary: "#18dcff", accent: "#fff200", damage: 38, cooldown: 0.26, speed: 940, pellets: 2, spread: 0.12, bulletRadius: 8, color: "#18dcff", pierce: 4, splash: 0, slow: true, powerBar: 78, speedBar: 74 },
  { id: "sakura_rifle", name: "櫻花風暴步槍", icon: "🌸", reqLevel: 7, cost: 80, role: "花瓣連射", desc: "優雅櫻花粉長槍，高速射出 4 枚旋轉花瓣星彈！", shape: "rifle", primary: "#ffb8b8", accent: "#ff3838", damage: 25, cooldown: 0.28, speed: 820, pellets: 4, spread: 0.26, bulletRadius: 7, color: "#ffb8b8", pierce: 2, splash: 0, slow: false, powerBar: 80, speedBar: 74 },
  { id: "gold_double_cannon", name: "黃金雙管重炮", icon: "🏆", reqLevel: 7, cost: 90, role: "雙發煙火", desc: "閃耀純金雙砲管，一次發射 2 顆爆炸煙火炮彈！", shape: "double_cannon", primary: "#ffd54f", accent: "#ff9f43", damage: 48, cooldown: 0.56, speed: 620, pellets: 2, spread: 0.14, bulletRadius: 11, color: "#ffd54f", pierce: 0, splash: 95, slow: false, powerBar: 84, speedBar: 48 },
  { id: "railgun", name: "軌道磁能炮", icon: "🛰️", reqLevel: 8, cost: 100, role: "極速光柱", desc: "科幻雙軌電磁砲，超巨貫穿光彈一砲清一條路！", shape: "railgun", primary: "#00d2d3", accent: "#ffffff", damage: 92, cooldown: 0.48, speed: 1280, pellets: 1, spread: 0.005, bulletRadius: 12, color: "#4deeea", pierce: 8, splash: 60, slow: false, powerBar: 88, speedBar: 54 },
  { id: "ocean_cannon", name: "深海鯨魚巨炮", icon: "🐳", reqLevel: 8, cost: 110, role: "冰浪巨爆", desc: "可愛藍鯨造型大砲，轟出超大水柱炸彈＋減速！", shape: "whale", primary: "#0984e3", accent: "#74b9ff", damage: 64, cooldown: 0.50, speed: 600, pellets: 2, spread: 0.18, bulletRadius: 13, color: "#74b9ff", pierce: 0, splash: 120, slow: true, powerBar: 88, speedBar: 52 },
  { id: "dragon_cannon", name: "烈焰龍首神炮", icon: "🐲", reqLevel: 9, cost: 125, role: "五炎龍息", desc: "霸氣金紅龍頭造型，一口噴出 5 發爆炸龍炎彈！", shape: "dragon_gun", primary: "#ff4757", accent: "#ffd54f", damage: 34, cooldown: 0.38, speed: 740, pellets: 5, spread: 0.30, bulletRadius: 10, color: "#ff6348", pierce: 1, splash: 68, slow: false, powerBar: 92, speedBar: 64 },
  { id: "phoenix_rifle", name: "鳳凰光翼步槍", icon: "🦅", reqLevel: 10, cost: 140, role: "極速金羽", desc: "金色展翅光翼槍身，超高射速 3 連穿透光彈！", shape: "winged_gun", primary: "#ffa502", accent: "#ff6b81", damage: 32, cooldown: 0.18, speed: 940, pellets: 3, spread: 0.16, bulletRadius: 8, color: "#ffa502", pierce: 3, splash: 0, slow: false, powerBar: 94, speedBar: 88 },
  { id: "aurora_prism", name: "極光棱鏡光炮", icon: "💎", reqLevel: 11, cost: 160, role: "七彩極光", desc: "鑽石棱鏡折射造型，同時發射 7 道穿透極光彈！", shape: "prism", primary: "#7bed9f", accent: "#70a1ff", damage: 30, cooldown: 0.30, speed: 920, pellets: 7, spread: 0.42, bulletRadius: 8, color: "#7bed9f", pierce: 3, splash: 0, slow: true, powerBar: 96, speedBar: 76 },
  { id: "galaxy_cannon", name: "銀河星雲巨炮", icon: "🌌", reqLevel: 12, cost: 185, role: "星雲三爆", desc: "旋轉土星環能量炮，三連發超巨穿透星雲煙火！", shape: "galaxy", primary: "#c56cf0", accent: "#4deeea", damage: 56, cooldown: 0.34, speed: 780, pellets: 3, spread: 0.22, bulletRadius: 13, color: "#e0aaff", pierce: 2, splash: 100, slow: false, powerBar: 98, speedBar: 74 },
  { id: "cosmic_king_cannon", name: "宇宙王者神炮", icon: "👑", reqLevel: 15, cost: 220, role: "終極第25號神槍", desc: "最高殿堂皇冠雙翼神炮！五連極速穿透彩虹大煙火！", shape: "king_cannon", primary: "#ffd54f", accent: "#ff6b9d", damage: 52, cooldown: 0.22, speed: 900, pellets: 5, spread: 0.28, bulletRadius: 12, color: "#ffd54f", pierce: 3, splash: 96, slow: true, powerBar: 100, speedBar: 92 }
];

// -------------------- 2. 25 種刀類武器（全部皆可劈開子彈！） --------------------
const MELEE_WEAPONS = [
  { id: "wood_sword", name: "木頭冒險劍", icon: "🗡️", reqLevel: 1, cost: 0, role: "勇者起點", desc: "經典木頭寬劍，揮舞即可輕鬆劈開敵人子彈！", shape: "broad", primary: "#e0a96d", accent: "#8d5524", damage: 36, cooldown: 0.36, range: 92, arc: Math.PI * 0.72, color: "#f7c57b", slowEffect: false, waveCount: 0, powerBar: 18, speedBar: 65 },
  { id: "candy_blade", name: "拐杖糖果劍", icon: "🍭", reqLevel: 1, cost: 5, role: "甜蜜快斬", desc: "紅白條紋拐杖糖造型，揮得超快又可愛！", shape: "cane", primary: "#ff6b9d", accent: "#ffffff", damage: 40, cooldown: 0.28, range: 98, arc: Math.PI * 0.78, color: "#ff85b3", slowEffect: false, waveCount: 0, powerBar: 24, speedBar: 78 },
  { id: "bamboo_blade", name: "翡翠竹葉刀", icon: "🎋", reqLevel: 1, cost: 8, role: "輕盈連擊", desc: "修長翠綠竹劍造型，極輕超快連砍不停！", shape: "katana", primary: "#2ecc71", accent: "#a3e4d7", damage: 42, cooldown: 0.23, range: 108, arc: Math.PI * 0.80, color: "#55efc4", slowEffect: false, waveCount: 0, powerBar: 28, speedBar: 86 },
  { id: "light_saber", name: "光速藍光劍", icon: "⚔️", reqLevel: 2, cost: 12, role: "星際光刃", desc: "發光能量電漿光劍！超帥藍光極速連斬！", shape: "saber", primary: "#00f2fe", accent: "#ffffff", damage: 48, cooldown: 0.21, range: 118, arc: Math.PI * 0.86, color: "#00f2fe", slowEffect: false, waveCount: 0, powerBar: 36, speedBar: 92 },
  { id: "pixel_sword", name: "像素方塊大劍", icon: "🧱", reqLevel: 2, cost: 15, role: "方塊重擊", desc: "經典鑽石方塊積木劍，打擊感扎實威力大！", shape: "pixel", primary: "#00d2d3", accent: "#54a0ff", damage: 58, cooldown: 0.32, range: 114, arc: Math.PI * 0.88, color: "#48dbfb", slowEffect: false, waveCount: 0, powerBar: 42, speedBar: 68 },
  { id: "pirate_cutlass", name: "海盜彎月刀", icon: "🏴‍☠️", reqLevel: 2, cost: 18, role: "弧形大斬", desc: "黃金護手弧形海盜彎刀，斬擊角度超廣！", shape: "cutlass", primary: "#dfe6e9", accent: "#ffd54f", damage: 56, cooldown: 0.28, range: 120, arc: Math.PI * 1.05, color: "#ffeaa7", slowEffect: false, waveCount: 0, powerBar: 45, speedBar: 74 },
  { id: "frost_cleaver", name: "冰霜大砍刀", icon: "❄️", reqLevel: 3, cost: 22, role: "寒冰減速", desc: "超寬冰晶巨刃，被砍到的怪物通通結冰變慢！", shape: "cleaver", primary: "#74b9ff", accent: "#ffffff", damage: 64, cooldown: 0.36, range: 128, arc: Math.PI * 1.12, color: "#7ee8ff", slowEffect: true, waveCount: 0, powerBar: 50, speedBar: 62 },
  { id: "thunder_spear", name: "閃電長矛刃", icon: "⚡", reqLevel: 3, cost: 26, role: "超遠突刺", desc: "超長金色閃電長矛，離怪物遠遠就能輕鬆戳到！", shape: "spear", primary: "#ffe600", accent: "#00f2fe", damage: 62, cooldown: 0.26, range: 152, arc: Math.PI * 0.65, color: "#ffe600", slowEffect: false, waveCount: 0, powerBar: 54, speedBar: 78 },
  { id: "sakura_katana", name: "櫻花武士刀", icon: "🌸", reqLevel: 3, cost: 30, role: "瞬影連斬", desc: "粉紅細長武士刀，攻速全場最快之一！", shape: "katana", primary: "#ff9ff3", accent: "#ff6b9d", damage: 56, cooldown: 0.17, range: 122, arc: Math.PI * 0.90, color: "#ff9ff3", slowEffect: false, waveCount: 0, powerBar: 56, speedBar: 98 },
  { id: "knight_sword", name: "黃金騎士聖劍", icon: "🛡️", reqLevel: 4, cost: 35, role: "王者巨斬", desc: "鑲嵌紅寶石的騎士寬劍，攻守兼備超威風！", shape: "knight", primary: "#ffd54f", accent: "#ff4757", damage: 72, cooldown: 0.30, range: 128, arc: Math.PI * 1.05, color: "#ffd54f", slowEffect: false, waveCount: 0, powerBar: 60, speedBar: 72 },
  { id: "twin_saber", name: "雙頭能量光刃", icon: "💫", reqLevel: 4, cost: 40, role: "360度旋風", desc: "前後雙刃發光光劍，一揮直接 360 度全周保護！", shape: "twinsaber", primary: "#ff477e", accent: "#4deeea", damage: 66, cooldown: 0.26, range: 124, arc: Math.PI * 2, color: "#ff6b9d", slowEffect: false, waveCount: 0, powerBar: 64, speedBar: 80 },
  { id: "star_hammer", name: "雷神星光戰鎚", icon: "🔨", reqLevel: 4, cost: 46, role: "重鎚震波", desc: "發光巨星戰鎚，超猛擊退加上衝擊星波！", shape: "hammer", primary: "#a29bfe", accent: "#ffd54f", damage: 84, cooldown: 0.40, range: 132, arc: Math.PI * 1.25, color: "#c56cf0", slowEffect: true, waveCount: 1, powerBar: 68, speedBar: 54 },
  { id: "dragon_katana", name: "烈焰龍紋太刀", icon: "🐉", reqLevel: 5, cost: 52, role: "火焰劍氣", desc: "赤紅龍紋長太刀，揮刀同時飛出穿透火焰劍氣波！", shape: "katana", primary: "#ff5e57", accent: "#ffd54f", damage: 76, cooldown: 0.28, range: 132, arc: Math.PI * 0.96, color: "#ff5e57", slowEffect: false, waveCount: 1, powerBar: 72, speedBar: 78 },
  { id: "trident_blade", name: "海王三叉戟", icon: "🔱", reqLevel: 5, cost: 58, role: "雙浪水波", desc: "黃金三尖海神叉，揮舞飛出 2 道冰涼水浪波！", shape: "trident", primary: "#00d2d3", accent: "#ffd54f", damage: 74, cooldown: 0.29, range: 148, arc: Math.PI * 0.90, color: "#00d2d3", slowEffect: true, waveCount: 2, powerBar: 74, speedBar: 76 },
  { id: "star_scythe", name: "星辰月牙鐮刀", icon: "🌙", reqLevel: 6, cost: 65, role: "巨月收割", desc: "超帥彎月長鐮刀，超大扇形範圍加月牙光波！", shape: "scythe", primary: "#c56cf0", accent: "#ffe600", damage: 86, cooldown: 0.30, range: 146, arc: Math.PI * 1.30, color: "#e0aaff", slowEffect: false, waveCount: 2, powerBar: 78, speedBar: 74 },
  { id: "mecha_sawblade", name: "機甲光能電鋸", icon: "⚙️", reqLevel: 6, cost: 72, role: "極速鋸斬", desc: "發光齒輪機甲光刃，連砍速度無人能擋！", shape: "saw", primary: "#74ee15", accent: "#ff9f43", damage: 64, cooldown: 0.15, range: 126, arc: Math.PI * 0.95, color: "#74ee15", slowEffect: false, waveCount: 1, powerBar: 80, speedBar: 100 },
  { id: "blizzard_axe", name: "暴風雪晶巨斧", icon: "🪓", reqLevel: 7, cost: 80, role: "雙斧寒流", desc: "霸氣雙面冰雪戰斧，冰凍全場並飛出雙道冰浪！", shape: "axe", primary: "#18dcff", accent: "#ffffff", damage: 94, cooldown: 0.34, range: 140, arc: Math.PI * 1.35, color: "#7ee8ff", slowEffect: true, waveCount: 2, powerBar: 84, speedBar: 68 },
  { id: "crescent_blade", name: "暗夜星月雙刃", icon: "✨", reqLevel: 7, cost: 90, role: "雙月飛斬", desc: "紫金星月彎刃，極速雙斬加 2 道月牙光波！", shape: "crescent", primary: "#7158e2", accent: "#ffd54f", damage: 82, cooldown: 0.22, range: 136, arc: Math.PI * 1.15, color: "#a29bfe", slowEffect: false, waveCount: 2, powerBar: 86, speedBar: 88 },
  { id: "dragon_greatsword", name: "巨龍烈焰重劍", icon: "🔥", reqLevel: 8, cost: 100, role: "三道火浪", desc: "超寬巨龍炎劍，揮下去直接飛出 3 道火焰巨浪！", shape: "greatsword", primary: "#ff3838", accent: "#ffaf40", damage: 106, cooldown: 0.32, range: 148, arc: Math.PI * 1.25, color: "#ff6348", slowEffect: false, waveCount: 3, powerBar: 90, speedBar: 72 },
  { id: "crystal_excalibur", name: "水晶菱形聖劍", icon: "💎", reqLevel: 8, cost: 110, role: "鑽石星芒", desc: "閃耀鑽石結晶巨劍，3 道冰晶穿透劍氣超華麗！", shape: "crystal_sword", primary: "#48dbfb", accent: "#ff9ff3", damage: 98, cooldown: 0.26, range: 144, arc: Math.PI * 1.25, color: "#4deeea", slowEffect: true, waveCount: 3, powerBar: 90, speedBar: 82 },
  { id: "neon_odachi", name: "霓虹超長大太刀", icon: "🌈", reqLevel: 9, cost: 125, role: "超遠大刀", desc: "超長霓虹發光大太刀，攻擊半徑極大＋3 道光波！", shape: "odachi", primary: "#00f2fe", accent: "#ff477e", damage: 104, cooldown: 0.24, range: 168, arc: Math.PI * 1.15, color: "#00f2fe", slowEffect: false, waveCount: 3, powerBar: 92, speedBar: 86 },
  { id: "phoenix_sword", name: "鳳凰金翼神劍", icon: "🦅", reqLevel: 10, cost: 140, role: "全周金翼", desc: "火焰羽翼護手神劍，360 度全周斬＋3 道金羽波！", shape: "winged_sword", primary: "#ffa502", accent: "#ff4757", damage: 112, cooldown: 0.25, range: 152, arc: Math.PI * 2, color: "#ffa502", slowEffect: false, waveCount: 3, powerBar: 94, speedBar: 86 },
  { id: "aurora_blade", name: "極光星輝長刃", icon: "🌠", reqLevel: 11, cost: 160, role: "極光四連", desc: "七彩極光流轉巨劍，冰凍減速＋4 道極光劍氣！", shape: "crystal_sword", primary: "#7bed9f", accent: "#70a1ff", damage: 118, cooldown: 0.24, range: 158, arc: Math.PI * 1.5, color: "#7bed9f", slowEffect: true, waveCount: 4, powerBar: 96, speedBar: 88 },
  { id: "starlight_excalibur", name: "銀河星河神劍", icon: "🌌", reqLevel: 12, cost: 185, role: "星河守護", desc: "星河寶石神劍，360 度星河斬＋4 道彩虹劍氣波！", shape: "king_sword", primary: "#c56cf0", accent: "#ffd54f", damage: 126, cooldown: 0.23, range: 164, arc: Math.PI * 2, color: "#e0aaff", slowEffect: true, waveCount: 4, powerBar: 98, speedBar: 90 },
  { id: "rainbow_genesis_sword", name: "創世彩虹神劍", icon: "👑", reqLevel: 15, cost: 220, role: "終極第25號神刀", desc: "最高殿堂彩虹皇冠巨劍！360 度全周斬＋5 道創世彩虹劍氣！", shape: "genesis_sword", primary: "#ffd54f", accent: "#ff6b9d", damage: 145, cooldown: 0.20, range: 175, arc: Math.PI * 2, color: "#ffd54f", slowEffect: true, waveCount: 5, powerBar: 100, speedBar: 96 }
];

// -------------------- 3. 超酷炫立體武器造型繪製引擎（角色手持 & 商店預覽共用！） --------------------
// 座標原點 (0, 0) 為握把處，朝向右方 (+X) 延伸；附帶金屬邊框、能量核心與細節層次
function drawWeaponShape(ctx, weapon, isGun, scale = 1) {
  ctx.save();
  ctx.scale(scale, scale);

  const p = weapon.primary || weapon.color || "#4deeea";
  const a = weapon.accent || "#ffffff";
  const sh = weapon.shape || (isGun ? "blaster" : "broad");

  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (isGun) {
    // 先畫統一的酷炫握把＋板機護弓，讓每把槍都像真正的科幻酷炫名槍（絕不圓圓一坨！）
    ctx.fillStyle = "#1e272e";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, 2); ctx.lineTo(3, 2); ctx.lineTo(0, 12); ctx.lineTo(-7, 11);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // 槍托尾部細節
    ctx.fillStyle = "#2f3640";
    ctx.beginPath(); ctx.roundRect(-12, -5, 11, 9, 2); ctx.fill(); ctx.stroke();

    // ============ 各種不同超酷炫槍械造型 ============
    if (sh === "water") {
      // 超帥透明能量水箱水槍（頂部發光水瓶＋雙管噴嘴＋水壓表）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-2, -6, 25, 11, 3); ctx.fill(); ctx.stroke();
      // 頂部透明發光水箱
      ctx.fillStyle = "rgba(130, 245, 255, 0.85)";
      ctx.beginPath(); ctx.roundRect(1, -14, 15, 8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(4, -12, 9, 2);
      // 亮橘高壓噴嘴
      ctx.fillStyle = "#ff9f43";
      ctx.beginPath(); ctx.moveTo(23, -5); ctx.lineTo(31, -7); ctx.lineTo(31, 6); ctx.lineTo(23, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (sh === "shotgun") {
      // 霸氣雙管散彈炮（上置彈匣＋寬大雙砲管＋散熱孔）
      ctx.fillStyle = "#2f3640"; ctx.fillRect(-3, -6, 13, 12); ctx.strokeRect(-3, -6, 13, 12);
      ctx.fillStyle = p;
      ctx.fillRect(9, -7, 23, 5.5); ctx.strokeRect(9, -7, 23, 5.5);
      ctx.fillRect(9, 1, 23, 5.5); ctx.strokeRect(9, 1, 23, 5.5);
      ctx.fillStyle = a;
      ctx.fillRect(14, -2, 12, 4); // 泵動護木
      ctx.fillStyle = "#ffffff"; ctx.fillRect(30, -8, 4, 16);
    } else if (sh === "revolver") {
      // 雙子星黃金左輪（立體六孔轉輪＋長槍管＋星型準星）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(0, -6, 31, 8, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.arc(9, 0, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(9, 0, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd54f";
      ctx.fillRect(27, -10, 4, 4); // 尖銳準星
    } else if (sh === "hive") {
      // 六角蜂巢能量泡槍（發光蜂巢罐＋六邊形發射口）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-2, -7, 20, 14, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(18, -10); ctx.lineTo(31, -6); ctx.lineTo(31, 6); ctx.lineTo(18, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff9c4"; ctx.fillRect(4, -3, 10, 6);
    } else if (sh === "laser" || sh === "tesla") {
      // 閃電線圈高能雷射步槍（三道發光電弧線圈＋尖端電球）
      ctx.fillStyle = "#222f3e";
      ctx.beginPath(); ctx.roundRect(-2, -6, 26, 12, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p;
      ctx.fillRect(7, -9, 4, 18); ctx.fillRect(14, -9, 4, 18); ctx.fillRect(21, -8, 4, 16);
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.arc(31, 0, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(31, 0, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (sh === "horn") {
      // 未來音浪擴音炮（能量管＋巨型聲波大喇叭）
      ctx.fillStyle = "#2f3640"; ctx.fillRect(-2, -5, 14, 10); ctx.strokeRect(-2, -5, 14, 10);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(11, -6); ctx.lineTo(31, -14); ctx.lineTo(31, 14); ctx.lineTo(11, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = a; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(31, 0, 6, -Math.PI * 0.4, Math.PI * 0.4); ctx.stroke();
    } else if (sh === "sniper" || sh === "rifle") {
      // 超帥科技狙擊長槍（頂部雙支架瞄準鏡＋超長槍管＋槍口制退器＋下掛彈匣）
      ctx.fillStyle = a; ctx.fillRect(5, 4, 6, 8); ctx.strokeRect(5, 4, 6, 8); // 彈匣
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-4, -5, 39, 9, 2); ctx.fill(); ctx.stroke();
      // 頂部狙擊瞄準鏡
      ctx.fillStyle = "#1e272e"; ctx.fillRect(3, -12, 16, 5); ctx.strokeRect(3, -12, 16, 5);
      ctx.fillStyle = "#00f2fe"; ctx.fillRect(17, -11, 3, 3);
      // 槍口制退器
      ctx.fillStyle = a; ctx.fillRect(34, -7, 6, 13); ctx.strokeRect(34, -7, 6, 13);
    } else if (sh === "bazooka" || sh === "whale") {
      // 超霸氣肩扛式火箭巨炮（巨型砲管＋雙條紋塗裝＋寬大發射口）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-10, -9, 40, 18, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.fillRect(0, -9, 6, 18); ctx.fillRect(13, -9, 6, 18);
      ctx.fillStyle = "#2f3640"; ctx.fillRect(28, -11, 7, 22); ctx.strokeRect(28, -11, 7, 22);
      ctx.fillStyle = "#ffd54f"; ctx.fillRect(-13, -10, 4, 20); // 尾部噴焰口
    } else if (sh === "crossbow") {
      // 科幻光能十字弓（雙翼能量弓臂＋發光雷射弓弦＋能量箭頭）
      ctx.strokeStyle = a; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(15, -17); ctx.quadraticCurveTo(26, 0, 15, 17); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(15, -16); ctx.lineTo(3, 0); ctx.lineTo(15, 16); ctx.stroke();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-4, -4, 34, 8, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.moveTo(29, -5); ctx.lineTo(38, 0); ctx.lineTo(29, 5); ctx.closePath(); ctx.fill();
    } else if (sh === "minigun") {
      // 霸氣六管旋轉加特林機槍（厚實彈鼓＋三層發光高速槍管）
      ctx.fillStyle = "#2f3640";
      ctx.beginPath(); ctx.roundRect(-4, -9, 16, 18, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p;
      ctx.fillRect(11, -8, 24, 4); ctx.strokeRect(11, -8, 24, 4);
      ctx.fillRect(11, -2, 24, 4); ctx.strokeRect(11, -2, 24, 4);
      ctx.fillRect(11, 4, 24, 4); ctx.strokeRect(11, 4, 24, 4);
      ctx.fillStyle = a;
      ctx.fillRect(19, -9, 4, 18); ctx.fillRect(30, -9, 4, 18);
    } else if (sh === "unicorn") {
      // 夢幻獨角獸彩虹角神槍（彩色機身＋螺旋尖角砲管）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-3, -7, 19, 14, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(15, -7); ctx.lineTo(38, 0); ctx.lineTo(15, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#ffd54f"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(20, -5); ctx.lineTo(22, 5); ctx.moveTo(26, -3); ctx.lineTo(28, 3); ctx.stroke();
    } else if (sh === "double_cannon" || sh === "railgun") {
      // 科幻雙軌電磁軌道炮（上下發光軌道＋中間超導藍光核心）
      ctx.fillStyle = p;
      ctx.fillRect(-2, -9, 36, 6); ctx.strokeRect(-2, -9, 36, 6);
      ctx.fillRect(-2, 3, 36, 6); ctx.strokeRect(-2, 3, 36, 6);
      ctx.fillStyle = a;
      ctx.fillRect(2, -2.5, 29, 5);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(6, -1, 22, 2);
    } else if (sh === "dragon_gun" || sh === "winged_gun" || sh === "king_cannon") {
      // 終極傳說級雙翼／龍首／皇冠巨炮（展開光翼＋發光能量炮口）
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(12, -18); ctx.lineTo(22, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(12, 18); ctx.lineTo(22, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(-4, -8, 36, 16, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(31, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(12, 0, 4, 0, Math.PI * 2); ctx.fill();
    } else if (sh === "galaxy" || sh === "prism") {
      // 銀河星雲／極光鑽石棱鏡炮（多面體發光砲身＋旋轉星環）
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(-2, -8); ctx.lineTo(18, -13); ctx.lineTo(36, 0); ctx.lineTo(18, 13); ctx.lineTo(-2, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = a; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.ellipse(17, 0, 7, 15, 0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(17, 0, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      // 未來衝鋒槍／彈珠槍／火焰星炮（斜切機身＋下掛彈匣＋發光導軌）
      ctx.fillStyle = a; ctx.fillRect(6, 4, 6, 7); ctx.strokeRect(6, 4, 6, 7);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(-3, -7); ctx.lineTo(24, -7); ctx.lineTo(29, -3); ctx.lineTo(29, 4); ctx.lineTo(-3, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.fillRect(3, -4, 16, 2.5);
      ctx.fillStyle = a; ctx.fillRect(28, -4, 6, 7); ctx.strokeRect(28, -4, 6, 7);
    }
  } else {
    // ============ 各種不同造型刀劍繪製 ============
    // 先畫統一握把
    ctx.fillStyle = "#6c5ce7";
    ctx.fillRect(-5, -2.5, 9, 5);

    if (sh === "cane") {
      // 拐杖糖果劍（前端圓弧彎鉤）
      ctx.strokeStyle = p; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(24, 0); ctx.arc(24, -6, 6, Math.PI / 2, -Math.PI * 0.7, true); ctx.stroke();
      ctx.strokeStyle = a; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    } else if (sh === "saber") {
      // 發光星際光劍（內白外彩光暈）
      ctx.fillStyle = "#636e72"; ctx.fillRect(0, -4, 7, 8);
      ctx.strokeStyle = p; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(36, 0); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(36, 0); ctx.stroke();
    } else if (sh === "twinsaber") {
      // 雙頭能量光刃（前後兩端皆發光！）
      ctx.strokeStyle = p; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(28, 0); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(27, 0); ctx.stroke();
      ctx.fillStyle = a; ctx.fillRect(-3, -4, 10, 8);
    } else if (sh === "katana" || sh === "odachi") {
      // 弧形武士太刀／超長大太刀
      const len = sh === "odachi" ? 42 : 34;
      ctx.fillStyle = a; ctx.fillRect(3, -7, 3, 14);
      ctx.fillStyle = p;
      ctx.beginPath();
      ctx.moveTo(6, -3); ctx.quadraticCurveTo(len * 0.6, -6, len, -2);
      ctx.lineTo(len - 3, 2); ctx.quadraticCurveTo(len * 0.6, -1, 6, 2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2; ctx.stroke();
    } else if (sh === "pixel") {
      // 階梯方塊像素劍
      ctx.fillStyle = a; ctx.fillRect(3, -8, 4, 16);
      ctx.fillStyle = p;
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(7 + i * 5, -4, 5, 8);
      }
      ctx.fillRect(32, -2, 4, 4);
    } else if (sh === "cutlass" || sh === "crescent") {
      // 弧形大彎刀／星月彎刃
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(4, 0, 7, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(6, -4); ctx.quadraticCurveTo(22, -12, 34, -2); ctx.quadraticCurveTo(22, 5, 6, 4); ctx.closePath(); ctx.fill();
    } else if (sh === "cleaver") {
      // 超寬冰霜大砍刀
      ctx.fillStyle = a; ctx.fillRect(3, -8, 4, 16);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(32, -10); ctx.lineTo(35, 3); ctx.lineTo(7, 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.stroke();
    } else if (sh === "spear") {
      // 閃電長矛（細長柄＋尖銳菱形槍頭）
      ctx.fillStyle = a; ctx.fillRect(-4, -2, 30, 4);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(22, -7); ctx.lineTo(42, 0); ctx.lineTo(22, 7); ctx.lineTo(26, 0); ctx.closePath(); ctx.fill();
    } else if (sh === "hammer") {
      // 星光大戰鎚
      ctx.fillStyle = "#dfe6e9"; ctx.fillRect(0, -2.5, 24, 5);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.roundRect(18, -12, 13, 24, 4); ctx.fill();
      ctx.strokeStyle = a; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (sh === "trident") {
      // 海王三叉戟（三支尖叉）
      ctx.fillStyle = a; ctx.fillRect(-2, -2, 24, 4);
      ctx.strokeStyle = p; ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(20, 0); ctx.lineTo(38, 0);
      ctx.moveTo(20, 0); ctx.quadraticCurveTo(24, -10, 35, -9);
      ctx.moveTo(20, 0); ctx.quadraticCurveTo(24, 10, 35, 9);
      ctx.stroke();
    } else if (sh === "scythe") {
      // 星辰月牙鐮刀
      ctx.fillStyle = a; ctx.fillRect(-4, -2, 32, 4);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(24, -2); ctx.quadraticCurveTo(36, 4, 24, 19); ctx.quadraticCurveTo(29, 7, 20, 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (sh === "axe") {
      // 雙面冰雪巨斧
      ctx.fillStyle = "#dfe6e9"; ctx.fillRect(-2, -2.5, 30, 5);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(16, -2); ctx.quadraticCurveTo(24, -16, 33, -10); ctx.lineTo(27, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(16, 2); ctx.quadraticCurveTo(24, 16, 33, 10); ctx.lineTo(27, 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = a; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (sh === "saw") {
      // 機甲發光電鋸刀（鋸齒邊緣）
      ctx.fillStyle = a; ctx.fillRect(2, -7, 5, 14);
      ctx.fillStyle = p;
      ctx.beginPath();
      ctx.moveTo(7, -5);
      for (let x = 10; x <= 32; x += 4) { ctx.lineTo(x, -8); ctx.lineTo(x + 2, -5); }
      ctx.lineTo(35, 0); ctx.lineTo(32, 5); ctx.lineTo(7, 5);
      ctx.closePath(); ctx.fill();
    } else if (sh === "winged_sword" || sh === "king_sword" || sh === "genesis_sword") {
      // 傳說級羽翼／皇冠／創世彩虹巨劍
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.moveTo(2, -4); ctx.lineTo(9, -15); ctx.lineTo(14, -4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(2, 4); ctx.lineTo(9, 15); ctx.lineTo(14, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(33, -5); ctx.lineTo(42, 0); ctx.lineTo(33, 5); ctx.lineTo(7, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(10, -1.8, 24, 3.6);
      ctx.beginPath(); ctx.arc(6, 0, 3.5, 0, Math.PI * 2); ctx.fill();
    } else {
      // 經典寬劍／騎士劍／巨龍重劍／水晶聖劍
      const len = (sh === "greatsword" || sh === "crystal_sword") ? 38 : 30;
      const w = (sh === "greatsword") ? 6.5 : 4.5;
      ctx.fillStyle = a; ctx.fillRect(3, -9, 4, 18);
      ctx.fillStyle = p;
      ctx.beginPath(); ctx.moveTo(7, -w); ctx.lineTo(len - 6, -w); ctx.lineTo(len, 0); ctx.lineTo(len - 6, w); ctx.lineTo(7, w); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }

  ctx.restore();
}
