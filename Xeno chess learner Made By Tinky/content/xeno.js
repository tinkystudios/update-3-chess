/**
 * xeno-hud.js
 * Draggable floating HUD — injected into chess.com / lichess.org
 * Replaces popup UI entirely. All settings live here.
 */
(function () {
  'use strict';

  if (document.getElementById('__xeno_hud__')) return;

  /* ─────────────────────────────────────────────
     STORAGE
  ───────────────────────────────────────────── */
  const S = {
    get: (k, d) => { try { const v = localStorage.getItem('xeno_' + k); return v !== null ? JSON.parse(v) : d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem('xeno_' + k, JSON.stringify(v)); } catch {} },
  };

  /* ─────────────────────────────────────────────
     VALID CREDENTIALS  (edit as needed)
  ───────────────────────────────────────────── */
  const USERS = {
    oskar:  { key: '838ed8uj4',  display: 'Oskar', tier: 'pro'  },
    admin:  { key: 'admin123', display: 'Admin', tier: 'pro'  },
    demo:   { key: 'demo',     display: 'Demo',  tier: 'free' },
  };

  /* ─────────────────────────────────────────────
     DEFAULT SETTINGS
  ───────────────────────────────────────────── */
  let cfg = S.get('cfg', {
    master:     true,
    analysis:   true,
    depth:      15,
    autoplay:   false,
    variation:  true,
    delayMin:   500,
    delayMax:   2000,
    delayFixed: 1000,
    antidetect: false,
    adMin:      5,
    adMax:      6,
  });

  let loggedIn = S.get('logged_in', false);
  let user     = S.get('user', null);
  let pos      = S.get('hud_pos', { x: 24, y: 80 });
  let collapsed = S.get('hud_collapsed', false);
  let evalData  = { score: 0, mate: null, bestMove: null };

  const ELO = {1:'~800',2:'~900',3:'~1000',4:'~1100',5:'~1200',6:'~1300',7:'~1400',8:'~1500',
    9:'~1650',10:'~1800',11:'~1950',12:'~2100',13:'~2250',14:'~2400',15:'~2600',
    16:'~2700',17:'~2800',18:'~2900',19:'~3000',20:'~3200+'};

  function saveCfg() { S.set('cfg', cfg); broadcastSettings(); }
  function broadcastSettings() {
    document.dispatchEvent(new CustomEvent('__xeno_settings__', { detail: { cfg, user } }));
  }

  /* ─────────────────────────────────────────────
     CSS
  ───────────────────────────────────────────── */
  const CSS = `
    #__xeno_hud__ {
      position: fixed;
      z-index: 2147483647;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 13px;
      color: #e8f0ff;
      user-select: none;
      -webkit-user-select: none;
      left: 24px;
      top: 80px;
      width: 300px;
      filter: drop-shadow(0 8px 32px rgba(0,0,0,0.7));
    }
    #__xeno_hud__ * { box-sizing: border-box; margin: 0; padding: 0; }

    .xh-wrap {
      background: #0d1117;
      border: 1px solid rgba(0,212,255,0.25);
      border-radius: 12px;
      overflow: hidden;
      transition: box-shadow 0.2s;
    }
    .xh-wrap:hover { box-shadow: 0 0 0 1px rgba(0,212,255,0.2); }

    /* TITLEBAR */
    .xh-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      background: #111820;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      cursor: grab;
      gap: 8px;
    }
    .xh-bar:active { cursor: grabbing; }
    .xh-brand {
      display: flex;
      align-items: center;
      gap: 7px;
      flex: 1;
    }
    .xh-logo {
      width: 22px; height: 22px;
      background: rgba(0,212,255,0.12);
      border: 1px solid rgba(0,212,255,0.3);
      border-radius: 5px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .xh-logo svg { width: 12px; height: 12px; fill: #00d4ff; }
    .xh-title {
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 15px;
      font-weight: 700;
      color: #00d4ff;
      letter-spacing: 0.1em;
    }
    .xh-bar-actions { display: flex; align-items: center; gap: 6px; }

    /* MASTER TOGGLE in bar */
    .xh-mtoggle {
      display: flex; align-items: center; gap: 5px;
    }
    .xh-mtoggle-label {
      font-size: 10px; color: #445566;
      font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
    }

    /* COLLAPSE / CLOSE BUTTONS */
    .xh-btn-icon {
      width: 22px; height: 22px;
      background: none; border: none; cursor: pointer;
      color: #445566;
      border-radius: 4px;
      display: flex; align-items: center; justify-content: center;
      transition: color 0.15s, background 0.15s;
      flex-shrink: 0;
    }
    .xh-btn-icon:hover { color: #00d4ff; background: rgba(0,212,255,0.08); }
    .xh-btn-icon svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }

    /* BODY */
    .xh-body { overflow: hidden; transition: max-height 0.3s ease, opacity 0.2s ease; max-height: 1000px; opacity: 1; }
    .xh-body.collapsed { max-height: 0; opacity: 0; }

    /* STATUS STRIP */
    .xh-status {
      display: flex; align-items: center; justify-content: space-between;
      padding: 6px 12px;
      background: #0a0e14;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .xh-status-pill { display: flex; align-items: center; gap: 5px; font-size: 11px; color: #7a90b0; }
    .xh-dot { width: 6px; height: 6px; border-radius: 50%; background: #22d474; animation: xhpulse 2s ease-in-out infinite; }
    .xh-dot.off { background: #334; animation: none; }
    @keyframes xhpulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
    .xh-site-badges { display: flex; gap: 4px; }
    .xh-badge {
      font-size: 9px; font-weight: 600; letter-spacing: 0.04em;
      padding: 2px 6px; border-radius: 3px;
      color: #445566; border: 1px solid rgba(255,255,255,0.07);
    }
    .xh-badge.on { color: #00d4ff; border-color: rgba(0,212,255,0.3); background: rgba(0,212,255,0.08); }

    /* EVAL BAR */
    .xh-eval {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 12px;
      background: #0a0e14;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .xh-eval-label { font-size: 10px; color: #445566; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; flex-shrink: 0; width: 28px; }
    .xh-eval-track { flex: 1; height: 5px; background: rgba(255,255,255,0.06); border-radius: 3px; overflow: hidden; }
    .xh-eval-fill { height: 100%; width: 50%; background: #00d4ff; border-radius: 3px; transition: width 0.5s ease, background 0.3s ease; }
    .xh-eval-score {
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 14px; font-weight: 700; color: #e8f0ff;
      min-width: 48px; text-align: right; letter-spacing: 0.02em;
    }
    .xh-eval-move {
      font-size: 11px; color: #00d4ff; font-weight: 600;
      min-width: 40px; text-align: right; letter-spacing: 0.02em;
    }

    /* SCROLL AREA */
    .xh-scroll {
      max-height: 400px;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .xh-scroll::-webkit-scrollbar { width: 3px; }
    .xh-scroll::-webkit-scrollbar-track { background: transparent; }
    .xh-scroll::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.2); border-radius: 2px; }

    /* SECTION LABEL */
    .xh-section {
      font-size: 9px; font-weight: 700; letter-spacing: 0.12em;
      text-transform: uppercase; color: #334455;
      padding: 6px 0 3px;
      border-bottom: 1px solid rgba(255,255,255,0.04);
      margin-bottom: 2px;
    }

    /* SETTING ROW */
    .xh-row {
      display: flex; align-items: center;
      justify-content: space-between;
      padding: 8px 10px;
      background: #141c28;
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 8px;
      gap: 10px;
      transition: border-color 0.15s;
    }
    .xh-row:hover { border-color: rgba(255,255,255,0.1); }
    .xh-row.glow { border-color: rgba(0,212,255,0.3); background: #121b28; }
    .xh-row-info { flex: 1; min-width: 0; }
    .xh-row-name { font-size: 12px; font-weight: 600; color: #c8d8f0; display: flex; align-items: center; gap: 5px; }
    .xh-row-name svg { width: 12px; height: 12px; fill: #334455; flex-shrink: 0; }
    .xh-row-desc { font-size: 10px; color: #445566; margin-top: 1px; line-height: 1.35; }

    /* RANGE ROW */
    .xh-row-range { flex-direction: column; align-items: stretch; gap: 7px; }
    .xh-row-range .xh-row-top { display: flex; align-items: center; justify-content: space-between; }
    .xh-range-val {
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 14px; font-weight: 700; color: #00d4ff;
      min-width: 52px; text-align: right;
    }
    input[type="range"].xh-range {
      -webkit-appearance: none; appearance: none;
      width: 100%; height: 3px;
      background: rgba(255,255,255,0.08); border-radius: 2px; outline: none; cursor: pointer;
    }
    input[type="range"].xh-range::-webkit-slider-thumb {
      -webkit-appearance: none; appearance: none;
      width: 14px; height: 14px; border-radius: 50%;
      background: #00d4ff; cursor: pointer;
      box-shadow: 0 0 7px rgba(0,212,255,0.6);
      transition: transform 0.1s;
    }
    input[type="range"].xh-range::-webkit-slider-thumb:hover { transform: scale(1.25); }

    /* TOGGLE */
    .xh-toggle { position: relative; display: inline-block; width: 36px; height: 20px; cursor: pointer; flex-shrink: 0; }
    .xh-toggle input { opacity: 0; width: 0; height: 0; }
    .xh-ttrack {
      position: absolute; inset: 0;
      background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 10px; transition: all 0.2s;
    }
    .xh-tthumb {
      position: absolute; top: 3px; left: 3px;
      width: 12px; height: 12px;
      background: #334455; border-radius: 50%; transition: all 0.2s;
    }
    .xh-toggle input:checked ~ .xh-ttrack { background: rgba(0,212,255,0.18); border-color: rgba(0,212,255,0.4); }
    .xh-toggle input:checked ~ .xh-ttrack + .xh-tthumb,
    .xh-toggle input:checked + .xh-ttrack ~ .xh-tthumb { background: #00d4ff; left: 19px; }
    .xh-toggle input:checked + .xh-ttrack { background: rgba(0,212,255,0.18); border-color: rgba(0,212,255,0.4); }

    /* SUB-ROWS */
    .xh-sub { display: flex; flex-direction: column; gap: 5px; overflow: hidden; max-height: 0; opacity: 0; transition: max-height 0.3s ease, opacity 0.2s ease; }
    .xh-sub.open { max-height: 600px; opacity: 1; }
    .xh-sub-row { margin-left: 12px; border-left: 2px solid rgba(0,212,255,0.2); border-radius: 0 8px 8px 0; padding-left: 0; }

    /* BETA BADGE */
    .xh-beta {
      display: inline-block; font-size: 8px; font-weight: 700; letter-spacing: 0.06em;
      padding: 1px 4px; border-radius: 3px;
      background: rgba(255,140,66,0.15); color: #ff8c42; border: 1px solid rgba(255,140,66,0.3);
      vertical-align: middle; margin-left: 3px;
    }

    /* LOGIN SCREEN */
    .xh-login {
      padding: 16px 14px;
      display: flex; flex-direction: column; gap: 12px;
    }
    .xh-login-hero { text-align: center; padding-bottom: 4px; }
    .xh-login-hero h2 {
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 16px; font-weight: 700; color: #e8f0ff; letter-spacing: 0.06em;
    }
    .xh-login-hero p { font-size: 11px; color: #445566; margin-top: 3px; line-height: 1.45; }
    .xh-field { display: flex; flex-direction: column; gap: 4px; }
    .xh-field label { font-size: 10px; font-weight: 700; color: #445566; letter-spacing: 0.08em; text-transform: uppercase; }
    .xh-field input {
      width: 100%; height: 36px;
      background: #0a0e14; border: 1px solid rgba(255,255,255,0.1);
      border-radius: 6px; color: #e8f0ff;
      font-family: inherit; font-size: 13px;
      padding: 0 10px; outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      user-select: text; -webkit-user-select: text;
    }
    .xh-field input::placeholder { color: #334455; }
    .xh-field input:focus { border-color: rgba(0,212,255,0.4); box-shadow: 0 0 0 2px rgba(0,212,255,0.08); }
    .xh-key-wrap { position: relative; }
    .xh-key-wrap input { padding-right: 36px; font-family: monospace; letter-spacing: 0.05em; }
    .xh-showhide {
      position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
      background: none; border: none; color: #334455; cursor: pointer; padding: 3px;
      display: flex; align-items: center; transition: color 0.15s;
    }
    .xh-showhide:hover { color: #00d4ff; }
    .xh-showhide svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
    .xh-error { font-size: 11px; color: #ff4d6a; text-align: center; min-height: 14px; }
    .xh-login-btn {
      width: 100%; height: 38px;
      background: #00d4ff; color: #000;
      border: none; border-radius: 6px;
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 15px; font-weight: 700; letter-spacing: 0.1em;
      cursor: pointer; transition: opacity 0.15s, transform 0.1s;
    }
    .xh-login-btn:hover { opacity: 0.9; transform: translateY(-1px); }
    .xh-login-btn:active { transform: translateY(0); opacity: 0.8; }

    /* USER BAR */
    .xh-userbar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 7px 12px;
      background: #0d1520;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }
    .xh-user-left { display: flex; align-items: center; gap: 7px; }
    .xh-avatar {
      width: 24px; height: 24px; border-radius: 50%;
      background: rgba(0,212,255,0.12); border: 1px solid rgba(0,212,255,0.3);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Rajdhani', sans-serif; font-size: 11px; font-weight: 700; color: #00d4ff;
    }
    .xh-uname { font-size: 12px; font-weight: 600; color: #c8d8f0; }
    .xh-tier {
      font-size: 9px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
      padding: 1px 5px; border-radius: 3px;
    }
    .xh-tier-pro { background: rgba(0,212,255,0.12); color: #00d4ff; border: 1px solid rgba(0,212,255,0.25); }
    .xh-tier-free { background: rgba(122,144,176,0.1); color: #7a90b0; border: 1px solid rgba(122,144,176,0.2); }
    .xh-signout {
      background: none; border: 1px solid rgba(255,255,255,0.07); border-radius: 4px;
      color: #445566; font-size: 10px; font-weight: 500; padding: 3px 7px;
      cursor: pointer; transition: all 0.15s; font-family: inherit;
    }
    .xh-signout:hover { border-color: #ff4d6a; color: #ff4d6a; }

    /* FOOTER */
    .xh-footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 7px 12px;
      background: #0a0e14;
      border-top: 1px solid rgba(255,255,255,0.04);
    }
    .xh-footer-l { font-size: 10px; color: #334455; }
    .xh-footer-l span { color: #00d4ff; font-weight: 600; }
    .xh-dom { display: flex; align-items: center; gap: 4px; font-size: 10px; color: #334455; }
    .xh-dom-dot { width: 5px; height: 5px; border-radius: 50%; background: #22d474; }
    .xh-dom-dot.warn { background: #ff8c42; }

    /* ELO HINT ROW */
    .xh-elo-hints { display: flex; justify-content: space-between; font-size: 9px; color: #334455; margin-top: 2px; }

    /* HIDDEN */
    .xh-hidden { display: none !important; }

    /* ── DO NOT TOUCH BUTTON ── */
    .xh-dnt-btn {
      width: 100%;
      margin: 8px 0 4px;
      padding: 11px 0;
      background: linear-gradient(135deg, #1a0030 0%, #2d0050 50%, #1a0030 100%);
      border: 1px solid rgba(180, 0, 255, 0.5);
      border-radius: 8px;
      color: #ff00ff;
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all 0.2s;
      box-shadow: 0 0 12px rgba(180,0,255,0.3), inset 0 0 20px rgba(180,0,255,0.05);
      animation: xh-dnt-idle 3s ease-in-out infinite;
    }
    @keyframes xh-dnt-idle {
      0%,100% { box-shadow: 0 0 12px rgba(180,0,255,0.3), inset 0 0 20px rgba(180,0,255,0.05); border-color: rgba(180,0,255,0.5); }
      50% { box-shadow: 0 0 24px rgba(255,0,255,0.5), inset 0 0 30px rgba(255,0,255,0.1); border-color: rgba(255,0,255,0.8); }
    }
    .xh-dnt-btn::before {
      content: '';
      position: absolute;
      top: -50%; left: -60%;
      width: 40%; height: 200%;
      background: rgba(255,255,255,0.08);
      transform: skewX(-20deg);
      animation: xh-dnt-shine 4s ease-in-out infinite;
    }
    @keyframes xh-dnt-shine {
      0%,70%,100% { left: -60%; opacity: 0; }
      40% { left: 130%; opacity: 1; }
    }
    .xh-dnt-btn:hover {
      transform: scale(1.02);
      box-shadow: 0 0 30px rgba(255,0,255,0.7), inset 0 0 30px rgba(255,0,255,0.15);
      border-color: #ff00ff;
    }
    .xh-dnt-btn:active { transform: scale(0.98); }
    .xh-dnt-btn.playing {
      animation: xh-dnt-playing 0.5s ease-in-out infinite alternate;
      border-color: #ff00ff;
      color: #fff;
    }
    @keyframes xh-dnt-playing {
      from { box-shadow: 0 0 20px rgba(255,0,255,0.6), inset 0 0 20px rgba(255,0,255,0.1); }
      to   { box-shadow: 0 0 50px rgba(255,0,255,1),   inset 0 0 40px rgba(255,0,255,0.2); }
    }

    /* ── 999 FULLSCREEN OVERLAY ── */
    #__xeno_999__ {
      position: fixed;
      inset: 0;
      z-index: 2147483646;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.5s ease;
      overflow: hidden;
    }
    #__xeno_999__.active { pointer-events: all; opacity: 1; }

    /* Layered bg */
    #__xeno_999__ .n9-bg {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 30% 40%, #1a003a 0%, #000 60%);
    }
    /* Smoke particles */
    #__xeno_999__ .n9-smoke {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 60% 40% at 20% 80%, rgba(120,0,200,0.15) 0%, transparent 70%),
        radial-gradient(ellipse 40% 60% at 80% 20%, rgba(0,200,255,0.08) 0%, transparent 70%),
        radial-gradient(ellipse 50% 30% at 50% 50%, rgba(200,0,150,0.1) 0%, transparent 70%);
      animation: n9-smoke 8s ease-in-out infinite alternate;
    }
    @keyframes n9-smoke {
      from { transform: scale(1) rotate(0deg); opacity: 0.7; }
      to   { transform: scale(1.3) rotate(5deg); opacity: 1; }
    }

    /* 999 giant text */
    #__xeno_999__ .n9-nnn {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      font-family: 'Rajdhani', 'Impact', 'Arial Black', sans-serif;
      font-size: clamp(120px, 25vw, 320px);
      font-weight: 900;
      letter-spacing: -0.05em;
      color: transparent;
      -webkit-text-stroke: 2px rgba(180,0,255,0.6);
      text-stroke: 2px rgba(180,0,255,0.6);
      animation: n9-999-pulse 0.8s ease-in-out infinite alternate;
      user-select: none;
      white-space: nowrap;
    }
    @keyframes n9-999-pulse {
      from { -webkit-text-stroke-color: rgba(180,0,255,0.4); filter: drop-shadow(0 0 20px rgba(180,0,255,0.3)); transform: translate(-50%,-50%) scale(1); }
      to   { -webkit-text-stroke-color: rgba(255,0,255,0.9); filter: drop-shadow(0 0 60px rgba(255,0,255,0.8)) drop-shadow(0 0 120px rgba(180,0,255,0.4)); transform: translate(-50%,-50%) scale(1.02); }
    }

    /* Floating glitch lines */
    #__xeno_999__ .n9-glitch-line {
      position: absolute;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(0,212,255,0.8), rgba(255,0,255,0.8), transparent);
      animation: n9-glitch-move linear infinite;
      opacity: 0;
    }
    @keyframes n9-glitch-move {
      0%   { opacity: 0; transform: scaleX(0) translateX(-100%); }
      10%  { opacity: 1; }
      90%  { opacity: 1; }
      100% { opacity: 0; transform: scaleX(1) translateX(100vw); }
    }

    /* Beat flash */
    #__xeno_999__ .n9-flash {
      position: absolute; inset: 0;
      background: rgba(180,0,255,0.12);
      opacity: 0;
      pointer-events: none;
    }
    #__xeno_999__.beat .n9-flash {
      animation: n9-flash-anim 0.15s ease-out forwards;
    }
    @keyframes n9-flash-anim {
      0%   { opacity: 1; }
      100% { opacity: 0; }
    }

    /* Falling stars / sparks */
    #__xeno_999__ .n9-spark {
      position: absolute;
      width: 3px; height: 3px;
      border-radius: 50%;
      background: #ff00ff;
      box-shadow: 0 0 6px #ff00ff, 0 0 12px rgba(255,0,255,0.5);
      animation: n9-fall linear infinite;
      opacity: 0;
    }
    @keyframes n9-fall {
      0%   { opacity: 0; transform: translateY(-20px) scale(0); }
      10%  { opacity: 1; transform: translateY(0) scale(1); }
      90%  { opacity: 0.8; }
      100% { opacity: 0; transform: translateY(100vh) scale(0.3); }
    }

    /* Lyrics / text lines scrolling */
    #__xeno_999__ .n9-words {
      position: absolute;
      bottom: 15%;
      left: 50%;
      transform: translateX(-50%);
      text-align: center;
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: clamp(16px, 3vw, 32px);
      font-weight: 700;
      letter-spacing: 0.12em;
      color: rgba(255,255,255,0.9);
      text-transform: uppercase;
      text-shadow: 0 0 20px rgba(255,0,255,0.8), 0 0 40px rgba(180,0,255,0.5);
      animation: n9-words-fade 4s ease-in-out infinite;
      white-space: nowrap;
    }
    @keyframes n9-words-fade {
      0%,100% { opacity: 0; transform: translateX(-50%) translateY(10px); }
      15%,85% { opacity: 1; transform: translateX(-50%) translateY(0); }
    }

    /* Scanlines */
    #__xeno_999__ .n9-scanlines {
      position: absolute; inset: 0;
      background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0,0,0,0.08) 2px,
        rgba(0,0,0,0.08) 4px
      );
      pointer-events: none;
      animation: n9-scan 0.1s steps(1) infinite;
    }
    @keyframes n9-scan {
      0%,100% { opacity: 0.4; }
      50%     { opacity: 0.6; }
    }

    /* VHS glitch effect */
    #__xeno_999__ .n9-vhs {
      position: absolute; inset: 0;
      pointer-events: none;
      animation: n9-vhs-anim 0.3s steps(1) infinite;
      opacity: 0.03;
    }
    @keyframes n9-vhs-anim {
      0%   { background: linear-gradient(transparent 45%, rgba(0,212,255,0.8) 45%, rgba(0,212,255,0.8) 46%, transparent 46%); transform: translateX(0); }
      33%  { background: linear-gradient(transparent 70%, rgba(255,0,255,0.8) 70%, rgba(255,0,255,0.8) 71%, transparent 71%); transform: translateX(-3px); }
      66%  { background: linear-gradient(transparent 20%, rgba(180,0,255,0.8) 20%, rgba(180,0,255,0.8) 21%, transparent 21%); transform: translateX(3px); }
      100% { background: none; transform: translateX(0); }
    }

    /* Corner 999 stamps */
    #__xeno_999__ .n9-stamp {
      position: absolute;
      font-family: 'Rajdhani', 'Impact', sans-serif;
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.3em;
      color: rgba(180,0,255,0.4);
      text-transform: uppercase;
      animation: n9-stamp-blink 2s ease-in-out infinite;
    }
    #__xeno_999__ .n9-stamp.tl { top: 20px; left: 24px; }
    #__xeno_999__ .n9-stamp.tr { top: 20px; right: 24px; text-align: right; }
    #__xeno_999__ .n9-stamp.bl { bottom: 20px; left: 24px; }
    #__xeno_999__ .n9-stamp.br { bottom: 20px; right: 24px; text-align: right; }
    @keyframes n9-stamp-blink {
      0%,100% { opacity: 0.4; }
      50%     { opacity: 0.9; color: rgba(255,0,255,0.7); }
    }

    /* Close button */
    #__xeno_999__ .n9-close {
      position: absolute;
      top: 20px; right: 24px;
      background: none; border: 1px solid rgba(255,0,255,0.3);
      border-radius: 4px; color: rgba(255,0,255,0.6);
      font-family: 'Rajdhani', sans-serif;
      font-size: 11px; font-weight: 700; letter-spacing: 0.1em;
      padding: 4px 10px; cursor: pointer;
      transition: all 0.2s;
    }
    #__xeno_999__ .n9-close:hover { border-color: #ff00ff; color: #fff; background: rgba(255,0,255,0.1); }

    /* Equalizer bars */
    #__xeno_999__ .n9-eq {
      position: absolute;
      bottom: 8%;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: flex-end;
      gap: 4px;
      height: 60px;
    }
    #__xeno_999__ .n9-eq-bar {
      width: 6px;
      background: linear-gradient(to top, #b400ff, #ff00ff, #00d4ff);
      border-radius: 3px 3px 0 0;
      animation: n9-eq-bounce linear infinite;
      box-shadow: 0 0 8px rgba(255,0,255,0.6);
    }
    @keyframes n9-eq-bounce {
      0%,100% { transform: scaleY(0.1); }
      50%     { transform: scaleY(1); }
    }
  `;

  /* ─────────────────────────────────────────────
     INJECT STYLE
  ───────────────────────────────────────────── */
  const styleEl = document.createElement('style');
  styleEl.id = '__xeno_style__';
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  /* ─────────────────────────────────────────────
     BUILD HUD HTML
  ───────────────────────────────────────────── */
  const hud = document.createElement('div');
  hud.id = '__xeno_hud__';
  hud.style.left = pos.x + 'px';
  hud.style.top  = pos.y + 'px';

  hud.innerHTML = `
  <div class="xh-wrap" id="xhWrap">

    <!-- TITLE BAR -->
    <div class="xh-bar" id="xhBar">
      <div class="xh-brand">
        <div class="xh-logo">
          <svg viewBox="0 0 24 24"><path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"/></svg>
        </div>
        <span class="xh-title">XENO</span>
      </div>
      <div class="xh-bar-actions">
        <div class="xh-mtoggle">
          <span class="xh-mtoggle-label" id="xhMLabel">ON</span>
          <label class="xh-toggle" title="Master on/off">
            <input type="checkbox" id="xhMaster">
            <div class="xh-ttrack"></div>
            <div class="xh-tthumb"></div>
          </label>
        </div>
        <button class="xh-btn-icon" id="xhCollapseBtn" title="Collapse">
          <svg viewBox="0 0 24 24" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <button class="xh-btn-icon" id="xhCloseBtn" title="Hide HUD">
          <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- COLLAPSIBLE BODY -->
    <div class="xh-body" id="xhBody">

      <!-- ── LOGIN SCREEN ── -->
      <div id="xhLoginScreen">
        <div class="xh-login">
          <div class="xh-login-hero">
            <h2>Sign In to Xeno</h2>
            <p>Enter your username and access key<br>to activate the engine.</p>
          </div>
          <div class="xh-field">
            <label>Username</label>
            <input type="text" id="xhUser" placeholder="e.g. Oskar" autocomplete="off" spellcheck="false">
          </div>
          <div class="xh-field">
            <label>Access Key</label>
            <div class="xh-key-wrap">
              <input type="password" id="xhKey" placeholder="e.g. 8388uj4" autocomplete="off" spellcheck="false">
              <button class="xh-showhide" id="xhEyeBtn" type="button">
                <svg id="xhEyeShow" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg id="xhEyeHide" viewBox="0 0 24 24" class="xh-hidden"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
            </div>
          </div>
          <div class="xh-error" id="xhLoginErr"></div>
          <button class="xh-login-btn" id="xhLoginBtn">ACTIVATE ENGINE</button>
        </div>
      </div>

      <!-- ── MAIN SCREEN ── -->
      <div id="xhMainScreen" class="xh-hidden">

        <!-- USER BAR -->
        <div class="xh-userbar">
          <div class="xh-user-left">
            <div class="xh-avatar" id="xhAvatar">OS</div>
            <span class="xh-uname" id="xhUname">Oskar</span>
            <span class="xh-tier xh-tier-pro" id="xhTierBadge">PRO</span>
          </div>
          <button class="xh-signout" id="xhSignout">Sign Out</button>
        </div>

        <!-- STATUS STRIP -->
        <div class="xh-status">
          <div class="xh-status-pill">
            <div class="xh-dot" id="xhStatusDot"></div>
            <span id="xhStatusTxt">Engine Ready</span>
          </div>
          <div class="xh-site-badges">
            <div class="xh-badge on" id="xhBadgeChess">chess.com</div>
            <div class="xh-badge on" id="xhBadgeLichess">lichess.org</div>
          </div>
        </div>

        <!-- EVAL BAR -->
        <div class="xh-eval">
          <div class="xh-eval-label">EVAL</div>
          <div class="xh-eval-track">
            <div class="xh-eval-fill" id="xhEvalFill"></div>
          </div>
          <div class="xh-eval-score" id="xhEvalScore">+0.0</div>
          <div class="xh-eval-move" id="xhEvalMove">—</div>
        </div>

        <!-- SETTINGS SCROLL -->
        <div class="xh-scroll">

          <!-- ── ANALYSIS ── -->
          <div class="xh-section">Analysis</div>

          <div class="xh-row" id="xhRowAnalysis">
            <div class="xh-row-info">
              <div class="xh-row-name">
                <svg viewBox="0 0 24 24"><path d="M12 2L4 7v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V7l-8-5z"/></svg>
                Best Move Overlay
              </div>
              <div class="xh-row-desc">Show arrows & highlights on board</div>
            </div>
            <label class="xh-toggle">
              <input type="checkbox" id="xhAnalysis">
              <div class="xh-ttrack"></div>
              <div class="xh-tthumb"></div>
            </label>
          </div>

          <div class="xh-row xh-row-range">
            <div class="xh-row-top">
              <div class="xh-row-info">
                <div class="xh-row-name">
                  <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  Engine Strength
                </div>
                <div class="xh-row-desc">Search depth — affects ELO estimate</div>
              </div>
              <div class="xh-range-val" id="xhDepthVal">~2600</div>
            </div>
            <input type="range" class="xh-range" id="xhDepth" min="1" max="20" value="15" step="1">
            <div class="xh-elo-hints"><span>~800</span><span>~1500</span><span>~2100</span><span>~3200+</span></div>
          </div>

          <!-- ── AUTOPLAY ── -->
          <div class="xh-section">Autoplay</div>

          <div class="xh-row" id="xhRowAutoplay">
            <div class="xh-row-info">
              <div class="xh-row-name">
                <svg viewBox="0 0 24 24" fill="#334455"><path d="M5 3l14 9-14 9V3z"/></svg>
                Autoplay
              </div>
              <div class="xh-row-desc">Auto-execute engine's best move</div>
            </div>
            <label class="xh-toggle">
              <input type="checkbox" id="xhAutoplay">
              <div class="xh-ttrack"></div>
              <div class="xh-tthumb"></div>
            </label>
          </div>

          <div class="xh-sub" id="xhAutoplaySub">

            <div class="xh-row xh-sub-row">
              <div class="xh-row-info">
                <div class="xh-row-name">Time Variation</div>
                <div class="xh-row-desc">Randomize delay for human timing</div>
              </div>
              <label class="xh-toggle">
                <input type="checkbox" id="xhVariation">
                <div class="xh-ttrack"></div>
                <div class="xh-tthumb"></div>
              </label>
            </div>

            <div class="xh-row xh-row-range xh-sub-row" id="xhDelayMinRow">
              <div class="xh-row-top">
                <div class="xh-row-info">
                  <div class="xh-row-name">Min Delay</div>
                  <div class="xh-row-desc">Fastest move time</div>
                </div>
                <div class="xh-range-val" id="xhDelayMinVal">500ms</div>
              </div>
              <input type="range" class="xh-range" id="xhDelayMin" min="100" max="3000" value="500" step="100">
            </div>

            <div class="xh-row xh-row-range xh-sub-row" id="xhDelayMaxRow">
              <div class="xh-row-top">
                <div class="xh-row-info">
                  <div class="xh-row-name">Max Delay</div>
                  <div class="xh-row-desc">Slowest move time</div>
                </div>
                <div class="xh-range-val" id="xhDelayMaxVal">2000ms</div>
              </div>
              <input type="range" class="xh-range" id="xhDelayMax" min="500" max="10000" value="2000" step="100">
            </div>

            <div class="xh-row xh-row-range xh-sub-row xh-hidden" id="xhDelayFixedRow">
              <div class="xh-row-top">
                <div class="xh-row-info">
                  <div class="xh-row-name">Fixed Delay</div>
                  <div class="xh-row-desc">Exact delay before each move</div>
                </div>
                <div class="xh-range-val" id="xhDelayFixedVal">1000ms</div>
              </div>
              <input type="range" class="xh-range" id="xhDelayFixed" min="100" max="5000" value="1000" step="100">
            </div>

          </div>

          <!-- ── ANTIDETECT ── -->
          <div class="xh-section">Anti-Detection <span class="xh-beta">BETA</span></div>

          <div class="xh-row" id="xhRowAntidetect">
            <div class="xh-row-info">
              <div class="xh-row-name">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                Antidetect Mode
              </div>
              <div class="xh-row-desc">Occasionally plays a weaker move (orange)</div>
            </div>
            <label class="xh-toggle">
              <input type="checkbox" id="xhAntidetect">
              <div class="xh-ttrack"></div>
              <div class="xh-tthumb"></div>
            </label>
          </div>

          <div class="xh-sub" id="xhAntidetectSub">

            <div class="xh-row xh-row-range xh-sub-row">
              <div class="xh-row-top">
                <div class="xh-row-info">
                  <div class="xh-row-name">Min Interval</div>
                  <div class="xh-row-desc">Fewest moves between weak moves</div>
                </div>
                <div class="xh-range-val" id="xhAdMinVal">5</div>
              </div>
              <input type="range" class="xh-range" id="xhAdMin" min="1" max="15" value="5" step="1">
            </div>

            <div class="xh-row xh-row-range xh-sub-row">
              <div class="xh-row-top">
                <div class="xh-row-info">
                  <div class="xh-row-name">Max Interval</div>
                  <div class="xh-row-desc">Most moves between weak moves</div>
                </div>
                <div class="xh-range-val" id="xhAdMaxVal">6</div>
              </div>
              <input type="range" class="xh-range" id="xhAdMax" min="2" max="20" value="6" step="1">
            </div>

          </div>

          <div style="height:6px"></div>

          <!-- ── DO NOT TOUCH ── -->
          <button class="xh-dnt-btn" id="xhDNT">⚠️ &nbsp; DO NOT TOUCH &nbsp; ⚠️</button>

        </div><!-- /xh-scroll -->

        <!-- FOOTER -->
        <div class="xh-footer">
          <div class="xh-footer-l">Engine: <span>Stockfish 16</span></div>
          <div class="xh-dom">
            <div class="xh-dom-dot" id="xhDomDot"></div>
            <span id="xhDomTxt">DOM OK</span>
          </div>
        </div>

      </div><!-- /xhMainScreen -->
    </div><!-- /xhBody -->
  </div>
  `;

  document.body.appendChild(hud);

  /* ─────────────────────────────────────────────
     REFS
  ───────────────────────────────────────────── */
  const $ = id => document.getElementById(id);

  const xhWrap       = $('xhWrap');
  const xhBar        = $('xhBar');
  const xhBody       = $('xhBody');
  const xhCollapseBtn = $('xhCollapseBtn');
  const xhCloseBtn   = $('xhCloseBtn');

  const xhLoginScreen = $('xhLoginScreen');
  const xhMainScreen  = $('xhMainScreen');
  const xhUser        = $('xhUser');
  const xhKey         = $('xhKey');
  const xhLoginErr    = $('xhLoginErr');
  const xhLoginBtn    = $('xhLoginBtn');
  const xhEyeBtn      = $('xhEyeBtn');
  const xhEyeShow     = $('xhEyeShow');
  const xhEyeHide     = $('xhEyeHide');

  const xhAvatar      = $('xhAvatar');
  const xhUname       = $('xhUname');
  const xhTierBadge   = $('xhTierBadge');
  const xhSignout     = $('xhSignout');

  const xhMaster      = $('xhMaster');
  const xhMLabel      = $('xhMLabel');
  const xhStatusDot   = $('xhStatusDot');
  const xhStatusTxt   = $('xhStatusTxt');

  const xhEvalFill    = $('xhEvalFill');
  const xhEvalScore   = $('xhEvalScore');
  const xhEvalMove    = $('xhEvalMove');

  const xhAnalysis    = $('xhAnalysis');
  const xhDepth       = $('xhDepth');
  const xhDepthVal    = $('xhDepthVal');

  const xhAutoplay    = $('xhAutoplay');
  const xhAutoplaySub = $('xhAutoplaySub');
  const xhVariation   = $('xhVariation');
  const xhDelayMin    = $('xhDelayMin');
  const xhDelayMax    = $('xhDelayMax');
  const xhDelayFixed  = $('xhDelayFixed');
  const xhDelayMinVal = $('xhDelayMinVal');
  const xhDelayMaxVal = $('xhDelayMaxVal');
  const xhDelayFixedVal = $('xhDelayFixedVal');
  const xhDelayMinRow = $('xhDelayMinRow');
  const xhDelayMaxRow = $('xhDelayMaxRow');
  const xhDelayFixedRow = $('xhDelayFixedRow');

  const xhAntidetect    = $('xhAntidetect');
  const xhAntidetectSub = $('xhAntidetectSub');
  const xhAdMin         = $('xhAdMin');
  const xhAdMax         = $('xhAdMax');
  const xhAdMinVal      = $('xhAdMinVal');
  const xhAdMaxVal      = $('xhAdMaxVal');

  /* ─────────────────────────────────────────────
     DRAGGING
  ───────────────────────────────────────────── */
  let dragging = false, dragOX = 0, dragOY = 0;

  xhBar.addEventListener('mousedown', e => {
    if (e.target.closest('input, button, label')) return;
    dragging = true;
    dragOX = e.clientX - hud.offsetLeft;
    dragOY = e.clientY - hud.offsetTop;
    hud.style.transition = 'none';
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const x = Math.max(0, Math.min(window.innerWidth  - hud.offsetWidth,  e.clientX - dragOX));
    const y = Math.max(0, Math.min(window.innerHeight - hud.offsetHeight, e.clientY - dragOY));
    hud.style.left = x + 'px';
    hud.style.top  = y + 'px';
  });

  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    pos = { x: parseInt(hud.style.left), y: parseInt(hud.style.top) };
    S.set('hud_pos', pos);
  });

  /* ─────────────────────────────────────────────
     COLLAPSE / CLOSE
  ───────────────────────────────────────────── */
  xhCollapseBtn.addEventListener('click', () => {
    collapsed = !collapsed;
    xhBody.classList.toggle('collapsed', collapsed);
    S.set('hud_collapsed', collapsed);
    const poly = xhCollapseBtn.querySelector('polyline');
    if (poly) poly.setAttribute('points', collapsed ? '6 15 12 9 18 15' : '6 9 12 15 18 9');
  });

  xhCloseBtn.addEventListener('click', () => {
    hud.style.display = 'none';
    S.set('hud_hidden', true);
  });

  /* ─────────────────────────────────────────────
     AUTH
  ───────────────────────────────────────────── */
  function showLogin() {
    xhLoginScreen.classList.remove('xh-hidden');
    xhMainScreen.classList.add('xh-hidden');
  }

  function showMain(u) {
    xhLoginScreen.classList.add('xh-hidden');
    xhMainScreen.classList.remove('xh-hidden');
    xhAvatar.textContent     = u.display.slice(0, 2).toUpperCase();
    xhUname.textContent      = u.display;
    xhTierBadge.textContent  = u.tier.toUpperCase();
    xhTierBadge.className    = 'xh-tier xh-tier-' + u.tier;
    applySettings();
  }

  xhLoginBtn.addEventListener('click', doLogin);
  xhKey.addEventListener('keydown',  e => { if (e.key === 'Enter') doLogin(); });
  xhUser.addEventListener('keydown', e => { if (e.key === 'Enter') xhKey.focus(); });

  function doLogin() {
    xhLoginErr.textContent = '';
    const uname = xhUser.value.trim().toLowerCase();
    const key   = xhKey.value.trim();
    if (!uname) { xhLoginErr.textContent = 'Enter your username.'; return; }
    if (!key)   { xhLoginErr.textContent = 'Enter your access key.'; return; }
    const u = USERS[uname];
    if (!u || u.key !== key) {
      xhLoginErr.textContent = 'Invalid username or key.';
      xhKey.value = '';
      xhKey.focus();
      return;
    }
    loggedIn = true;
    user = { ...u, uname };
    S.set('logged_in', true);
    S.set('user', user);
    showMain(user);
  }

  xhSignout.addEventListener('click', () => {
    loggedIn = false; user = null;
    S.set('logged_in', false); S.set('user', null);
    xhUser.value = ''; xhKey.value = ''; xhLoginErr.textContent = '';
    showLogin();
  });

  xhEyeBtn.addEventListener('click', () => {
    const isPass = xhKey.type === 'password';
    xhKey.type = isPass ? 'text' : 'password';
    xhEyeShow.classList.toggle('xh-hidden', isPass);
    xhEyeHide.classList.toggle('xh-hidden', !isPass);
  });

  /* ─────────────────────────────────────────────
     MASTER TOGGLE
  ───────────────────────────────────────────── */
  xhMaster.addEventListener('change', () => {
    cfg.master = xhMaster.checked;
    xhMLabel.textContent = cfg.master ? 'ON' : 'OFF';
    xhStatusDot.className = 'xh-dot' + (cfg.master ? '' : ' off');
    xhStatusTxt.textContent = cfg.master ? 'Engine Ready' : 'Extension Paused';
    saveCfg();
  });

  /* ─────────────────────────────────────────────
     ANALYSIS
  ───────────────────────────────────────────── */
  xhAnalysis.addEventListener('change', () => {
    cfg.analysis = xhAnalysis.checked;
    $('xhRowAnalysis').classList.toggle('glow', cfg.analysis);
    saveCfg();
  });

  xhDepth.addEventListener('input', () => {
    cfg.depth = parseInt(xhDepth.value);
    xhDepthVal.textContent = ELO[cfg.depth] || '~' + cfg.depth;
    saveCfg();
  });

  /* ─────────────────────────────────────────────
     AUTOPLAY
  ───────────────────────────────────────────── */
  xhAutoplay.addEventListener('change', () => {
    cfg.autoplay = xhAutoplay.checked;
    $('xhRowAutoplay').classList.toggle('glow', cfg.autoplay);
    xhAutoplaySub.classList.toggle('open', cfg.autoplay);
    saveCfg();
  });

  xhVariation.addEventListener('change', () => {
    cfg.variation = xhVariation.checked;
    xhDelayMinRow.classList.toggle('xh-hidden', !cfg.variation);
    xhDelayMaxRow.classList.toggle('xh-hidden', !cfg.variation);
    xhDelayFixedRow.classList.toggle('xh-hidden', cfg.variation);
    saveCfg();
  });

  xhDelayMin.addEventListener('input', () => { cfg.delayMin = parseInt(xhDelayMin.value); xhDelayMinVal.textContent = cfg.delayMin + 'ms'; saveCfg(); });
  xhDelayMax.addEventListener('input', () => { cfg.delayMax = parseInt(xhDelayMax.value); xhDelayMaxVal.textContent = cfg.delayMax + 'ms'; saveCfg(); });
  xhDelayFixed.addEventListener('input', () => { cfg.delayFixed = parseInt(xhDelayFixed.value); xhDelayFixedVal.textContent = cfg.delayFixed + 'ms'; saveCfg(); });

  /* ─────────────────────────────────────────────
     ANTIDETECT
  ───────────────────────────────────────────── */
  xhAntidetect.addEventListener('change', () => {
    cfg.antidetect = xhAntidetect.checked;
    $('xhRowAntidetect').classList.toggle('glow', cfg.antidetect);
    xhAntidetectSub.classList.toggle('open', cfg.antidetect);
    saveCfg();
  });

  xhAdMin.addEventListener('input', () => { cfg.adMin = parseInt(xhAdMin.value); xhAdMinVal.textContent = cfg.adMin; saveCfg(); });
  xhAdMax.addEventListener('input', () => { cfg.adMax = parseInt(xhAdMax.value); xhAdMaxVal.textContent = cfg.adMax; saveCfg(); });

  /* ─────────────────────────────────────────────
     APPLY ALL SETTINGS TO UI
  ───────────────────────────────────────────── */
  function applySettings() {
    xhMaster.checked  = cfg.master;
    xhMLabel.textContent = cfg.master ? 'ON' : 'OFF';
    xhStatusDot.className = 'xh-dot' + (cfg.master ? '' : ' off');
    xhStatusTxt.textContent = cfg.master ? 'Engine Ready' : 'Extension Paused';

    xhAnalysis.checked = cfg.analysis;
    $('xhRowAnalysis').classList.toggle('glow', cfg.analysis);

    xhDepth.value = cfg.depth;
    xhDepthVal.textContent = ELO[cfg.depth] || '~' + cfg.depth;

    xhAutoplay.checked = cfg.autoplay;
    $('xhRowAutoplay').classList.toggle('glow', cfg.autoplay);
    xhAutoplaySub.classList.toggle('open', cfg.autoplay);

    xhVariation.checked = cfg.variation;
    xhDelayMin.value  = cfg.delayMin;
    xhDelayMax.value  = cfg.delayMax;
    xhDelayFixed.value = cfg.delayFixed;
    xhDelayMinVal.textContent   = cfg.delayMin + 'ms';
    xhDelayMaxVal.textContent   = cfg.delayMax + 'ms';
    xhDelayFixedVal.textContent = cfg.delayFixed + 'ms';
    xhDelayMinRow.classList.toggle('xh-hidden', !cfg.variation);
    xhDelayMaxRow.classList.toggle('xh-hidden', !cfg.variation);
    xhDelayFixedRow.classList.toggle('xh-hidden', cfg.variation);

    xhAntidetect.checked = cfg.antidetect;
    $('xhRowAntidetect').classList.toggle('glow', cfg.antidetect);
    xhAntidetectSub.classList.toggle('open', cfg.antidetect);
    xhAdMin.value = cfg.adMin;
    xhAdMax.value = cfg.adMax;
    xhAdMinVal.textContent = cfg.adMin;
    xhAdMaxVal.textContent = cfg.adMax;

    // Site badge highlight
    const host = location.hostname;
    $('xhBadgeChess').classList.toggle('on',    host.includes('chess.com'));
    $('xhBadgeLichess').classList.toggle('on',  host.includes('lichess.org'));
  }

  /* ─────────────────────────────────────────────
     EVAL UPDATES (from content.js via CustomEvent)
  ───────────────────────────────────────────── */
  document.addEventListener('__xeno_eval__', e => {
    const { score, mate, bestMove } = e.detail || {};
    if (mate != null) {
      xhEvalScore.textContent = 'M' + Math.abs(mate);
      xhEvalScore.style.color = mate > 0 ? '#22d474' : '#ff4d6a';
      xhEvalFill.style.width  = mate > 0 ? '90%' : '10%';
      xhEvalFill.style.background = mate > 0 ? '#22d474' : '#ff4d6a';
    } else if (score != null) {
      const s = parseFloat(score);
      xhEvalScore.textContent = s >= 0 ? '+' + s.toFixed(1) : s.toFixed(1);
      xhEvalScore.style.color = s > 0.5 ? '#22d474' : s < -0.5 ? '#ff4d6a' : '#e8f0ff';
      const pct = Math.min(95, Math.max(5, 50 + s * 4));
      xhEvalFill.style.width = pct + '%';
      xhEvalFill.style.background = s > 0.5 ? 'linear-gradient(90deg,#22d474,#00d4ff)' : s < -0.5 ? '#ff4d6a' : '#00d4ff';
    }
    if (bestMove) xhEvalMove.textContent = bestMove;
  });

  /* DOM health check */
  document.addEventListener('__xeno_dom__', e => {
    const ok = e.detail?.ok !== false;
    $('xhDomDot').className = 'xh-dom-dot' + (ok ? '' : ' warn');
    $('xhDomTxt').textContent = ok ? 'DOM OK' : 'DOM Issue';
  });

  /* ─────────────────────────────────────────────
     RESTORE POSITION & COLLAPSED STATE
  ───────────────────────────────────────────── */
  hud.style.left = pos.x + 'px';
  hud.style.top  = pos.y + 'px';

  if (collapsed) {
    xhBody.classList.add('collapsed');
    const poly = xhCollapseBtn.querySelector('polyline');
    if (poly) poly.setAttribute('points', '6 15 12 9 18 15');
  }

  if (S.get('hud_hidden', false)) {
    hud.style.display = 'none';
  }

  /* ─────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────── */
  if (loggedIn && user) {
    showMain(user);
  } else {
    showLogin();
    // Apply master toggle state even on login screen
    xhMaster.checked = cfg.master;
    xhMLabel.textContent = cfg.master ? 'ON' : 'OFF';
  }

  /* ─────────────────────────────────────────────
     KEYBOARD SHORTCUT: Alt+X to toggle HUD
  ───────────────────────────────────────────── */
  document.addEventListener('keydown', e => {
    if (e.altKey && e.key === 'x') {
      const hidden = hud.style.display === 'none';
      hud.style.display = hidden ? '' : 'none';
      S.set('hud_hidden', !hidden);
    }
  });

  /* ─────────────────────────────────────────────
     DO NOT TOUCH — 999 OVERLAY
  ───────────────────────────────────────────── */
  (function() {
    const WORDS = [
      'LEGENDS NEVER DIE', '999', 'ALL OUT', 'RIGHTEOUS',
      'WISHING WELL', 'INTO YOUR ARMS', 'LUCID DREAMS',
      'ARMED & DANGEROUS', 'ROBBERY', 'FAST', 'SMILE',
      'COME & GO', 'CONVERSATIONS', 'TELL ME U LUV ME',
      'LIFE\'S A MESS', 'HATE THE OTHER SIDE', 'CIGARETTES',
      '999 FOREVER', 'LONG GONE', 'BANDIT',
    ];

    // Build the overlay DOM
    function buildOverlay() {
      if (document.getElementById('__xeno_999__')) return document.getElementById('__xeno_999__');

      const ov = document.createElement('div');
      ov.id = '__xeno_999__';

      // Sparks
      let sparks = '';
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * 100;
        const dur = 3 + Math.random() * 5;
        const delay = Math.random() * 6;
        const size = 2 + Math.random() * 4;
        const color = Math.random() > 0.5 ? '#ff00ff' : '#00d4ff';
        sparks += `<div class="n9-spark" style="left:${x}%;width:${size}px;height:${size}px;background:${color};box-shadow:0 0 8px ${color};animation-duration:${dur}s;animation-delay:${delay}s"></div>`;
      }

      // Glitch lines
      let lines = '';
      for (let i = 0; i < 12; i++) {
        const top = Math.random() * 100;
        const dur = 2 + Math.random() * 4;
        const delay = Math.random() * 8;
        const w = 20 + Math.random() * 40;
        lines += `<div class="n9-glitch-line" style="top:${top}%;width:${w}vw;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;
      }

      // EQ bars
      let bars = '';
      for (let i = 0; i < 28; i++) {
        const dur = 0.3 + Math.random() * 0.6;
        const delay = Math.random() * 0.5;
        bars += `<div class="n9-eq-bar" style="animation-duration:${dur}s;animation-delay:${delay}s;height:${20 + Math.random() * 40}px"></div>`;
      }

      ov.innerHTML = `
        <div class="n9-bg"></div>
        <div class="n9-smoke"></div>
        ${sparks}
        ${lines}
        <div class="n9-scanlines"></div>
        <div class="n9-vhs"></div>
        <div class="n9-flash" id="n9Flash"></div>
        <div class="n9-nnn">999</div>
        <div class="n9-stamp tl">XENO // ENGINE</div>
        <div class="n9-stamp bl">EST. 999</div>
        <div class="n9-words" id="n9Words">${WORDS[0]}</div>
        <div class="n9-eq">${bars}</div>
        <button class="n9-close" id="n9Close">✕ CLOSE</button>
      `;

      document.body.appendChild(ov);

      document.getElementById('n9Close').addEventListener('click', stopOverlay);
      document.addEventListener('keydown', e => { if (e.key === 'Escape') stopOverlay(); });

      return ov;
    }

    let wordTimer = null, beatTimer = null, audio = null, isPlaying = false;

    function cycleWords(ov) {
      let idx = 0;
      const el = ov.querySelector('#n9Words');
      wordTimer = setInterval(() => {
        idx = (idx + 1) % WORDS.length;
        el.style.animation = 'none';
        el.offsetHeight; // reflow
        el.style.animation = '';
        el.textContent = WORDS[idx];
      }, 4000);
    }

    function startBeats(ov) {
      // Simulate beat flashes at ~120bpm
      beatTimer = setInterval(() => {
        ov.classList.remove('beat');
        ov.offsetHeight;
        ov.classList.add('beat');
      }, 500);
    }

    function stopOverlay() {
      const ov = document.getElementById('__xeno_999__');
      if (!ov) return;
      ov.classList.remove('active');
      clearInterval(wordTimer);
      clearInterval(beatTimer);
      if (audio) { audio.pause(); audio.currentTime = 0; }
      isPlaying = false;
      const btn = document.getElementById('xhDNT');
      if (btn) btn.classList.remove('playing');
      setTimeout(() => { if (ov.parentNode) ov.parentNode.removeChild(ov); }, 500);
    }

    function startOverlay() {
      const ov = buildOverlay();
      // Short delay so DOM paints first
      requestAnimationFrame(() => {
        requestAnimationFrame(() => { ov.classList.add('active'); });
      });
      cycleWords(ov);
      startBeats(ov);

      // Try to load audio from extension content folder
      try {
        const audioUrl = chrome.runtime.getURL('content/Audio.mp3');
        audio = new Audio(audioUrl);
        audio.volume = 0.8;
        audio.play().catch(() => {
          // If no audio file found, just keep visuals going — no error
        });
        audio.addEventListener('ended', stopOverlay);
      } catch(e) {
        // Extension context issue — visuals only
      }
    }

    // Wire up the button (wait for DOM to be ready)
    const wireDNT = () => {
      const btn = document.getElementById('xhDNT');
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (isPlaying) { stopOverlay(); return; }
        isPlaying = true;
        btn.classList.add('playing');
        startOverlay();
      });
    };

    // Try immediately, then retry if main screen not shown yet
    wireDNT();
    setTimeout(wireDNT, 1000);
    setTimeout(wireDNT, 3000);
  })();

  /* expose cfg globally for content.js to read */
  globalThis.__xenoCfg = cfg;
  globalThis.__xenoGetCfg = () => cfg;

})();