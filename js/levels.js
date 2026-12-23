// Five playable levels for Reverse Controls (960x540 logical canvas)
window.GAME_LEVELS = [
  {
    id: 1,
    name: "Level 1: Reverse Controls Tutorial",
    hint: "Learn normal & reversed movement. Watch the warning banner!",
    duration: 25,
    normalTime: 7.0,
    reversedTime: 4.5,
    warningTime: 2.0,
    theme: {
      bgTop: "#0f172a",
      bgBottom: "#1e293b",
      platform: "#38bdf8",
      platformTop: "#7dd3fc"
    },
    spawn: { x: 100, y: 420 },
    platforms: [
      { x: 40, y: 470, w: 880, h: 28 },
      { x: 140, y: 370, w: 180, h: 18 },
      { x: 400, y: 310, w: 180, h: 18 },
      { x: 660, y: 370, w: 180, h: 18 },
      { x: 390, y: 200, w: 180, h: 18 }
    ],
    hazards: [
      { type: "spike", x: 330, y: 452, w: 48, h: 18 },
      { type: "spike", x: 590, y: 452, w: 48, h: 18 }
    ],
    collectibles: [
      { x: 230, y: 335 },
      { x: 490, y: 275 },
      { x: 750, y: 335 },
      { x: 480, y: 165 }
    ]
  },
  {
    id: 2,
    name: "Level 2: Hazard Arena",
    hint: "Dodge moving hazards while adapting to faster inversions!",
    duration: 30,
    normalTime: 6.0,
    reversedTime: 5.0,
    warningTime: 1.8,
    theme: {
      bgTop: "#1a1033",
      bgBottom: "#2b164d",
      platform: "#a855f7",
      platformTop: "#d8b4fe"
    },
    spawn: { x: 90, y: 420 },
    platforms: [
      { x: 30, y: 480, w: 260, h: 24 },
      { x: 350, y: 480, w: 260, h: 24 },
      { x: 670, y: 480, w: 260, h: 24 },
      { x: 160, y: 365, w: 160, h: 18 },
      { x: 400, y: 290, w: 160, h: 18 },
      { x: 640, y: 365, w: 160, h: 18 },
      { x: 400, y: 175, w: 160, h: 18 }
    ],
    hazards: [
      { type: "orb", x: 220, y: 440, w: 24, h: 24, moveX: 1, range: 140, speed: 120 },
      { type: "orb", x: 720, y: 440, w: 24, h: 24, moveX: -1, range: 140, speed: 130 },
      { type: "orb", x: 480, y: 235, w: 24, h: 24, moveY: 1, range: 55, speed: 95 },
      { type: "spike", x: 455, y: 462, w: 50, h: 18 }
    ],
    collectibles: [
      { x: 240, y: 330 },
      { x: 480, y: 255 },
      { x: 720, y: 330 },
      { x: 480, y: 140 },
      { x: 120, y: 445 }
    ]
  },
  {
    id: 3,
    name: "Level 3: Moving Platforms",
    hint: "Ride moving platforms and stay sharp when controls flip!",
    duration: 35,
    normalTime: 5.5,
    reversedTime: 5.0,
    warningTime: 1.7,
    theme: {
      bgTop: "#0a2229",
      bgBottom: "#123b45",
      platform: "#14b8a6",
      platformTop: "#5eead4"
    },
    spawn: { x: 95, y: 400 },
    platforms: [
      { x: 40, y: 460, w: 160, h: 22 },
      { x: 760, y: 460, w: 160, h: 22 },
      { x: 260, y: 410, w: 130, h: 18, moveX: 1, range: 90, speed: 85 },
      { x: 560, y: 340, w: 130, h: 18, moveX: -1, range: 90, speed: 95 },
      { x: 180, y: 270, w: 130, h: 18, moveY: 1, range: 55, speed: 70 },
      { x: 420, y: 200, w: 140, h: 18, moveX: 1, range: 110, speed: 105 },
      { x: 700, y: 250, w: 130, h: 18, moveY: -1, range: 55, speed: 75 }
    ],
    hazards: [
      { type: "orb", x: 480, y: 380, w: 24, h: 24, moveY: 1, range: 80, speed: 120 },
      { type: "orb", x: 320, y: 150, w: 24, h: 24, moveX: 1, range: 180, speed: 140 },
      { type: "spike", x: 815, y: 442, w: 48, h: 18 }
    ],
    collectibles: [
      { x: 325, y: 375 },
      { x: 625, y: 305 },
      { x: 245, y: 215 },
      { x: 490, y: 165 },
      { x: 765, y: 200 }
    ]
  },
  {
    id: 4,
    name: "Level 4: Speed Challenge",
    hint: "Narrow platforms, fast hazards, and rapid control flips!",
    duration: 40,
    normalTime: 4.5,
    reversedTime: 4.5,
    warningTime: 1.5,
    theme: {
      bgTop: "#291018",
      bgBottom: "#451624",
      platform: "#f43f5e",
      platformTop: "#fda4af"
    },
    spawn: { x: 85, y: 410 },
    platforms: [
      { x: 40, y: 465, w: 120, h: 20 },
      { x: 220, y: 405, w: 105, h: 16 },
      { x: 390, y: 345, w: 105, h: 16, moveX: 1, range: 70, speed: 115 },
      { x: 580, y: 285, w: 105, h: 16 },
      { x: 760, y: 365, w: 120, h: 18 },
      { x: 430, y: 200, w: 110, h: 16, moveX: -1, range: 120, speed: 130 },
      { x: 190, y: 230, w: 105, h: 16, moveY: 1, range: 45, speed: 95 }
    ],
    hazards: [
      { type: "orb", x: 300, y: 365, w: 24, h: 24, moveX: 1, range: 150, speed: 185 },
      { type: "orb", x: 650, y: 245, w: 24, h: 24, moveY: 1, range: 95, speed: 165 },
      { type: "orb", x: 500, y: 145, w: 24, h: 24, moveX: -1, range: 200, speed: 195 },
      { type: "spike", x: 800, y: 347, w: 40, h: 18 }
    ],
    collectibles: [
      { x: 272, y: 370 },
      { x: 442, y: 310 },
      { x: 632, y: 250 },
      { x: 485, y: 165 },
      { x: 242, y: 180 }
    ]
  },
  {
    id: 5,
    name: "Level 5: Ultimate Reverse Challenge",
    hint: "Survive the final gauntlet of moving platforms & rapid flips!",
    duration: 45,
    normalTime: 3.8,
    reversedTime: 4.2,
    warningTime: 1.3,
    theme: {
      bgTop: "#141414",
      bgBottom: "#2b1b0e",
      platform: "#f59e0b",
      platformTop: "#fde68a"
    },
    spawn: { x: 85, y: 410 },
    platforms: [
      { x: 40, y: 465, w: 115, h: 20 },
      { x: 225, y: 420, w: 100, h: 16, moveY: 1, range: 45, speed: 95 },
      { x: 405, y: 365, w: 110, h: 16, moveX: 1, range: 85, speed: 135 },
      { x: 620, y: 310, w: 100, h: 16, moveY: -1, range: 50, speed: 105 },
      { x: 785, y: 250, w: 115, h: 18 },
      { x: 520, y: 195, w: 110, h: 16, moveX: -1, range: 130, speed: 145 },
      { x: 230, y: 215, w: 110, h: 16, moveX: 1, range: 90, speed: 125 }
    ],
    hazards: [
      { type: "orb", x: 320, y: 375, w: 24, h: 24, moveX: 1, range: 190, speed: 210 },
      { type: "orb", x: 540, y: 270, w: 24, h: 24, moveY: 1, range: 100, speed: 185 },
      { type: "orb", x: 380, y: 155, w: 24, h: 24, moveX: -1, range: 220, speed: 220 },
      { type: "orb", x: 740, y: 420, w: 24, h: 24, moveY: -1, range: 110, speed: 175 },
      { type: "spike", x: 825, y: 232, w: 40, h: 18 }
    ],
    collectibles: [
      { x: 275, y: 365 },
      { x: 460, y: 330 },
      { x: 670, y: 255 },
      { x: 575, y: 160 },
      { x: 285, y: 180 },
      { x: 840, y: 205 }
    ]
  },
  {
    id: 6,
    name: "Level 6: Neon Labyrinth",
    hint: "Navigate multi-tier neon ledges while dodging patrolling orbs!",
    duration: 48,
    normalTime: 3.6,
    reversedTime: 4.4,
    warningTime: 1.25,
    theme: {
      bgTop: "#071f1a",
      bgBottom: "#0e3b30",
      platform: "#10b981",
      platformTop: "#6ee7b7"
    },
    spawn: { x: 80, y: 410 },
    platforms: [
      { x: 40, y: 465, w: 120, h: 20 },
      { x: 210, y: 405, w: 110, h: 16 },
      { x: 380, y: 345, w: 110, h: 16, moveX: 1, range: 65, speed: 120 },
      { x: 560, y: 405, w: 110, h: 16 },
      { x: 740, y: 345, w: 120, h: 18, moveY: 1, range: 45, speed: 105 },
      { x: 540, y: 240, w: 115, h: 16, moveX: -1, range: 95, speed: 135 },
      { x: 260, y: 220, w: 115, h: 16 },
      { x: 410, y: 145, w: 120, h: 16 }
    ],
    hazards: [
      { type: "orb", x: 265, y: 360, w: 24, h: 24, moveX: 1, range: 160, speed: 195 },
      { type: "orb", x: 615, y: 355, w: 24, h: 24, moveY: 1, range: 95, speed: 175 },
      { type: "orb", x: 400, y: 185, w: 24, h: 24, moveX: -1, range: 180, speed: 205 },
      { type: "spike", x: 590, y: 387, w: 48, h: 18 },
      { type: "spike", x: 295, y: 202, w: 44, h: 18 }
    ],
    collectibles: [
      { x: 265, y: 370 },
      { x: 435, y: 310 },
      { x: 800, y: 285 },
      { x: 595, y: 205 },
      { x: 470, y: 110 }
    ]
  },
  {
    id: 7,
    name: "Level 7: Skyway Drift",
    hint: "Almost every platform is drifting—time your jumps carefully!",
    duration: 50,
    normalTime: 3.4,
    reversedTime: 4.5,
    warningTime: 1.2,
    theme: {
      bgTop: "#0f172a",
      bgBottom: "#1e1b4b",
      platform: "#6366f1",
      platformTop: "#a5b4fc"
    },
    spawn: { x: 85, y: 400 },
    platforms: [
      { x: 40, y: 460, w: 110, h: 20 },
      { x: 215, y: 410, w: 105, h: 16, moveX: 1, range: 70, speed: 125 },
      { x: 415, y: 355, w: 105, h: 16, moveY: 1, range: 50, speed: 110 },
      { x: 605, y: 300, w: 105, h: 16, moveX: -1, range: 75, speed: 135 },
      { x: 780, y: 245, w: 110, h: 18, moveY: -1, range: 45, speed: 115 },
      { x: 520, y: 190, w: 110, h: 16, moveX: 1, range: 110, speed: 145 },
      { x: 230, y: 205, w: 105, h: 16, moveY: 1, range: 45, speed: 115 }
    ],
    hazards: [
      { type: "orb", x: 320, y: 365, w: 24, h: 24, moveY: 1, range: 100, speed: 185 },
      { type: "orb", x: 520, y: 260, w: 24, h: 24, moveX: 1, range: 190, speed: 215 },
      { type: "orb", x: 360, y: 150, w: 24, h: 24, moveX: -1, range: 200, speed: 220 },
      { type: "orb", x: 710, y: 390, w: 24, h: 24, moveY: -1, range: 110, speed: 190 }
    ],
    collectibles: [
      { x: 267, y: 375 },
      { x: 467, y: 300 },
      { x: 657, y: 265 },
      { x: 835, y: 195 },
      { x: 575, y: 155 },
      { x: 282, y: 155 }
    ]
  },
  {
    id: 8,
    name: "Level 8: Spike Gauntlet",
    hint: "Tight landings with spikes and high-speed orbs!",
    duration: 52,
    normalTime: 3.2,
    reversedTime: 4.6,
    warningTime: 1.15,
    theme: {
      bgTop: "#240a10",
      bgBottom: "#450a1a",
      platform: "#e11d48",
      platformTop: "#fda4af"
    },
    spawn: { x: 80, y: 410 },
    platforms: [
      { x: 40, y: 465, w: 110, h: 20 },
      { x: 200, y: 415, w: 120, h: 16 },
      { x: 380, y: 355, w: 120, h: 16, moveX: 1, range: 65, speed: 135 },
      { x: 570, y: 300, w: 120, h: 16 },
      { x: 760, y: 365, w: 120, h: 18 },
      { x: 560, y: 195, w: 115, h: 16, moveX: -1, range: 100, speed: 145 },
      { x: 260, y: 210, w: 120, h: 16, moveY: 1, range: 40, speed: 115 }
    ],
    hazards: [
      { type: "spike", x: 240, y: 397, w: 40, h: 18 },
      { type: "spike", x: 610, y: 282, w: 40, h: 18 },
      { type: "spike", x: 800, y: 347, w: 40, h: 18 },
      { type: "orb", x: 330, y: 310, w: 24, h: 24, moveX: 1, range: 180, speed: 225 },
      { type: "orb", x: 690, y: 240, w: 24, h: 24, moveY: 1, range: 105, speed: 205 },
      { type: "orb", x: 420, y: 150, w: 24, h: 24, moveX: -1, range: 210, speed: 235 }
    ],
    collectibles: [
      { x: 220, y: 380 },
      { x: 440, y: 320 },
      { x: 630, y: 250 },
      { x: 820, y: 315 },
      { x: 617, y: 160 },
      { x: 320, y: 160 }
    ]
  },
  {
    id: 9,
    name: "Level 9: Hyper Inversion",
    hint: "Rapid control flips! Stay centered and anticipate every switch!",
    duration: 55,
    normalTime: 2.9,
    reversedTime: 4.6,
    warningTime: 1.1,
    theme: {
      bgTop: "#170b2e",
      bgBottom: "#2e1065",
      platform: "#c026d3",
      platformTop: "#f0abfc"
    },
    spawn: { x: 80, y: 410 },
    platforms: [
      { x: 40, y: 465, w: 105, h: 20 },
      { x: 215, y: 415, w: 95, h: 16, moveY: 1, range: 45, speed: 120 },
      { x: 390, y: 355, w: 100, h: 16, moveX: 1, range: 85, speed: 150 },
      { x: 590, y: 295, w: 95, h: 16, moveY: -1, range: 50, speed: 125 },
      { x: 775, y: 240, w: 105, h: 18 },
      { x: 520, y: 185, w: 100, h: 16, moveX: -1, range: 130, speed: 160 },
      { x: 215, y: 200, w: 100, h: 16, moveX: 1, range: 90, speed: 145 }
    ],
    hazards: [
      { type: "orb", x: 310, y: 375, w: 24, h: 24, moveX: 1, range: 195, speed: 235 },
      { type: "orb", x: 520, y: 265, w: 24, h: 24, moveY: 1, range: 110, speed: 215 },
      { type: "orb", x: 370, y: 145, w: 24, h: 24, moveX: -1, range: 230, speed: 245 },
      { type: "orb", x: 720, y: 395, w: 24, h: 24, moveY: -1, range: 115, speed: 205 },
      { type: "spike", x: 808, y: 222, w: 40, h: 18 }
    ],
    collectibles: [
      { x: 262, y: 360 },
      { x: 440, y: 320 },
      { x: 637, y: 240 },
      { x: 570, y: 150 },
      { x: 265, y: 165 },
      { x: 827, y: 190 }
    ]
  },
  {
    id: 10,
    name: "Level 10: Omega Core",
    hint: "The final test—survive 60 seconds of relentless inversions!",
    duration: 60,
    normalTime: 2.6,
    reversedTime: 4.8,
    warningTime: 1.0,
    theme: {
      bgTop: "#09090b",
      bgBottom: "#271705",
      platform: "#eab308",
      platformTop: "#fef08a"
    },
    spawn: { x: 80, y: 410 },
    platforms: [
      { x: 40, y: 465, w: 100, h: 20 },
      { x: 210, y: 415, w: 92, h: 16, moveY: 1, range: 50, speed: 125 },
      { x: 385, y: 360, w: 95, h: 16, moveX: 1, range: 90, speed: 155 },
      { x: 590, y: 300, w: 92, h: 16, moveY: -1, range: 55, speed: 130 },
      { x: 780, y: 245, w: 100, h: 18, moveY: 1, range: 40, speed: 120 },
      { x: 515, y: 185, w: 95, h: 16, moveX: -1, range: 135, speed: 165 },
      { x: 210, y: 195, w: 95, h: 16, moveX: 1, range: 95, speed: 150 }
    ],
    hazards: [
      { type: "orb", x: 310, y: 375, w: 24, h: 24, moveX: 1, range: 205, speed: 245 },
      { type: "orb", x: 515, y: 265, w: 24, h: 24, moveY: 1, range: 115, speed: 225 },
      { type: "orb", x: 360, y: 140, w: 24, h: 24, moveX: -1, range: 235, speed: 255 },
      { type: "orb", x: 725, y: 395, w: 24, h: 24, moveY: -1, range: 120, speed: 215 },
      { type: "orb", x: 160, y: 295, w: 24, h: 24, moveX: 1, range: 125, speed: 210 },
      { type: "spike", x: 810, y: 227, w: 40, h: 18 }
    ],
    collectibles: [
      { x: 256, y: 360 },
      { x: 432, y: 325 },
      { x: 636, y: 245 },
      { x: 562, y: 150 },
      { x: 257, y: 160 },
      { x: 830, y: 195 }
    ]
  }
];
