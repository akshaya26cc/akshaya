(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  // UI Elements
  const container = document.getElementById("canvas-container");
  const hud = document.getElementById("hud");
  const hudLevel = document.getElementById("hud-level");
  const hudScore = document.getElementById("hud-score");
  const hudTime = document.getElementById("hud-time");
  const controlStatus = document.getElementById("control-status");
  const controlText = document.getElementById("control-text");
  const inversionBar = document.getElementById("inversion-bar");
  const inversionTimerText = document.getElementById("inversion-timer-text");
  const warningBanner = document.getElementById("warning-banner");

  const menuOverlay = document.getElementById("menu-overlay");
  const countdownOverlay = document.getElementById("countdown-overlay");
  const countdownLevelName = document.getElementById("countdown-level-name");
  const countdownNumber = document.getElementById("countdown-number");
  const countdownHint = document.getElementById("countdown-hint");
  const pauseOverlay = document.getElementById("pause-overlay");
  const gameoverOverlay = document.getElementById("gameover-overlay");
  const victoryOverlay = document.getElementById("victory-overlay");

  const goReason = document.getElementById("gameover-reason");
  const goScore = document.getElementById("go-score");
  const goTime = document.getElementById("go-time");
  const vicTitle = document.getElementById("victory-title");
  const vicSubtitle = document.getElementById("victory-subtitle");
  const vicScore = document.getElementById("vic-score");
  const vicTime = document.getElementById("vic-time");
  const btnNextLevel = document.getElementById("btn-next-level");
  const btnMute = document.getElementById("btn-mute");

  // Audio Engine (Web Audio API)
  let audioCtx = null;
  let muted = false;

  function playTone(freq, duration, type = "sine", vol = 0.12, slide = null) {
    if (muted) return;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slide) {
      osc.frequency.exponentialRampToValueAtTime(slide, audioCtx.currentTime + duration);
    }
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  const sfx = {
    jump: () => playTone(280, 0.14, "square", 0.08, 520),
    land: () => playTone(120, 0.07, "triangle", 0.07, 70),
    collect: () => {
      playTone(660, 0.1, "sine", 0.1, 880);
      setTimeout(() => playTone(880, 0.12, "sine", 0.1, 1174), 60);
    },
    warn: () => playTone(520, 0.08, "sawtooth", 0.06),
    invert: (toReversed) =>
      playTone(toReversed ? 440 : 260, 0.25, "sawtooth", 0.12, toReversed ? 180 : 540),
    hit: () => playTone(180, 0.35, "sawtooth", 0.16, 45),
    win: () => {
      playTone(523, 0.12, "triangle", 0.12);
      setTimeout(() => playTone(659, 0.12, "triangle", 0.12), 110);
      setTimeout(() => playTone(784, 0.25, "triangle", 0.14), 220);
    }
  };

  // Game State
  const STATE = {
    MENU: "menu",
    COUNTDOWN: "countdown",
    PLAYING: "playing",
    PAUSED: "paused",
    GAMEOVER: "gameover",
    VICTORY: "victory"
  };

  let gameState = STATE.MENU;
  let currentLevelIdx = 0;
  let score = 0;
  let levelTimeRemaining = 0;
  let survivalTime = 0;
  let countdownTimer = 0;
  let lastCountdownBeep = 0;

  // Reverse Controls State
  let isReversed = false;
  let phaseTimer = 0;
  let phaseDuration = 0;
  let warnBeepTimer = 0;
  let screenFlash = 0;
  let screenShake = 0;

  // Entities
  let levelData = null;
  let platforms = [];
  let hazards = [];
  let collectibles = [];
  let particles = [];
  let bgStars = Array.from({ length: 48 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.8 + 0.5,
    speed: Math.random() * 18 + 8
  }));

  const player = {
    x: 100,
    y: 400,
    w: 28,
    h: 36,
    vx: 0,
    vy: 0,
    speed: 310,
    jumpForce: 540,
    gravity: 1380,
    onGround: false,
    coyoteTimer: 0,
    jumpBuffer: 0,
    facing: 1,
    animTime: 0,
    scaleX: 1,
    scaleY: 1,
    carryingPlatform: null
  };

  // Input
  const keys = { left: false, right: false, jump: false };
  let jumpPressedThisFrame = false;

  window.addEventListener("keydown", (e) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(e.code)) {
      e.preventDefault();
    }
    if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = true;
    if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = true;
    if (e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Space") {
      if (!keys.jump) jumpPressedThisFrame = true;
      keys.jump = true;
    }
    if (e.code === "KeyP" || e.code === "Escape") {
      if (gameState === STATE.PLAYING) pauseGame();
      else if (gameState === STATE.PAUSED) resumeGame();
    }
    if (e.code === "KeyR") {
      if (gameState === STATE.PLAYING || gameState === STATE.GAMEOVER || gameState === STATE.PAUSED) {
        startLevel(currentLevelIdx);
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = false;
    if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = false;
    if (e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Space") keys.jump = false;
  });

  // Particles
  function spawnParticles(x, y, color, count = 12, speed = 160) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = Math.random() * speed + 30;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: Math.random() * 0.4 + 0.25,
        maxLife: 0.65,
        size: Math.random() * 4 + 2,
        color
      });
    }
  }

  // Level Setup
  function startLevel(idx) {
    currentLevelIdx = idx;
    levelData = window.GAME_LEVELS[idx];
    if (idx === 0 && gameState === STATE.MENU) score = 0;

    platforms = levelData.platforms.map((p) => ({
      ...p,
      originX: p.x,
      originY: p.y,
      dx: 0,
      dy: 0,
      t: 0
    }));

    hazards = levelData.hazards.map((h) => ({
      ...h,
      originX: h.x,
      originY: h.y,
      t: 0
    }));

    collectibles = levelData.collectibles.map((c) => ({
      ...c,
      r: 10,
      collected: false,
      bobOffset: Math.random() * Math.PI * 2
    }));

    particles = [];
    player.x = levelData.spawn.x;
    player.y = levelData.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.onGround = false;
    player.coyoteTimer = 0;
    player.jumpBuffer = 0;
    player.scaleX = 1;
    player.scaleY = 1;
    player.carryingPlatform = null;

    levelTimeRemaining = levelData.duration;
    survivalTime = 0;
    isReversed = false;
    phaseDuration = levelData.normalTime;
    phaseTimer = phaseDuration;
    warnBeepTimer = 0;
    screenFlash = 0;
    screenShake = 0;

    container.classList.remove("reversed-active");
    warningBanner.classList.add("hidden");
    hideAllOverlays();
    hud.classList.remove("hidden");

    // Start Countdown
    gameState = STATE.COUNTDOWN;
    countdownTimer = 3.0;
    lastCountdownBeep = 4;
    countdownLevelName.textContent = levelData.name.toUpperCase();
    countdownHint.textContent = levelData.hint;
    countdownOverlay.classList.remove("hidden");
    updateHUD();
  }

  function hideAllOverlays() {
    menuOverlay.classList.add("hidden");
    countdownOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    gameoverOverlay.classList.add("hidden");
    victoryOverlay.classList.add("hidden");
  }

  function pauseGame() {
    if (gameState !== STATE.PLAYING) return;
    gameState = STATE.PAUSED;
    pauseOverlay.classList.remove("hidden");
  }

  function resumeGame() {
    if (gameState !== STATE.PAUSED) return;
    gameState = STATE.PLAYING;
    pauseOverlay.classList.add("hidden");
  }

  function triggerGameOver(reason) {
    gameState = STATE.GAMEOVER;
    sfx.hit();
    screenShake = 14;
    spawnParticles(player.x + player.w / 2, player.y + player.h / 2, "#ff2e93", 28, 260);
    warningBanner.classList.add("hidden");
    goReason.textContent = reason;
    goScore.textContent = Math.floor(score);
    goTime.textContent = `${survivalTime.toFixed(1)}s`;
    gameoverOverlay.classList.remove("hidden");
  }

  function triggerVictory() {
    gameState = STATE.VICTORY;
    sfx.win();
    score += 250 + currentLevelIdx * 100;
    warningBanner.classList.add("hidden");
    const isFinal = currentLevelIdx === window.GAME_LEVELS.length - 1;
    vicTitle.textContent = isFinal ? "ALL LEVELS COMPLETE!" : "LEVEL COMPLETE!";
    vicSubtitle.textContent = isFinal
      ? "You conquered the Ultimate Reverse Challenge!"
      : "Great reflexes! Ready for the next arena?";
    btnNextLevel.classList.toggle("hidden", isFinal);
    vicScore.textContent = Math.floor(score);
    vicTime.textContent = `${survivalTime.toFixed(1)}s`;
    victoryOverlay.classList.remove("hidden");
  }

  // Update Loop
  function update(dt) {
    // Background stars always drift gently
    for (const s of bgStars) {
      s.y += s.speed * dt;
      if (s.y > H) {
        s.y = -4;
        s.x = Math.random() * W;
      }
    }

    if (gameState === STATE.COUNTDOWN) {
      countdownTimer -= dt;
      const ceil = Math.ceil(countdownTimer);
      if (ceil !== lastCountdownBeep && ceil > 0) {
        lastCountdownBeep = ceil;
        playTone(440, 0.08, "sine", 0.08);
      }
      countdownNumber.textContent = countdownTimer > 0.4 ? Math.max(1, ceil) : "GO!";
      if (countdownTimer <= 0) {
        playTone(660, 0.16, "triangle", 0.12);
        countdownOverlay.classList.add("hidden");
        gameState = STATE.PLAYING;
      }
      return;
    }

    if (gameState !== STATE.PLAYING) {
      updateParticles(dt);
      return;
    }

    // Timers & Score
    survivalTime += dt;
    levelTimeRemaining -= dt;
    score += dt * 15;

    if (levelTimeRemaining <= 0) {
      levelTimeRemaining = 0;
      updateHUD();
      triggerVictory();
      return;
    }

    // Reverse Controls Timer
    phaseTimer -= dt;
    if (phaseTimer <= levelData.warningTime && phaseTimer > 0) {
      warningBanner.classList.remove("hidden");
      warnBeepTimer -= dt;
      if (warnBeepTimer <= 0) {
        sfx.warn();
        warnBeepTimer = 0.45;
      }
    } else {
      warningBanner.classList.add("hidden");
    }

    if (phaseTimer <= 0) {
      isReversed = !isReversed;
      phaseDuration = isReversed ? levelData.reversedTime : levelData.normalTime;
      phaseTimer = phaseDuration;
      screenFlash = 0.45;
      screenShake = 6;
      sfx.invert(isReversed);
      container.classList.toggle("reversed-active", isReversed);
      spawnParticles(
        player.x + player.w / 2,
        player.y + player.h / 2,
        isReversed ? "#ff2e93" : "#00f0ff",
        18,
        200
      );
    }

    // Moving Platforms
    for (const p of platforms) {
      const prevX = p.x;
      const prevY = p.y;
      if (p.moveX) {
        p.t += (dt * p.speed) / p.range;
        p.x = p.originX + Math.sin(p.t) * p.range * p.moveX;
      }
      if (p.moveY) {
        p.t += (dt * p.speed) / p.range;
        p.y = p.originY + Math.sin(p.t) * p.range * p.moveY;
      }
      p.dx = p.x - prevX;
      p.dy = p.y - prevY;
    }

    // Moving Hazards
    for (const h of hazards) {
      if (h.moveX) {
        h.t += (dt * h.speed) / h.range;
        h.x = h.originX + Math.sin(h.t) * h.range * h.moveX;
      }
      if (h.moveY) {
        h.t += (dt * h.speed) / h.range;
        h.y = h.originY + Math.sin(h.t) * h.range * h.moveY;
      }
    }

    // Carry player on moving platform
    if (player.onGround && player.carryingPlatform) {
      player.x += player.carryingPlatform.dx;
      player.y += player.carryingPlatform.dy;
    }

    // Player Horizontal Input (with Reverse Controls!)
    let moveDir = 0;
    if (keys.left) moveDir -= 1;
    if (keys.right) moveDir += 1;
    if (isReversed) moveDir *= -1;

    const targetVx = moveDir * player.speed;
    const accel = player.onGround ? 18 : 11;
    player.vx += (targetVx - player.vx) * Math.min(1, accel * dt);

    if (moveDir !== 0) {
      player.facing = moveDir;
      player.animTime += dt * 10;
    } else {
      player.animTime = 0;
    }

    // Jump & Coyote Time
    if (player.onGround) player.coyoteTimer = 0.1;
    else player.coyoteTimer -= dt;

    if (jumpPressedThisFrame) player.jumpBuffer = 0.12;
    else player.jumpBuffer -= dt;
    jumpPressedThisFrame = false;

    if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
      player.vy = -player.jumpForce;
      player.onGround = false;
      player.coyoteTimer = 0;
      player.jumpBuffer = 0;
      player.carryingPlatform = null;
      player.scaleX = 0.78;
      player.scaleY = 1.25;
      sfx.jump();
      spawnParticles(player.x + player.w / 2, player.y + player.h, "#7dd3fc", 6, 80);
    }

    // Gravity
    player.vy += player.gravity * dt;
    if (player.vy > 900) player.vy = 900;

    // Move X & Clamp to Arena
    player.x += player.vx * dt;
    if (player.x < 0) {
      player.x = 0;
      player.vx = 0;
    }
    if (player.x + player.w > W) {
      player.x = W - player.w;
      player.vx = 0;
    }

    // Move Y & Platform Collisions
    const prevBottom = player.y + player.h;
    player.y += player.vy * dt;
    const wasOnGround = player.onGround;
    player.onGround = false;
    player.carryingPlatform = null;

    for (const p of platforms) {
      const horizOverlap = player.x + player.w > p.x + 2 && player.x < p.x + p.w - 2;
      if (
        horizOverlap &&
        player.vy >= 0 &&
        prevBottom <= p.y + 10 + Math.max(0, p.dy) &&
        player.y + player.h >= p.y
      ) {
        player.y = p.y - player.h;
        player.vy = 0;
        player.onGround = true;
        player.carryingPlatform = p;
        if (!wasOnGround) {
          player.scaleX = 1.22;
          player.scaleY = 0.78;
          sfx.land();
          spawnParticles(player.x + player.w / 2, player.y + player.h, "#ffffff", 5, 60);
        }
        break;
      }
    }

    // Squash & Stretch recovery
    player.scaleX += (1 - player.scaleX) * Math.min(1, 14 * dt);
    player.scaleY += (1 - player.scaleY) * Math.min(1, 14 * dt);

    // Fall off bottom
    if (player.y > H + 40) {
      triggerGameOver("You fell into the abyss!");
      return;
    }

    // Hazard Collisions (forgiving inner hitbox)
    const px = player.x + 4;
    const py = player.y + 4;
    const pw = player.w - 8;
    const ph = player.h - 6;

    for (const h of hazards) {
      if (px < h.x + h.w && px + pw > h.x && py < h.y + h.h && py + ph > h.y) {
        triggerGameOver("You collided with a hazard!");
        return;
      }
    }

    // Collectibles
    for (const c of collectibles) {
      if (c.collected) continue;
      const cx = player.x + player.w / 2;
      const cy = player.y + player.h / 2;
      const dist = Math.hypot(cx - c.x, cy - c.y);
      if (dist < c.r + 16) {
        c.collected = true;
        score += 100;
        sfx.collect();
        spawnParticles(c.x, c.y, "#ffd166", 14, 150);
      }
    }

    if (screenFlash > 0) screenFlash -= dt * 1.5;
    if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 35);
    updateParticles(dt);
    updateHUD();
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  function updateHUD() {
    if (!levelData) return;
    hudLevel.textContent = `${levelData.id} / ${window.GAME_LEVELS.length}`;
    hudScore.textContent = Math.floor(score);
    hudTime.textContent = `${Math.max(0, levelTimeRemaining).toFixed(1)}s`;

    if (isReversed) {
      controlStatus.className = "status-reversed";
      controlText.textContent = "REVERSED CONTROLS!";
      inversionBar.classList.add("reversed");
    } else {
      controlStatus.className = "status-normal";
      controlText.textContent = "NORMAL CONTROLS";
      inversionBar.classList.remove("reversed");
    }

    const pct = Math.max(0, Math.min(100, (phaseTimer / phaseDuration) * 100));
    inversionBar.style.width = `${pct}%`;
    inversionTimerText.textContent = `Next flip in ${Math.max(0, phaseTimer).toFixed(1)}s`;
  }

  // Render Loop
  function draw() {
    const theme = levelData ? levelData.theme : window.GAME_LEVELS[0].theme;

    ctx.save();
    if (screenShake > 0) {
      ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
    }

    // Background Gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Stars
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    for (const s of bgStars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (levelData) {
      // Platforms
      for (const p of platforms) {
        ctx.fillStyle = theme.platform;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, p.h, 6);
        ctx.fill();

        ctx.fillStyle = theme.platformTop;
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.w, 5, [6, 6, 0, 0]);
        ctx.fill();
      }

      // Collectibles
      const now = performance.now() / 1000;
      for (const c of collectibles) {
        if (c.collected) continue;
        const bob = Math.sin(now * 4 + c.bobOffset) * 4;
        ctx.save();
        ctx.translate(c.x, c.y + bob);
        ctx.fillStyle = "#ffd166";
        ctx.shadowColor = "#ffd166";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(0, 0, c.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-3, -3, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Hazards
      for (const h of hazards) {
        if (h.type === "spike") {
          ctx.fillStyle = "#ff2e93";
          const count = Math.max(2, Math.floor(h.w / 14));
          const sw = h.w / count;
          for (let i = 0; i < count; i++) {
            ctx.beginPath();
            ctx.moveTo(h.x + i * sw, h.y + h.h);
            ctx.lineTo(h.x + i * sw + sw / 2, h.y);
            ctx.lineTo(h.x + (i + 1) * sw, h.y + h.h);
            ctx.closePath();
            ctx.fill();
          }
        } else {
          ctx.save();
          ctx.translate(h.x + h.w / 2, h.y + h.h / 2);
          ctx.rotate(now * 4);
          ctx.fillStyle = "#ff2e93";
          ctx.shadowColor = "#ff2e93";
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(0, 0, h.w / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-h.w / 3, 0);
          ctx.lineTo(h.w / 3, 0);
          ctx.moveTo(0, -h.h / 3);
          ctx.lineTo(0, h.h / 3);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Player
      ctx.save();
      const px = player.x + player.w / 2;
      const py = player.y + player.h;
      ctx.translate(px, py);
      ctx.scale(player.scaleX, player.scaleY);

      const bodyColor = isReversed ? "#ff2e93" : "#00f0ff";
      ctx.fillStyle = bodyColor;
      ctx.shadowColor = bodyColor;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.roundRect(-player.w / 2, -player.h, player.w, player.h, 8);
      ctx.fill();

      // Visor / Eyes
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#090b16";
      const eyeOffset = player.facing * 4;
      ctx.beginPath();
      ctx.roundRect(-9 + eyeOffset, -player.h + 8, 18, 9, 4);
      ctx.fill();

      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(-4 + eyeOffset, -player.h + 12.5, 2, 0, Math.PI * 2);
      ctx.arc(4 + eyeOffset, -player.h + 12.5, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Particles
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Reversed Screen Tint & Flash
      if (isReversed) {
        ctx.fillStyle = "rgba(255, 46, 147, 0.08)";
        ctx.fillRect(0, 0, W, H);
      }
      if (screenFlash > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${screenFlash * 0.35})`;
        ctx.fillRect(0, 0, W, H);
      }
    }

    ctx.restore();
  }

  // Main Loop
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Navigation & Buttons
  document.querySelectorAll(".lvl-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lvl-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLevelIdx = Number(btn.dataset.level);
    });
  });

  document.getElementById("btn-start").addEventListener("click", () => {
    score = 0;
    startLevel(currentLevelIdx);
  });

  document.getElementById("btn-pause").addEventListener("click", pauseGame);
  document.getElementById("btn-resume").addEventListener("click", resumeGame);
  document.getElementById("btn-pause-restart").addEventListener("click", () => startLevel(currentLevelIdx));
  document.getElementById("btn-restart").addEventListener("click", () => startLevel(currentLevelIdx));
  document.getElementById("btn-vic-restart").addEventListener("click", () => startLevel(currentLevelIdx));

  btnNextLevel.addEventListener("click", () => {
    if (currentLevelIdx < window.GAME_LEVELS.length - 1) {
      startLevel(currentLevelIdx + 1);
    }
  });

  function goToMainMenu() {
    gameState = STATE.MENU;
    hud.classList.add("hidden");
    warningBanner.classList.add("hidden");
    container.classList.remove("reversed-active");
    hideAllOverlays();
    menuOverlay.classList.remove("hidden");
  }

  document.getElementById("btn-pause-menu").addEventListener("click", goToMainMenu);
  document.getElementById("btn-go-menu").addEventListener("click", goToMainMenu);
  document.getElementById("btn-vic-menu").addEventListener("click", goToMainMenu);

  btnMute.addEventListener("click", () => {
    muted = !muted;
    btnMute.textContent = muted ? "🔇" : "🔊";
  });
})();
