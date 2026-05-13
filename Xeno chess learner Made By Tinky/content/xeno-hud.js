(function () {
  'use strict';

  const HUD_ID = '_xeno_hud';

  const ACCOUNTS = [
    ['Atester2324', 'pass123'],
    ['Xeno9999',    'xeno9999'],
    ['Oskar',       'MrktoTheWall'],
    ['ChessGod42',  'god42'],
    ['Alpha2024',   'alpha'],
    ['Xeno1337',    'leet'],
    ['Elite9000',   'elite'],
    ['Stealth42',   'stealth'],
    ['Xeno0001',    'xeno0001'],
  ];

  const SK_AUTH      = '_xeno_auth_v3';
  const SK_POS       = '_xeno_hud_pos';
  const SK_COLLAPSED = '_xeno_hud_collapsed';
  const SK_CASINO    = '_xeno_casino';

  if (document.getElementById(HUD_ID)) return;

  if (!document.getElementById('_xeno_fonts')) {
    const l = document.createElement('link');
    l.id = '_xeno_fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap';
    document.head.appendChild(l);
  }

  const css = document.createElement('style');
  css.id = '_xeno_hud_css';
  css.textContent = `
    #${HUD_ID},#${HUD_ID} *{box-sizing:border-box;margin:0;padding:0}

    /* ── KEYFRAMES ── */
    @keyframes xh-rise{0%{opacity:0;transform:translateY(24px) scale(0.97)}70%{opacity:1;transform:translateY(-3px) scale(1.002)}100%{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes xh-pulse{0%,100%{opacity:1}50%{opacity:0.25}}
    @keyframes xh-drop{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
    @keyframes xh-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
    @keyframes xh-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
    @keyframes xh-win{0%,100%{color:#34d399}50%{color:#10ffaa;text-shadow:0 0 30px #10ffaa}}
    @keyframes xh-lose{0%,100%{color:#f87171}50%{color:#ff3333;text-shadow:0 0 30px #ff3333}}
    @keyframes xh-card-deal{from{opacity:0;transform:scale(0.7) translateY(-12px) rotate(-5deg)}to{opacity:1;transform:scale(1) translateY(0) rotate(0)}}
    @keyframes xh-pop{0%{transform:scale(0.8)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
    @keyframes xh-spin-reel{0%{filter:blur(3px) brightness(1.6)}50%{filter:blur(0) brightness(0.6)}100%{filter:blur(3px) brightness(1.6)}}
    @keyframes xh-land{0%{transform:scaleY(1.25)}60%{transform:scaleY(0.9)}100%{transform:scaleY(1)}}
    @keyframes ck-hop{0%{transform:translateY(0)}35%{transform:translateY(-12px) scale(1.1)}100%{transform:translateY(0)}}
    @keyframes xh-scanmove{0%{top:-10%}100%{top:110%}}
    @keyframes xh-glow-pulse{0%,100%{box-shadow:0 0 0 0 rgba(139,92,246,0.4)}50%{box-shadow:0 0 0 8px rgba(139,92,246,0)}}
    @keyframes xh-orb-rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes xh-shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
    @keyframes xh-border-flow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
    @keyframes xh-fadeup{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    @keyframes xh-input-focus{from{transform:scaleX(0)}to{transform:scaleX(1)}}
    @keyframes xh-typing{0%,100%{opacity:1}50%{opacity:0}}
    @keyframes xh-horse-run{0%{transform:translateX(0) scaleX(1)}25%{transform:translateX(2px) scaleX(1.02)}50%{transform:translateX(0) scaleX(1)}75%{transform:translateX(-1px) scaleX(0.99)}100%{transform:translateX(0) scaleX(1)}}
    @keyframes xh-race-progress{from{width:0%}to{width:var(--target-w)}}
    @keyframes xh-fish-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
    @keyframes xh-cast{0%{transform:rotate(0deg)}50%{transform:rotate(-30deg)}100%{transform:rotate(0deg)}}
    @keyframes xh-water-ripple{0%{transform:scale(0);opacity:1}100%{transform:scale(3);opacity:0}}
    @keyframes xh-storm-flash{0%,100%{opacity:0}50%{opacity:0.7}}
    @keyframes xh-door-shake{0%,100%{transform:translateX(0) rotate(0)}20%{transform:translateX(-4px) rotate(-1deg)}40%{transform:translateX(4px) rotate(1deg)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}
    @keyframes xh-floor-rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    @keyframes xh-tower-glow{0%,100%{box-shadow:0 0 10px rgba(139,92,246,0.3)}50%{box-shadow:0 0 30px rgba(139,92,246,0.8),0 0 60px rgba(139,92,246,0.3)}}

    /* ── ROOT ── */
    #${HUD_ID}{
      position:fixed;top:50px;right:22px;
      width:420px;min-width:340px;min-height:360px;
      resize:both;overflow:auto;
      z-index:2147483647;user-select:none;
      font-family:'Space Grotesk',sans-serif;
      animation:xh-rise 0.55s cubic-bezier(0.16,1,0.3,1) both;
      will-change:transform;contain:layout style;
    }

    /* ── SHELL ── */
    .xh-shell{
      width:100%;height:100%;
      background:linear-gradient(145deg,#0f0f17 0%,#0c0c14 50%,#0e0d18 100%);
      border:1px solid rgba(139,92,246,0.25);
      border-radius:16px;overflow:hidden;
      box-shadow:0 0 0 1px rgba(139,92,246,0.08),0 32px 80px rgba(0,0,0,0.9),0 0 60px rgba(139,92,246,0.04);
    }
    .xh-scanlines{
      position:absolute;inset:0;pointer-events:none;z-index:0;
      background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(139,92,246,0.008) 3px,rgba(139,92,246,0.008) 6px);
    }

    /* ── HEADER ── */
    .xh-hdr{
      display:flex;align-items:center;justify-content:space-between;
      padding:14px 18px;
      background:linear-gradient(90deg,rgba(139,92,246,0.06) 0%,rgba(168,85,247,0.04) 50%,rgba(139,92,246,0.06) 100%);
      border-bottom:1px solid rgba(139,92,246,0.15);
      cursor:grab;position:relative;z-index:1;
    }
    .xh-hdr:active{cursor:grabbing}
    .xh-hdr::after{
      content:'';position:absolute;bottom:0;left:10%;right:10%;height:1px;
      background:linear-gradient(90deg,transparent,rgba(139,92,246,0.6),transparent);
    }
    .xh-brand{display:flex;align-items:center;gap:12px}
    .xh-logo{
      width:38px;height:38px;
      background:linear-gradient(135deg,rgba(139,92,246,0.2),rgba(168,85,247,0.08));
      border:1px solid rgba(139,92,246,0.4);
      border-radius:10px;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
      box-shadow:0 0 20px rgba(139,92,246,0.15),inset 0 1px 0 rgba(255,255,255,0.06);
    }
    .xh-logo svg{width:18px;height:18px;fill:#a78bfa;filter:drop-shadow(0 0 6px rgba(167,139,250,0.8))}
    .xh-title-wrap{display:flex;flex-direction:column;gap:2px}
    .xh-title{
      font-size:20px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;
      color:#fff;line-height:1;
      text-shadow:0 0 20px rgba(167,139,250,0.6);
    }
    .xh-subtitle{
      font-family:'JetBrains Mono',monospace;font-size:9px;
      color:rgba(167,139,250,0.4);letter-spacing:0.1em;line-height:1;
    }
    .xh-hdr-right{display:flex;align-items:center;gap:8px}
    .xh-clock{
      font-family:'JetBrains Mono',monospace;font-size:11px;
      color:rgba(167,139,250,0.7);letter-spacing:0.08em;
      border:1px solid rgba(139,92,246,0.2);border-radius:6px;
      padding:3px 9px;background:rgba(139,92,246,0.06);
    }
    .xh-ico-btn{
      background:none;border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      width:28px;height:28px;display:flex;align-items:center;justify-content:center;
      cursor:pointer;color:rgba(167,139,250,0.45);font-size:12px;
      transition:all 0.15s;
    }
    .xh-ico-btn:hover{border-color:rgba(167,139,250,0.7);color:#a78bfa;background:rgba(139,92,246,0.1)}

    /* ── TOGGLE ── */
    .xh-tgl{position:relative;width:44px;height:23px;flex-shrink:0;cursor:pointer}
    .xh-tgl input{opacity:0;width:0;height:0}
    .xh-tgl-track{
      position:absolute;inset:0;border-radius:12px;
      background:rgba(15,15,25,0.8);
      border:1px solid rgba(139,92,246,0.2);
      transition:all 0.2s;
    }
    .xh-tgl-track::before{
      content:'';position:absolute;width:16px;height:16px;
      left:3px;top:3px;border-radius:50%;
      background:#2a2540;
      transition:all 0.2s;box-shadow:0 1px 3px rgba(0,0,0,0.4);
    }
    .xh-tgl input:checked+.xh-tgl-track{
      background:rgba(139,92,246,0.15);
      border-color:rgba(167,139,250,0.7);
      box-shadow:0 0 12px rgba(139,92,246,0.3);
    }
    .xh-tgl input:checked+.xh-tgl-track::before{
      transform:translateX(21px);
      background:linear-gradient(135deg,#a78bfa,#8b5cf6);
      box-shadow:0 0 12px rgba(167,139,250,0.9);
    }
    .xh-body{position:relative;z-index:1;width:100%;height:100%;}
    .xh-body.xh-collapsed{display:none}

    /* ═══════════════════════════════
       LOGIN — complete redesign
    ═══════════════════════════════ */
    .xh-login{
      display:flex;flex-direction:column;align-items:stretch;
      background:linear-gradient(160deg,#0d0c18 0%,#0a0914 100%);
      position:relative;overflow:hidden;
    }
    /* animated background orb */
    .xh-login::before{
      content:'';position:absolute;
      width:300px;height:300px;border-radius:50%;
      background:radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 70%);
      top:-80px;left:50%;transform:translateX(-50%);
      animation:xh-float 6s ease-in-out infinite;
      pointer-events:none;
    }
    .xh-login-hero{
      padding:40px 30px 32px;
      display:flex;flex-direction:column;align-items:center;
      position:relative;z-index:1;
    }
    /* glowing ring around orb */
    .xh-login-orb-wrap{
      position:relative;margin-bottom:24px;
      width:96px;height:96px;
      display:flex;align-items:center;justify-content:center;
    }
    .xh-login-orb-wrap::before{
      content:'';position:absolute;inset:-4px;border-radius:50%;
      background:conic-gradient(from 0deg,rgba(139,92,246,0),rgba(167,139,250,0.8),rgba(139,92,246,0),rgba(168,85,247,0.5),rgba(139,92,246,0));
      animation:xh-orb-rotate 3s linear infinite;
      border-radius:50%;
    }
    .xh-login-orb-wrap::after{
      content:'';position:absolute;inset:-2px;border-radius:50%;
      background:#0d0c18;
    }
    .xh-login-orb{
      width:88px;height:88px;border-radius:50%;
      position:relative;z-index:1;
      background:radial-gradient(circle at 35% 35%,rgba(167,139,250,0.2),rgba(139,92,246,0.05));
      border:1px solid rgba(139,92,246,0.35);
      box-shadow:0 0 40px rgba(139,92,246,0.12),inset 0 0 30px rgba(139,92,246,0.06);
      animation:xh-float 4s ease-in-out infinite;
      display:flex;align-items:center;justify-content:center;
    }
    .xh-login-orb svg{
      width:36px;height:36px;stroke:#a78bfa;stroke-width:1.5;fill:none;
      filter:drop-shadow(0 0 10px rgba(167,139,250,0.7));
    }
    .xh-login-h{
      font-size:26px;font-weight:700;color:#f0eeff;
      letter-spacing:0.02em;text-align:center;margin-bottom:6px;
      text-shadow:0 0 30px rgba(167,139,250,0.3);
    }
    .xh-login-tag{
      font-family:'JetBrains Mono',monospace;font-size:10px;
      color:rgba(167,139,250,0.4);letter-spacing:0.14em;text-align:center;
    }
    /* typing cursor animation on tag */
    .xh-login-tag::after{
      content:'_';
      animation:xh-typing 1.1s step-end infinite;
      color:rgba(167,139,250,0.7);
    }

    .xh-login-form{
      padding:0 28px 32px;
      display:flex;flex-direction:column;gap:12px;
      position:relative;z-index:1;
    }
    .xh-inp-wrap{width:100%;position:relative;}
    .xh-inp-ico{
      position:absolute;left:14px;top:50%;transform:translateY(-50%);
      font-size:13px;opacity:0.4;pointer-events:none;z-index:1;
    }
    .xh-inp{
      width:100%;padding:14px 44px 14px 42px;
      background:rgba(139,92,246,0.05);
      border:1px solid rgba(139,92,246,0.2);border-radius:10px;
      color:#e8e0ff;
      font-family:'JetBrains Mono',monospace;font-size:12.5px;
      outline:none;letter-spacing:0.05em;
      transition:border-color 0.2s,background 0.2s,box-shadow 0.2s;
    }
    .xh-inp::placeholder{color:rgba(167,139,250,0.2);font-size:12px}
    .xh-inp:focus{
      border-color:rgba(167,139,250,0.6);
      background:rgba(139,92,246,0.08);
      box-shadow:0 0 0 3px rgba(139,92,246,0.1),0 0 20px rgba(139,92,246,0.08);
    }
    /* focus underline bar */
    .xh-inp-wrap::after{
      content:'';position:absolute;bottom:0;left:20%;right:20%;height:2px;
      background:linear-gradient(90deg,transparent,#a78bfa,transparent);
      transform:scaleX(0);transform-origin:center;
      transition:transform 0.25s;border-radius:2px;
    }
    .xh-inp-wrap:focus-within::after{transform:scaleX(1);}
    .xh-inp.err{
      border-color:rgba(239,68,68,0.6);
      background:rgba(239,68,68,0.04);
      animation:xh-shake 0.35s ease;
    }
    .xh-eye{
      position:absolute;right:13px;top:50%;transform:translateY(-50%);
      background:none;border:none;cursor:pointer;padding:4px;
      color:rgba(167,139,250,0.3);font-size:14px;transition:color 0.15s;z-index:1;
    }
    .xh-eye:hover{color:#a78bfa}
    .xh-err-txt{
      font-size:11px;color:rgba(248,113,113,0.9);
      min-height:16px;text-align:center;letter-spacing:0.03em;
      font-family:'JetBrains Mono',monospace;
    }
    .xh-auth-btn{
      width:100%;padding:15px;margin-top:4px;
      background:linear-gradient(135deg,rgba(139,92,246,0.2),rgba(168,85,247,0.12));
      border:1px solid rgba(139,92,246,0.5);
      border-radius:10px;
      color:#c4b5fd;
      font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;
      letter-spacing:0.18em;text-transform:uppercase;
      cursor:pointer;
      box-shadow:0 0 24px rgba(139,92,246,0.08),inset 0 1px 0 rgba(255,255,255,0.05);
      transition:all 0.2s;
      position:relative;overflow:hidden;
    }
    /* shimmer sweep on hover */
    .xh-auth-btn::before{
      content:'';position:absolute;top:0;left:0;width:40%;height:100%;
      background:linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent);
      transform:translateX(-100%);transition:transform 0s;
    }
    .xh-auth-btn:hover{
      background:linear-gradient(135deg,rgba(139,92,246,0.3),rgba(168,85,247,0.18));
      border-color:rgba(167,139,250,0.8);
      color:#ddd6fe;
      box-shadow:0 0 40px rgba(139,92,246,0.25),inset 0 1px 0 rgba(255,255,255,0.08);
      transform:translateY(-1px);
    }
    .xh-auth-btn:hover::before{transform:translateX(300%);transition:transform 0.55s;}
    .xh-auth-btn:active{transform:translateY(0);}

    .xh-hint-box{
      padding:12px 16px;
      background:rgba(139,92,246,0.04);
      border:1px solid rgba(139,92,246,0.1);
      border-radius:9px;
    }
    .xh-hint-line{
      font-family:'JetBrains Mono',monospace;font-size:10px;
      color:rgba(167,139,250,0.3);letter-spacing:0.05em;line-height:2;
    }
    .xh-hint-line .hl{color:rgba(167,139,250,0.65)}

    /* ── USER BAR ── */
    .xh-user-bar{
      display:flex;align-items:center;justify-content:space-between;
      padding:12px 18px;
      background:rgba(139,92,246,0.04);
      border-bottom:1px solid rgba(139,92,246,0.1);
    }
    .xh-user-left{display:flex;align-items:center;gap:12px}
    .xh-avatar{
      width:38px;height:38px;border-radius:50%;
      background:linear-gradient(135deg,rgba(139,92,246,0.25),rgba(168,85,247,0.1));
      border:1.5px solid rgba(139,92,246,0.4);
      display:flex;align-items:center;justify-content:center;
      font-size:13px;font-weight:700;color:#a78bfa;flex-shrink:0;
      box-shadow:0 0 16px rgba(139,92,246,0.15);
    }
    .xh-uinfo{display:flex;flex-direction:column;gap:2px}
    .xh-greeting{font-size:9px;color:rgba(167,139,250,0.35);letter-spacing:0.1em;text-transform:uppercase}
    .xh-uname{font-family:'JetBrains Mono',monospace;font-size:12px;color:#e8e0ff;letter-spacing:0.03em}
    .xh-badge{
      font-size:9px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
      padding:2px 8px;border-radius:5px;
      color:#a78bfa;border:1px solid rgba(139,92,246,0.4);
      background:rgba(139,92,246,0.1);
      text-shadow:0 0 10px rgba(167,139,250,0.7);
    }
    .xh-logout{
      background:none;border:1px solid rgba(239,68,68,0.2);border-radius:6px;
      color:rgba(248,113,113,0.5);
      font-family:'Space Grotesk',sans-serif;font-size:10px;font-weight:700;
      letter-spacing:0.1em;text-transform:uppercase;padding:5px 12px;
      cursor:pointer;transition:all 0.15s;
    }
    .xh-logout:hover{border-color:rgba(239,68,68,0.6);color:#f87171;box-shadow:0 0 12px rgba(239,68,68,0.12)}

    /* ── TABS ── */
    .xh-tabs{
      display:flex;
      border-bottom:1px solid rgba(139,92,246,0.1);
      background:rgba(10,9,20,0.4);
    }
    .xh-tab{
      flex:1;padding:11px 0;text-align:center;
      font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;
      color:rgba(167,139,250,0.3);cursor:pointer;border:none;background:none;
      transition:all 0.15s;border-bottom:2px solid transparent;
    }
    .xh-tab:hover{color:rgba(167,139,250,0.6);background:rgba(139,92,246,0.03)}
    .xh-tab.active{
      color:#c4b5fd;border-bottom-color:#8b5cf6;
      background:rgba(139,92,246,0.05);
      text-shadow:0 0 12px rgba(167,139,250,0.5);
    }
    .xh-tab-content{display:none}
    .xh-tab-content.active{display:block}

    /* ── SETTINGS ── */
    .xh-settings{padding:4px 0}
    .xh-sec{padding:14px 18px;border-bottom:1px solid rgba(139,92,246,0.06)}
    .xh-sec:last-child{border-bottom:none}
    .xh-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .xh-row-v{flex-direction:column;align-items:stretch;gap:8px}
    .xh-lbl-wrap{display:flex;flex-direction:column;gap:2px}
    .xh-lbl{font-size:12.5px;font-weight:600;color:#c4b5fd;letter-spacing:0.06em;text-transform:uppercase}
    .xh-desc{font-size:10px;color:rgba(139,92,246,0.45);letter-spacing:0.02em;font-weight:400;text-transform:none}
    .xh-range-row{display:flex;align-items:center;gap:10px}
    .xh-range{
      flex:1;height:4px;-webkit-appearance:none;appearance:none;
      background:rgba(139,92,246,0.12);border-radius:2px;outline:none;cursor:pointer;
    }
    .xh-range::-webkit-slider-thumb{
      -webkit-appearance:none;width:16px;height:16px;
      background:#0f0e1b;border:2px solid #8b5cf6;border-radius:50%;
      cursor:pointer;box-shadow:0 0 10px rgba(139,92,246,0.9);transition:transform 0.12s;
    }
    .xh-range::-webkit-slider-thumb:hover{transform:scale(1.35)}
    .xh-rval{
      min-width:60px;text-align:right;
      font-family:'JetBrains Mono',monospace;font-size:11px;
      color:#a78bfa;text-shadow:0 0 8px rgba(167,139,250,0.5);letter-spacing:0.03em;
    }
    .xh-sub{
      background:rgba(0,0,0,0.3);border-radius:9px;
      border:1px solid rgba(139,92,246,0.1);
      padding:12px 14px;margin-top:10px;
      display:flex;flex-direction:column;gap:10px;
      animation:xh-drop 0.18s ease-out;
    }
    .xh-sub.xh-hidden{display:none}
    .xh-sub .xh-lbl{font-size:11px}

    /* ── STATUS BAR ── */
    .xh-status{
      padding:9px 18px;
      background:rgba(8,7,18,0.7);
      border-top:1px solid rgba(139,92,246,0.08);
      display:flex;align-items:center;gap:9px;
    }
    .xh-dot{width:7px;height:7px;border-radius:50%;background:#1a1830;flex-shrink:0;transition:all 0.25s}
    .xh-dot.ok{background:#8b5cf6;box-shadow:0 0 10px rgba(139,92,246,0.9);animation:xh-pulse 2.2s ease-in-out infinite}
    .xh-dot.busy{background:#f59e0b;box-shadow:0 0 8px rgba(245,158,11,0.7)}
    .xh-dot.err{background:#ef4444;box-shadow:0 0 8px rgba(239,68,68,0.7)}
    .xh-st-txt{font-size:10.5px;font-weight:500;color:rgba(139,92,246,0.5);letter-spacing:0.08em;text-transform:uppercase}
    .xh-drag-tip{margin-left:auto;font-size:9px;color:rgba(139,92,246,0.2);letter-spacing:0.04em}

    /* ── CASINO TOP ── */
    .xh-casino-top{
      padding:16px 18px 14px;
      background:linear-gradient(135deg,rgba(139,92,246,0.05) 0%,rgba(168,85,247,0.03) 50%,rgba(245,158,11,0.03) 100%);
      border-bottom:1px solid rgba(139,92,246,0.08);
    }
    .xh-bal-row{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:12px;}
    .xh-bal-label{font-size:9px;color:rgba(167,139,250,0.4);letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px;}
    .xh-bal-amount{
      font-family:'JetBrains Mono',monospace;font-size:34px;font-weight:700;
      color:#a78bfa;letter-spacing:0.03em;line-height:1;
      text-shadow:0 0 24px rgba(139,92,246,0.5);
    }
    .xh-bal-amount.win-flash{animation:xh-win 0.65s ease}
    .xh-bal-amount.lose-flash{animation:xh-lose 0.65s ease}
    .xh-income-pill{
      display:flex;align-items:center;gap:6px;
      background:rgba(16,255,170,0.05);
      border:1px solid rgba(16,255,170,0.2);
      border-radius:20px;padding:5px 12px;
    }
    .xh-income-txt2{color:rgba(52,211,153,0.6);font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:0.06em;}
    .xh-income-timer{font-family:'JetBrains Mono',monospace;font-size:13px;color:#34d399;font-weight:700;min-width:28px;text-align:right;}
    .xh-stats-row{display:flex;gap:7px;}
    .xh-stat-box{
      flex:1;background:rgba(0,0,0,0.25);
      border:1px solid rgba(255,255,255,0.04);border-radius:8px;
      padding:8px 10px;text-align:center;
    }
    .xh-stat-lbl{font-size:9px;color:rgba(255,255,255,0.2);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:3px;}
    .xh-stat-val{font-family:'JetBrains Mono',monospace;font-size:13px;letter-spacing:0.04em;font-weight:700;}
    .xh-stat-val.green{color:#34d399;text-shadow:0 0 8px rgba(52,211,153,0.4)}
    .xh-stat-val.red{color:#f87171;text-shadow:0 0 8px rgba(248,113,113,0.4)}

    /* ── BET AREA ── */
    .xh-bet-area{padding:12px 18px;border-bottom:1px solid rgba(139,92,246,0.06);}
    .xh-bet-label{font-size:9px;color:rgba(167,139,250,0.35);letter-spacing:0.18em;text-transform:uppercase;margin-bottom:8px;}
    .xh-bet-row{display:flex;gap:8px;align-items:center;margin-bottom:9px;}
    .xh-bet-inp{
      flex:1;background:rgba(0,0,0,0.3);
      border:1px solid rgba(139,92,246,0.2);border-radius:8px;
      color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:16px;font-weight:700;
      padding:11px 14px;outline:none;letter-spacing:0.06em;text-align:center;
    }
    .xh-bet-inp:focus{border-color:rgba(139,92,246,0.5);box-shadow:0 0 14px rgba(139,92,246,0.1)}
    .xh-bet-presets{display:flex;gap:5px;flex-wrap:wrap;}
    .xh-preset{
      font-size:11px;font-weight:700;letter-spacing:0.05em;padding:7px 10px;
      border:1px solid rgba(139,92,246,0.18);border-radius:7px;
      cursor:pointer;background:rgba(139,92,246,0.04);color:rgba(167,139,250,0.5);
      transition:all 0.13s;flex:1;min-width:44px;text-align:center;
    }
    .xh-preset:hover{border-color:#8b5cf6;color:#c4b5fd;background:rgba(139,92,246,0.1);box-shadow:0 0 10px rgba(139,92,246,0.15)}
    .xh-preset[data-bet="all"]{border-color:rgba(245,158,11,0.28);color:rgba(245,158,11,0.65);background:rgba(245,158,11,0.04);}
    .xh-preset[data-bet="all"]:hover{border-color:#f59e0b;color:#fbbf24;background:rgba(245,158,11,0.1);box-shadow:0 0 10px rgba(245,158,11,0.18)}

    /* ── GAME SELECTOR (scrollable badge row) ── */
    .xh-game-sel{
      display:flex;gap:6px;padding:10px 18px;
      border-bottom:1px solid rgba(139,92,246,0.06);
      overflow-x:auto;flex-wrap:nowrap;
      scrollbar-width:none;-ms-overflow-style:none;
    }
    .xh-game-sel::-webkit-scrollbar{display:none;}
    .xh-gsel-btn{
      flex-shrink:0;padding:6px 11px;
      font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.03em;
      border:1px solid rgba(139,92,246,0.18);border-radius:20px;
      background:rgba(139,92,246,0.04);color:rgba(167,139,250,0.5);
      cursor:pointer;transition:all 0.14s;white-space:nowrap;
    }
    .xh-gsel-btn:hover{border-color:rgba(139,92,246,0.5);color:rgba(167,139,250,0.8);background:rgba(139,92,246,0.08)}
    .xh-gsel-btn.active{border-color:#8b5cf6;color:#c4b5fd;background:rgba(139,92,246,0.14);box-shadow:0 0 10px rgba(139,92,246,0.18);}

    /* ── RESULT BANNER ── */
    .xh-result-banner{
      margin:10px 18px 0;text-align:center;padding:11px;border-radius:9px;
      font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;
      animation:xh-drop 0.22s ease;
    }
    .xh-result-banner.win{background:rgba(52,211,153,0.08);border:1px solid rgba(52,211,153,0.28);color:#34d399;text-shadow:0 0 12px #34d399}
    .xh-result-banner.lose{background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.22);color:#f87171}
    .xh-result-banner.push{background:rgba(245,158,11,0.07);border:1px solid rgba(245,158,11,0.22);color:#fbbf24}
    .xh-result-banner.hidden{display:none}

    /* ── GAME AREA ── */
    .xh-games-wrap{padding:12px 18px 16px;}
    .xh-game-area{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:12px;margin-bottom:10px;}
    .xh-area-label{font-size:9px;color:rgba(167,139,250,0.35);letter-spacing:0.16em;text-transform:uppercase;margin-bottom:8px;}
    .xh-cards{display:flex;flex-wrap:wrap;gap:6px;min-height:54px;align-items:center}
    .xh-card{
      width:40px;height:56px;
      background:linear-gradient(145deg,#f4f0ff,#e8e0f8);
      border-radius:7px;border:1px solid rgba(255,255,255,0.15);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      font-size:12px;font-weight:700;line-height:1.15;
      box-shadow:0 3px 12px rgba(0,0,0,0.6);
      animation:xh-card-deal 0.25s cubic-bezier(0.34,1.56,0.64,1);
    }
    .xh-card.red{color:#dc2626}
    .xh-card.black{color:#1a1a2e}
    .xh-card.hidden{
      background:repeating-linear-gradient(135deg,#12103a 0px,#12103a 5px,#1a1650 5px,#1a1650 10px);
      border-color:rgba(139,92,246,0.2);
    }
    .xh-card-rank{font-size:15px}
    .xh-card-suit{font-size:12px}
    .xh-score{margin-top:6px;font-family:'JetBrains Mono',monospace;font-size:11px;color:rgba(167,139,250,0.45);letter-spacing:0.07em;}
    .xh-score span{color:#a78bfa;font-weight:700}
    .xh-btn-row{display:flex;gap:7px;}
    .xh-btn{
      flex:1;padding:12px 6px;border-radius:8px;
      font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:700;
      letter-spacing:0.1em;text-transform:uppercase;
      cursor:pointer;border:1px solid;transition:all 0.15s;
    }
    .xh-btn:disabled{opacity:0.2;cursor:not-allowed}
    .xh-btn-deal{border-color:rgba(139,92,246,0.55);color:#a78bfa;background:rgba(139,92,246,0.07)}
    .xh-btn-deal:not(:disabled):hover{background:rgba(139,92,246,0.15);box-shadow:0 0 18px rgba(139,92,246,0.22)}
    .xh-btn-hit{border-color:rgba(52,211,153,0.55);color:#34d399;background:rgba(52,211,153,0.06)}
    .xh-btn-hit:not(:disabled):hover{background:rgba(52,211,153,0.13);box-shadow:0 0 18px rgba(52,211,153,0.22)}
    .xh-btn-stand{border-color:rgba(245,158,11,0.55);color:#fbbf24;background:rgba(245,158,11,0.06)}
    .xh-btn-stand:not(:disabled):hover{background:rgba(245,158,11,0.13)}
    .xh-btn-double{border-color:rgba(167,139,250,0.45);color:#c4b5fd;background:rgba(167,139,250,0.05)}
    .xh-btn-double:not(:disabled):hover{background:rgba(167,139,250,0.12)}

    /* ── CRASH ── */
    .xh-crash-display{
      background:radial-gradient(ellipse at center bottom,rgba(52,211,153,0.06) 0%,transparent 65%),rgba(0,0,0,0.35);
      border:1px solid rgba(139,92,246,0.1);border-radius:12px;
      padding:22px 16px;margin-bottom:10px;text-align:center;
      min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
    }
    .xh-crash-label{font-size:11px;color:rgba(167,139,250,0.5);letter-spacing:0.12em;text-transform:uppercase;}
    .xh-crash-mult{font-family:'JetBrains Mono',monospace;font-size:50px;font-weight:700;color:#34d399;text-shadow:0 0 28px rgba(52,211,153,0.8);letter-spacing:0.03em;}
    .xh-crash-mult.danger{color:#fbbf24;text-shadow:0 0 28px rgba(251,191,36,0.8)}
    .xh-crash-mult.crashed{color:#f87171;text-shadow:0 0 28px rgba(248,113,113,0.8);font-size:22px;}
    .xh-crash-bar{display:none!important;}
    .xh-crash-fill{display:none!important;}
    .xh-crash-last{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(167,139,250,0.45);letter-spacing:0.06em;margin-top:4px;}
    .xh-crash-last .cl-val{font-weight:700;margin-left:4px;}
    .xh-crash-last .cl-val.cl-low{color:#f87171;}
    .xh-crash-last .cl-val.cl-mid{color:#fbbf24;}
    .xh-crash-last .cl-val.cl-high{color:#34d399;}

    /* ── CASE BATTLES ── */
    .xh-cb-arena{background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.12);border-radius:10px;padding:12px;margin-bottom:10px;}
    .xh-cb-vs{display:flex;align-items:stretch;gap:10px;margin-bottom:10px;}
    .xh-cb-player{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;}
    .xh-cb-player-name{font-size:10px;font-weight:700;letter-spacing:0.1em;color:rgba(167,139,250,0.5);text-transform:uppercase;}
    .xh-cb-box-row{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;min-height:54px;align-items:center;}
    .xh-cb-box{
      width:50px;height:50px;border-radius:8px;
      border:1px solid rgba(139,92,246,0.25);background:rgba(0,0,10,0.7);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      font-size:20px;cursor:pointer;transition:all 0.15s;position:relative;
      box-shadow:inset 0 0 8px rgba(0,0,0,0.4);
    }
    .xh-cb-box:hover{border-color:#8b5cf6;transform:translateY(-2px);box-shadow:0 4px 12px rgba(139,92,246,0.25);}
    .xh-cb-box.opened{cursor:default;animation:xh-pop 0.25s ease;}
    .xh-cb-box.opened.cb-won{border-color:#34d399;background:rgba(52,211,153,0.1);}
    .xh-cb-box.opened.cb-lost{border-color:rgba(139,92,246,0.3);background:rgba(139,92,246,0.05);}
    .xh-cb-box .cb-cost{font-size:8px;color:rgba(167,139,250,0.4);font-family:'JetBrains Mono',monospace;line-height:1;margin-top:1px;}
    .xh-cb-divider{width:1px;background:rgba(139,92,246,0.12);border-radius:1px;align-self:stretch;margin:4px 0;}
    .xh-cb-vstext{font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;color:rgba(139,92,246,0.5);letter-spacing:0.1em;display:flex;align-items:center;}
    .xh-cb-totals{display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace;font-size:11px;margin-bottom:8px;}
    .xh-cb-total{font-weight:700;}
    .xh-cb-total.winning{color:#34d399;text-shadow:0 0 8px rgba(52,211,153,0.5);}
    .xh-cb-total.losing{color:#f87171;}
    .xh-cb-total.tied{color:rgba(167,139,250,0.7);}
    .xh-cb-select{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;}
    .xh-cb-case-opt{
      flex:1;min-width:70px;padding:8px 6px;
      border:1px solid rgba(139,92,246,0.2);border-radius:8px;
      background:rgba(0,0,0,0.3);cursor:pointer;text-align:center;transition:all 0.13s;
    }
    .xh-cb-case-opt:hover{border-color:#8b5cf6;background:rgba(139,92,246,0.08);}
    .xh-cb-case-opt.selected{border-color:#a78bfa;background:rgba(139,92,246,0.12);box-shadow:0 0 10px rgba(139,92,246,0.2);}
    .xh-cb-case-icon{font-size:22px;display:block;margin-bottom:3px;}
    .xh-cb-case-name{font-size:9px;color:rgba(167,139,250,0.6);letter-spacing:0.06em;font-weight:700;}
    .xh-cb-case-price{font-size:10px;color:#fbbf24;font-family:'JetBrains Mono',monospace;font-weight:700;}

    /* ── CHICKEN CROSS ── */
    .xh-ck-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-family:'JetBrains Mono',monospace;font-size:11px;}
    .xh-ck-arena{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.1);border-radius:10px;padding:10px;margin-bottom:10px;overflow:hidden;position:relative;}
    .xh-ck-road{display:flex;align-items:center;position:relative;min-height:64px;}
    .xh-ck-chicken{font-size:24px;flex-shrink:0;width:38px;text-align:center;transition:transform 0.3s cubic-bezier(0.34,1.56,0.64,1);position:relative;z-index:2;}
    .xh-ck-chicken.hop{animation:ck-hop 0.32s ease;}
    .xh-ck-lanes{display:flex;gap:5px;flex:1;}
    .xh-ck-lane{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;transition:all 0.12s;}
    .xh-ck-lane:hover:not(.ck-done) .xh-ck-coin{transform:scale(1.1);border-color:rgba(139,92,246,0.7);box-shadow:0 0 14px rgba(139,92,246,0.3);}
    .xh-ck-lane.ck-done{cursor:default;}
    .xh-ck-coin{
      width:50px;height:50px;border-radius:50%;
      border:2px solid rgba(139,92,246,0.22);
      background:rgba(0,0,10,0.8);
      display:flex;align-items:center;justify-content:center;
      font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(167,139,250,0.55);
      letter-spacing:0.02em;transition:all 0.15s;box-shadow:inset 0 0 8px rgba(0,0,0,0.5);
    }
    .xh-ck-coin.active-coin{border-color:rgba(139,92,246,0.6);color:#a78bfa;background:rgba(139,92,246,0.08);}
    .xh-ck-coin.coin-safe{border-color:#34d399;background:rgba(52,211,153,0.12);color:#34d399;animation:xh-pop 0.22s ease;}
    .xh-ck-coin.coin-bomb{border-color:#f87171;background:rgba(248,113,113,0.12);color:#f87171;animation:xh-pop 0.22s ease;}
    .xh-ck-coin.coin-passed{border-color:rgba(52,211,153,0.35);background:rgba(52,211,153,0.05);color:rgba(52,211,153,0.55);}
    .xh-ck-divider{width:2px;height:50px;background:rgba(139,92,246,0.07);flex-shrink:0;border-radius:1px;}

    /* ── MINES ── */
    .xh-cross-road{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:9px;margin-bottom:10px;display:flex;flex-direction:column;gap:4px;}
    .xh-cross-row{display:grid;gap:4px;position:relative;}
    .xh-cross-tile{border-radius:7px;border:1px solid rgba(139,92,246,0.14);background:rgba(8,7,20,0.8);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:15px;height:36px;transition:all 0.12s;user-select:none;position:relative;}
    .xh-cross-tile:hover:not(.xh-cross-tile-done){border-color:rgba(139,92,246,0.5);background:rgba(139,92,246,0.06);transform:scale(1.05);}
    .xh-cross-tile.safe{background:rgba(52,211,153,0.1);border-color:#34d399;animation:xh-pop 0.2s ease;}
    .xh-cross-tile.hit{background:rgba(239,68,68,0.12);border-color:#ef4444;animation:xh-pop 0.2s ease;}
    .xh-cross-tile.xh-cross-tile-done{cursor:default;}
    .xh-cross-row-mult{position:absolute;right:-38px;top:50%;transform:translateY(-50%);font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(167,139,250,0.3);white-space:nowrap;}
    .xh-cross-row.active-row .xh-cross-tile{border-color:rgba(139,92,246,0.3);background:rgba(139,92,246,0.04);}
    .xh-cross-row.active-row .xh-cross-tile:hover{border-color:#8b5cf6;box-shadow:0 0 10px rgba(139,92,246,0.2);}
    .xh-cross-row.passed-row{opacity:0.45;}
    .xh-cross-info{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-family:'JetBrains Mono',monospace;font-size:11px;}
    .xh-cross-mult{color:#34d399;text-shadow:0 0 9px rgba(52,211,153,0.5);}
    .xh-cross-risk{color:rgba(167,139,250,0.45);}

    /* ── HI/LO ── */
    .xh-hl-display{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:14px;margin-bottom:10px;text-align:center;}
    .xh-hl-card{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:60px;height:80px;background:linear-gradient(145deg,#f4f0ff,#ddd6fe);border-radius:9px;border:2px solid rgba(255,255,255,0.15);box-shadow:0 4px 16px rgba(0,0,0,0.6);font-weight:700;margin:4px auto;}
    .xh-hl-card.red{color:#dc2626}
    .xh-hl-card.black{color:#1a1a2e}
    .xh-hl-card .xh-card-rank{font-size:22px}
    .xh-hl-card .xh-card-suit{font-size:15px}
    .xh-hl-streak{font-family:'JetBrains Mono',monospace;font-size:11px;color:rgba(167,139,250,0.45);margin-top:5px;letter-spacing:0.07em;}
    .xh-hl-mult{color:#fbbf24;font-weight:700;}
    .xh-hl-btns{display:flex;gap:7px;margin-bottom:8px;}
    .xh-suit-btn{padding:10px 6px;font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;border:1px solid;border-radius:7px;background:transparent;cursor:pointer;transition:all 0.13s;text-align:center;white-space:nowrap;}
    .xh-suit-btn:disabled{opacity:0.2;cursor:not-allowed}
    .xh-suit-btn.higher{border-color:rgba(52,211,153,0.5);color:rgba(52,211,153,0.8);background:rgba(52,211,153,0.05)}
    .xh-suit-btn.higher:not(:disabled):hover{border-color:#34d399;color:#34d399;background:rgba(52,211,153,0.12)}
    .xh-suit-btn.lower{border-color:rgba(248,113,113,0.5);color:rgba(248,113,113,0.8);background:rgba(248,113,113,0.05)}
    .xh-suit-btn.lower:not(:disabled):hover{border-color:#f87171;color:#f87171;background:rgba(248,113,113,0.12)}
    .xh-suit-btn.inside{border-color:rgba(139,92,246,0.5);color:rgba(167,139,250,0.8);}
    .xh-suit-btn.inside:hover{background:rgba(139,92,246,0.09)}
    .xh-suit-btn.outside{border-color:rgba(196,181,253,0.4);color:rgba(196,181,253,0.8);}
    .xh-suit-btn.outside:hover{background:rgba(196,181,253,0.08)}
    .xh-suit-btn.spades{border-color:rgba(180,180,240,0.45);color:rgba(200,200,255,0.8);}
    .xh-suit-btn.spades:hover{border-color:#aab;color:#ccf;background:rgba(150,150,220,0.1)}
    .xh-suit-btn.hearts{border-color:rgba(248,113,113,0.45);color:rgba(248,113,113,0.8);}
    .xh-suit-btn.hearts:hover{background:rgba(248,113,113,0.1)}
    .xh-suit-btn.diamonds{border-color:rgba(56,189,248,0.45);color:rgba(56,189,248,0.8);}
    .xh-suit-btn.diamonds:hover{background:rgba(56,189,248,0.1)}
    .xh-suit-btn.clubs{border-color:rgba(52,211,153,0.45);color:rgba(52,211,153,0.8);}
    .xh-suit-btn.clubs:hover{background:rgba(52,211,153,0.1)}

    /* ── SUIT GAME ── */
    .xh-suit-display{background:rgba(0,0,0,0.28);border:1px solid rgba(139,92,246,0.09);border-radius:10px;padding:14px;margin-bottom:10px;text-align:center;}
    .xh-suit-phase{font-size:9px;color:rgba(167,139,250,0.38);letter-spacing:0.18em;text-transform:uppercase;margin-bottom:8px;}
    .xh-suit-cards{display:flex;justify-content:center;gap:9px;margin-bottom:8px;min-height:58px;align-items:center;}
    .xh-suit-mult{font-family:'JetBrains Mono',monospace;font-size:18px;color:#fbbf24;font-weight:700;text-shadow:0 0 12px rgba(251,191,36,0.5);}
    .xh-suit-btns{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;}
    .xh-suit-btns.four-col{grid-template-columns:1fr 1fr 1fr 1fr;}

    /* ── SLOTS ── */
    .xh-slots-display{background:rgba(0,0,0,0.38);border:1px solid rgba(245,158,11,0.18);border-radius:12px;padding:18px;margin-bottom:10px;text-align:center;}
    .xh-slots-reels{display:flex;justify-content:center;gap:10px;margin-bottom:14px;}
    .xh-reel{
      width:76px;height:76px;
      background:linear-gradient(145deg,#0e0c20,#080618);
      border:2px solid rgba(245,158,11,0.3);border-radius:12px;
      display:flex;align-items:center;justify-content:center;
      font-size:36px;
      box-shadow:0 0 18px rgba(245,158,11,0.08),inset 0 0 16px rgba(0,0,0,0.6);
      transition:all 0.1s;
    }
    .xh-reel.spinning{animation:xh-spin-reel 0.08s steps(1) infinite;}
    .xh-reel.landed{animation:xh-land 0.25s ease;}
    .xh-slots-paytable{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(245,158,11,0.38);line-height:2;letter-spacing:0.04em;}

    /* ── VOLUME ── */
    .xh-vol-row{display:flex;align-items:center;gap:9px;padding:10px 18px 14px;border-top:1px solid rgba(139,92,246,0.08);}
    .xh-vol-icon{font-size:14px;color:rgba(139,92,246,0.5);flex-shrink:0;cursor:pointer;transition:color 0.15s;user-select:none;}
    .xh-vol-icon:hover{color:#a78bfa}
    .xh-vol-slider{flex:1;height:3px;-webkit-appearance:none;appearance:none;background:rgba(139,92,246,0.15);border-radius:2px;outline:none;cursor:pointer;}
    .xh-vol-slider::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;background:#0f0e1b;border:2px solid #8b5cf6;border-radius:50%;cursor:pointer;box-shadow:0 0 8px rgba(139,92,246,0.8);transition:transform 0.1s;}
    .xh-vol-slider::-webkit-slider-thumb:hover{transform:scale(1.35)}
    .xh-vol-pct{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(139,92,246,0.6);min-width:34px;text-align:right;letter-spacing:0.04em;}

    /* ── SELECT DROPDOWN ── */
    #${HUD_ID} select{
      flex:1;background:rgba(0,0,0,0.4);
      border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:11px;
      padding:5px 9px;outline:none;cursor:pointer;
    }

    /* ── CONCERT OVERLAY ── */
    #_xeno_concert{position:fixed;inset:0;z-index:2147483646;opacity:0;pointer-events:none;transition:opacity 0.7s ease;overflow:hidden;background:#000;}
    #_xeno_concert.on{opacity:1;pointer-events:all}
    #_xeno_concert .c-sky{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,#1a0000 0%,#0d0005 50%,#000 100%);animation:sky-shift 8s ease-in-out infinite alternate;}
    @keyframes sky-shift{from{background:radial-gradient(ellipse at 40% 60%,#1a0005 0%,#0a0010 55%,#000 100%)}to{background:radial-gradient(ellipse at 60% 55%,#000d1a 0%,#100005 55%,#000 100%)}}
    #_xeno_concert .c-bill{position:absolute;top:-40px;font-size:22px;animation:bill-fall linear infinite;opacity:0;filter:drop-shadow(0 0 6px rgba(0,255,100,0.5));pointer-events:none;}
    @keyframes bill-fall{0%{opacity:0;transform:translateY(0) rotate(0deg)}8%{opacity:1}90%{opacity:0.8}100%{opacity:0;transform:translateY(110vh) rotate(540deg)}}
    #_xeno_concert .c-smoke{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(80,0,30,0.4) 0%,transparent 70%);animation:smoke-rise linear infinite;pointer-events:none;}
    @keyframes smoke-rise{0%{opacity:0;transform:translateY(0) scale(0.5) rotate(0deg)}15%{opacity:0.5}50%{opacity:0.35;transform:translateY(-30vh) scale(1.8) rotate(8deg)}85%{opacity:0.15}100%{opacity:0;transform:translateY(-60vh) scale(3) rotate(15deg)}}
    #_xeno_concert .c-crowd{position:absolute;bottom:0;left:0;right:0;height:30%;background:linear-gradient(to top,#000 0%,rgba(0,0,0,0.9) 60%,transparent 100%);overflow:hidden;}
    #_xeno_concert .c-crowd::before{content:'';position:absolute;bottom:0;left:0;right:0;height:80%;background:radial-gradient(ellipse 30px 40px at 5% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 28px 38px at 12% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 32px 42px at 19% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 26px 36px at 26% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 30px 40px at 33% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 28px 38px at 40% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 31px 41px at 47% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 27px 37px at 54% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 33px 43px at 61% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 29px 39px at 68% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 30px 40px at 75% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 28px 38px at 82% 100%,#0d0d0d 49%,transparent 50%),radial-gradient(ellipse 32px 42px at 89% 100%,#111 49%,transparent 50%),radial-gradient(ellipse 29px 39px at 96% 100%,#0d0d0d 49%,transparent 50%),linear-gradient(to top,#0a0a0a 0%,#0a0a0a 60%,transparent 100%);}
    #_xeno_concert .c-arms{position:absolute;bottom:28%;left:0;right:0;height:15%;display:flex;justify-content:space-around;align-items:flex-end;padding:0 5%;}
    #_xeno_concert .c-arm{width:3px;background:#1a1a1a;border-radius:2px 2px 0 0;animation:arm-wave ease-in-out infinite alternate;transform-origin:bottom center;}
    @keyframes arm-wave{from{transform:rotate(-15deg) scaleY(0.85)}to{transform:rotate(15deg) scaleY(1)}}
    #_xeno_concert .c-stage{position:absolute;bottom:28%;left:10%;right:10%;height:3px;background:linear-gradient(90deg,transparent,rgba(139,92,246,0.8),rgba(52,211,153,0.6),rgba(139,92,246,0.8),transparent);box-shadow:0 0 20px rgba(139,92,246,0.5),0 0 60px rgba(52,211,153,0.2);animation:stage-glow 1s ease-in-out infinite alternate;}
    @keyframes stage-glow{from{opacity:0.6}to{opacity:1;box-shadow:0 0 40px rgba(139,92,246,0.9),0 0 80px rgba(52,211,153,0.3)}}
    #_xeno_concert .c-spot{position:absolute;top:0;width:0;height:0;border-left:solid transparent;border-right:solid transparent;border-top:solid;opacity:0;animation:spot-sweep ease-in-out infinite;transform-origin:top center;filter:blur(2px);}
    @keyframes spot-sweep{0%{opacity:0;transform:rotate(-30deg)}20%{opacity:0.7}80%{opacity:0.7}100%{opacity:0;transform:rotate(30deg)}}
    #_xeno_concert .c-laser{position:absolute;height:2px;transform-origin:left center;animation:laser-beam ease-in-out infinite;opacity:0;}
    @keyframes laser-beam{0%,100%{opacity:0}10%,90%{opacity:0.8}50%{opacity:1}}
    #_xeno_concert .c-firework{position:absolute;border-radius:50%;animation:firework-burst ease-out infinite;opacity:0;}
    @keyframes firework-burst{0%{opacity:1;transform:scale(0)}60%{opacity:0.8;transform:scale(1)}100%{opacity:0;transform:scale(1.5)}}
    #_xeno_concert .c-999{position:absolute;top:6%;left:50%;transform:translateX(-50%);font-family:'Space Grotesk','Impact',sans-serif;font-size:clamp(18px,5vw,60px);font-weight:900;color:transparent;-webkit-text-stroke:2px rgba(255,200,0,0.9);letter-spacing:0.08em;white-space:nowrap;user-select:none;text-align:center;animation:nnn-pulse 1s ease-in-out infinite alternate;line-height:1.1;}
    @keyframes nnn-pulse{from{-webkit-text-stroke-color:rgba(200,100,0,0.6);filter:drop-shadow(0 0 10px rgba(180,80,0,0.4))}to{-webkit-text-stroke-color:rgba(255,220,0,1);filter:drop-shadow(0 0 40px rgba(255,180,0,0.9)) drop-shadow(0 0 80px rgba(255,80,0,0.4))}}
    #_xeno_concert .c-title{position:absolute;top:28%;left:50%;transform:translateX(-50%);font-family:'Space Grotesk',sans-serif;font-size:clamp(11px,1.8vw,18px);font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,220,180,0.95);white-space:nowrap;text-shadow:0 0 12px rgba(255,120,0,0.8),0 0 28px rgba(200,60,0,0.5);animation:title-fade 4s ease-in-out infinite;}
    @keyframes title-fade{0%,100%{opacity:0;transform:translateX(-50%) translateY(8px)}15%,85%{opacity:1;transform:translateX(-50%) translateY(0)}}
    #_xeno_concert .c-scanlines{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.06) 3px,rgba(0,0,0,0.06) 6px);}
    #_xeno_concert .c-flash{position:absolute;inset:0;pointer-events:none;background:rgba(139,92,246,0.08);opacity:0;}
    #_xeno_concert.beat .c-flash{animation:beat-flash 0.12s ease-out forwards}
    @keyframes beat-flash{0%{opacity:1}100%{opacity:0}}
    #_xeno_concert .c-eq{position:absolute;bottom:32%;left:50%;transform:translateX(-50%);display:flex;align-items:flex-end;gap:3px;height:50px;}
    #_xeno_concert .c-eqbar{width:5px;border-radius:2px 2px 0 0;background:linear-gradient(to top,#8b5cf6,#a78bfa,#c4b5fd);box-shadow:0 0 6px rgba(139,92,246,0.7);animation:eq-bounce linear infinite;}
    @keyframes eq-bounce{0%,100%{transform:scaleY(0.08)}50%{transform:scaleY(1)}}
    #_xeno_concert .c-vhs{position:absolute;inset:0;pointer-events:none;animation:vhs-glitch 0.35s steps(1) infinite;opacity:0.04;}
    @keyframes vhs-glitch{0%{background:linear-gradient(transparent 44%,rgba(139,92,246,0.9) 44%,rgba(139,92,246,0.9) 45%,transparent 45%);transform:translateX(0)}33%{background:linear-gradient(transparent 72%,rgba(52,211,153,0.9) 72%,rgba(52,211,153,0.9) 73%,transparent 73%);transform:translateX(-4px)}66%{background:linear-gradient(transparent 19%,rgba(167,139,250,0.9) 19%,rgba(167,139,250,0.9) 20%,transparent 20%);transform:translateX(4px)}100%{background:none;transform:translateX(0)}}
    #_xeno_concert .c-corner{position:absolute;font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:0.3em;color:rgba(167,139,250,0.5);text-transform:uppercase;animation:corner-blink 2s ease-in-out infinite;}
    @keyframes corner-blink{0%,100%{opacity:0.4}50%{opacity:1;color:rgba(196,181,253,0.9)}}
    #_xeno_concert .c-corner.tl{top:16px;left:20px}
    #_xeno_concert .c-corner.bl{bottom:16px;left:20px}
    #_xeno_concert .c-corner.br{bottom:16px;right:20px;text-align:right}
    #_xeno_concert .c-close{position:absolute;top:16px;right:20px;background:rgba(0,0,0,0.6);border:1px solid rgba(167,139,250,0.35);border-radius:6px;color:rgba(167,139,250,0.8);font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:0.1em;padding:4px 12px;cursor:pointer;transition:all 0.2s;z-index:10;}
    #_xeno_concert .c-close:hover{border-color:#c4b5fd;color:#fff;background:rgba(139,92,246,0.2)}

    /* ── BACKGROUND TAB ── */
    .xh-bg-header{padding:12px 14px 8px;border-bottom:1px solid rgba(139,92,246,0.1);}
    .xh-bg-title{font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:rgba(167,139,250,0.5);display:block;margin-bottom:8px;}
    .xh-bg-search-row{display:flex;gap:7px;margin-bottom:8px;}
    .xh-bg-search{
      flex:1;background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      color:#e8e0ff;font-family:'JetBrains Mono',monospace;font-size:11px;
      padding:7px 11px;outline:none;
    }
    .xh-bg-search:focus{border-color:rgba(167,139,250,0.5);box-shadow:0 0 10px rgba(139,92,246,0.1)}
    .xh-bg-search::placeholder{color:rgba(167,139,250,0.2)}
    .xh-bg-clear{
      background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.25);border-radius:7px;
      color:rgba(248,113,113,0.7);font-size:10px;font-weight:700;letter-spacing:0.06em;
      padding:7px 10px;cursor:pointer;white-space:nowrap;transition:all 0.15s;
    }
    .xh-bg-clear:hover{background:rgba(239,68,68,0.15);border-color:rgba(248,113,113,0.5);color:#f87171}
    .xh-bg-cats{display:flex;gap:5px;flex-wrap:wrap;}
    .xh-bg-cat{
      font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;
      padding:4px 10px;border:1px solid rgba(139,92,246,0.15);border-radius:20px;
      background:transparent;color:rgba(167,139,250,0.35);cursor:pointer;transition:all 0.13s;
    }
    .xh-bg-cat:hover{border-color:rgba(139,92,246,0.45);color:rgba(167,139,250,0.65)}
    .xh-bg-cat.active{border-color:#8b5cf6;color:#c4b5fd;background:rgba(139,92,246,0.12);box-shadow:0 0 8px rgba(139,92,246,0.2)}
    .xh-bg-status{font-size:10px;color:rgba(167,139,250,0.35);text-align:center;padding:8px 14px;letter-spacing:0.06em;font-family:'JetBrains Mono',monospace;}
    .xh-bg-grid{
      display:grid;grid-template-columns:repeat(2,1fr);gap:7px;
      padding:8px 10px;max-height:320px;overflow-y:auto;overflow-x:hidden;
    }
    .xh-bg-grid::-webkit-scrollbar{width:4px}
    .xh-bg-grid::-webkit-scrollbar-track{background:transparent}
    .xh-bg-grid::-webkit-scrollbar-thumb{background:rgba(139,92,246,0.3);border-radius:2px}
    .xh-bg-card{
      position:relative;border-radius:9px;overflow:hidden;cursor:pointer;
      border:1px solid rgba(139,92,246,0.15);aspect-ratio:16/9;
      transition:transform 0.15s,border-color 0.15s,box-shadow 0.15s;
      background:#0d0c18;
    }
    .xh-bg-card:hover{transform:scale(1.03);border-color:rgba(167,139,250,0.6);box-shadow:0 0 16px rgba(139,92,246,0.3)}
    .xh-bg-card.active-bg{border-color:#8b5cf6;box-shadow:0 0 20px rgba(139,92,246,0.5)}
    .xh-bg-card img{width:100%;height:100%;object-fit:cover;display:block;transition:opacity 0.2s;}
    .xh-bg-card .xh-bg-overlay{
      position:absolute;inset:0;opacity:0;
      background:linear-gradient(135deg,rgba(139,92,246,0.55),rgba(0,0,0,0.2));
      display:flex;align-items:center;justify-content:center;gap:8px;
      transition:opacity 0.15s;
    }
    .xh-bg-card:hover .xh-bg-overlay{opacity:1}
    .xh-bg-btn{
      font-size:9px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;
      padding:5px 9px;border-radius:6px;border:1px solid rgba(255,255,255,0.3);
      background:rgba(0,0,0,0.6);color:#fff;cursor:pointer;transition:all 0.12s;
    }
    .xh-bg-btn:hover{background:rgba(139,92,246,0.7);border-color:#c4b5fd}
    .xh-bg-btn.use{background:rgba(139,92,246,0.5);border-color:#a78bfa}
    .xh-bg-lbl{
      position:absolute;bottom:0;left:0;right:0;
      background:linear-gradient(transparent,rgba(0,0,0,0.8));
      padding:14px 7px 5px;font-size:9px;color:rgba(255,255,255,0.7);
      letter-spacing:0.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
      pointer-events:none;
    }
    .xh-bg-active-badge{
      position:absolute;top:5px;right:5px;
      background:rgba(139,92,246,0.9);border-radius:4px;padding:2px 6px;
      font-size:8px;font-weight:700;letter-spacing:0.1em;color:#fff;text-transform:uppercase;
    }

    /* ── MINES GAME ── */
    .xh-mines-info{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-family:'JetBrains Mono',monospace;font-size:11px;}
    .xh-mines-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-bottom:10px;background:rgba(0,0,0,0.25);border:1px solid rgba(139,92,246,0.1);border-radius:10px;padding:8px;}
    .xh-mine-cell{height:46px;border-radius:7px;border:1px solid rgba(139,92,246,0.18);background:rgba(8,7,20,0.85);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;transition:all 0.12s;user-select:none;}
    .xh-mine-cell:hover:not(.revealed){border-color:rgba(139,92,246,0.5);background:rgba(139,92,246,0.08);transform:scale(1.05);}
    .xh-mine-cell.revealed-safe{background:rgba(52,211,153,0.12);border-color:#34d399;animation:xh-pop 0.2s ease;cursor:default;}
    .xh-mine-cell.revealed-bomb{background:rgba(239,68,68,0.15);border-color:#ef4444;animation:xh-shake 0.35s ease;cursor:default;}
    .xh-mine-cell.revealed{cursor:default;}
    /* ── PLINKO ── */
    .xh-plinko-wrap{margin-bottom:8px;}
    .xh-plinko-mult-row{display:flex;gap:3px;margin-bottom:8px;justify-content:center;flex-wrap:wrap;}
    .xh-plinko-slot{flex:1;min-width:28px;text-align:center;padding:4px 2px;border-radius:5px;font-family:'JetBrains Mono',monospace;font-size:9px;font-weight:700;border:1px solid rgba(139,92,246,0.2);color:rgba(167,139,250,0.6);background:rgba(139,92,246,0.04);}
    .xh-plinko-slot.hit{animation:xh-pop 0.3s ease;background:rgba(245,158,11,0.15);border-color:#fbbf24;color:#fbbf24;}
    /* ── DICE ── */
    .xh-dice-display{display:flex;align-items:center;justify-content:space-around;background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.1);border-radius:10px;padding:16px;margin-bottom:10px;}
    .xh-dice-target{display:flex;flex-direction:column;align-items:center;gap:4px;}
    .xh-dice-lbl{font-size:9px;color:rgba(167,139,250,0.4);letter-spacing:0.14em;text-transform:uppercase;}
    .xh-dice-val{font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:700;color:#a78bfa;}
    .xh-dice-result{font-family:'JetBrains Mono',monospace;font-size:44px;font-weight:700;color:#c4b5fd;text-shadow:0 0 20px rgba(167,139,250,0.6);}
    .xh-dice-slider-wrap{padding:0 8px;margin-bottom:10px;}
    .xh-dice-mode{display:flex;gap:8px;}

    /* ── CASINO HOMEPAGE ── */
    .xh-casino-home{padding:14px 16px;}
    .xh-casino-home-title{font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.2em;text-transform:uppercase;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;}
    .xh-casino-settings-btn{background:none;border:1px solid rgba(139,92,246,0.2);border-radius:6px;width:26px;height:26px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:rgba(167,139,250,0.5);font-size:13px;transition:all 0.15s;}
    .xh-casino-settings-btn:hover{border-color:#a78bfa;color:#a78bfa;background:rgba(139,92,246,0.1);}
    .xh-games-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;}
    .xh-game-card{background:rgba(0,0,0,0.35);border:1px solid rgba(139,92,246,0.14);border-radius:10px;padding:12px 8px;text-align:center;cursor:pointer;transition:all 0.15s;user-select:none;}
    .xh-game-card:hover{border-color:rgba(139,92,246,0.5);background:rgba(139,92,246,0.08);transform:translateY(-2px);box-shadow:0 6px 20px rgba(139,92,246,0.15);}
    .xh-game-card-icon{font-size:26px;display:block;margin-bottom:6px;}
    .xh-game-card-name{font-size:10px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:rgba(167,139,250,0.65);}
    .xh-game-content{display:none;}
    .xh-game-content.active{display:block;}
    .xh-game-back-btn{display:flex;align-items:center;gap:7px;background:none;border:none;color:rgba(167,139,250,0.5);font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;padding:10px 18px 6px;transition:color 0.15s;}
    .xh-game-back-btn:hover{color:#a78bfa;}

    /* ── CASINO SETTINGS PANEL ── */
    .xh-casino-settings-panel{display:none;padding:14px 18px;}
    .xh-casino-settings-panel.active{display:block;}
    .xh-casino-settings-title{font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(167,139,250,0.5);margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;}
    .xh-cs-back{background:none;border:none;color:rgba(167,139,250,0.4);cursor:pointer;font-size:12px;transition:color 0.15s;}
    .xh-cs-back:hover{color:#a78bfa;}
    .xh-cs-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid rgba(139,92,246,0.06);}
    .xh-cs-row:last-child{border-bottom:none;}
    .xh-cs-lbl{display:flex;flex-direction:column;gap:2px;}
    .xh-cs-lbl span:first-child{font-size:12px;font-weight:600;color:#c4b5fd;letter-spacing:0.05em;}
    .xh-cs-lbl span:last-child{font-size:10px;color:rgba(139,92,246,0.45);}
    .xh-cs-inp{background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.2);border-radius:7px;color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;padding:7px 11px;outline:none;width:110px;text-align:right;}
    .xh-cs-inp:focus{border-color:rgba(139,92,246,0.5);}
    .xh-cs-apply{width:100%;margin-top:14px;padding:13px;background:linear-gradient(135deg,rgba(139,92,246,0.2),rgba(168,85,247,0.12));border:1px solid rgba(139,92,246,0.5);border-radius:9px;color:#c4b5fd;font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;cursor:pointer;transition:all 0.15s;}
    .xh-cs-apply:hover{background:linear-gradient(135deg,rgba(139,92,246,0.3),rgba(168,85,247,0.2));box-shadow:0 0 20px rgba(139,92,246,0.2);}
    .xh-cs-note{font-size:9px;color:rgba(167,139,250,0.25);text-align:center;margin-top:8px;letter-spacing:0.05em;}

    /* ── POP-OUT CASINO WINDOW ── */
    #_xeno_casino_popup{
      position:fixed;top:60px;left:50%;transform:translateX(-50%);
      width:440px;min-width:340px;min-height:400px;
      resize:both;overflow:auto;
      z-index:2147483646;user-select:none;
      font-family:'Space Grotesk',sans-serif;
      animation:xh-rise 0.45s cubic-bezier(0.16,1,0.3,1) both;
      display:none;
    }
    #_xeno_casino_popup.open{display:block;}
    .xh-popup-shell{
      width:100%;height:100%;
      background:linear-gradient(145deg,#0f0f17 0%,#0c0c14 50%,#0e0d18 100%);
      border:1px solid rgba(245,158,11,0.3);
      border-radius:16px;overflow:hidden;
      box-shadow:0 0 0 1px rgba(245,158,11,0.08),0 32px 80px rgba(0,0,0,0.9),0 0 60px rgba(245,158,11,0.04);
    }
    .xh-popup-hdr{
      display:flex;align-items:center;justify-content:space-between;
      padding:13px 18px;
      background:linear-gradient(90deg,rgba(245,158,11,0.08),rgba(251,191,36,0.05),rgba(245,158,11,0.08));
      border-bottom:1px solid rgba(245,158,11,0.18);
      cursor:grab;
    }
    .xh-popup-hdr:active{cursor:grabbing;}
    .xh-popup-title{font-size:14px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#fbbf24;text-shadow:0 0 16px rgba(251,191,36,0.5);}
    .xh-popup-close{background:none;border:1px solid rgba(245,158,11,0.25);border-radius:6px;width:26px;height:26px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:rgba(251,191,36,0.5);font-size:13px;transition:all 0.15s;}
    .xh-popup-close:hover{border-color:#fbbf24;color:#fbbf24;background:rgba(245,158,11,0.1);}
    .xh-popup-body{overflow-y:auto;max-height:600px;}

    .xh-bg-pagination{display:flex;justify-content:center;align-items:center;gap:8px;padding:8px 10px 10px;}
    .xh-bg-pg-btn{
      background:rgba(139,92,246,0.08);border:1px solid rgba(139,92,246,0.2);border-radius:7px;
      color:rgba(167,139,250,0.5);font-size:11px;font-weight:700;padding:5px 14px;
      cursor:pointer;transition:all 0.13s;letter-spacing:0.06em;
    }
    .xh-bg-pg-btn:hover:not(:disabled){background:rgba(139,92,246,0.15);border-color:#8b5cf6;color:#c4b5fd}
    .xh-bg-pg-btn:disabled{opacity:0.3;cursor:default}
    .xh-bg-pg-info{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.06em;}

    /* ── HORSE RACING ── */
    .xh-race-track{background:rgba(0,0,0,0.35);border:1px solid rgba(139,92,246,0.15);border-radius:10px;padding:10px;margin-bottom:10px;}
    .xh-race-lane{display:flex;align-items:center;gap:8px;margin-bottom:7px;padding:5px 8px;border-radius:7px;border:1px solid rgba(139,92,246,0.1);background:rgba(0,0,0,0.2);cursor:pointer;transition:all 0.15s;user-select:none;}
    .xh-race-lane:hover:not(.disabled){border-color:rgba(139,92,246,0.45);background:rgba(139,92,246,0.07);}
    .xh-race-lane.selected{border-color:#fbbf24;background:rgba(245,158,11,0.1);box-shadow:0 0 12px rgba(245,158,11,0.15);}
    .xh-race-lane.disabled{cursor:default;}
    .xh-race-horse-name{font-size:11px;font-weight:700;color:#c4b5fd;min-width:90px;letter-spacing:0.04em;}
    .xh-race-odds{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(245,158,11,0.8);min-width:40px;text-align:right;}
    .xh-race-bar-wrap{flex:1;height:12px;background:rgba(139,92,246,0.07);border-radius:6px;overflow:hidden;border:1px solid rgba(139,92,246,0.12);}
    .xh-race-bar{height:100%;border-radius:6px;width:0%;transition:width 0.18s linear;background:linear-gradient(90deg,#8b5cf6,#a78bfa);}
    .xh-race-bar.winning{background:linear-gradient(90deg,#f59e0b,#fbbf24);}
    .xh-race-bar.losing{background:linear-gradient(90deg,#374151,#4b5563);}
    .xh-race-emoji{font-size:16px;min-width:22px;animation:xh-horse-run 0.5s ease-in-out infinite;}
    .xh-race-emoji.idle{animation:none;}
    .xh-race-status{font-family:'JetBrains Mono',monospace;font-size:11px;color:rgba(167,139,250,0.5);text-align:center;padding:6px;letter-spacing:0.08em;}
    .xh-race-event-banner{margin-bottom:8px;padding:8px 12px;border-radius:8px;font-size:11px;font-weight:700;letter-spacing:0.06em;text-align:center;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.35);color:#f87171;display:none;}
    .xh-race-event-banner.active{display:block;animation:xh-storm-flash 1s ease-in-out 3;}

    /* ── LUCKY FISHING ── */
    .xh-fish-scene{position:relative;background:linear-gradient(180deg,rgba(14,31,64,0.9) 0%,rgba(7,18,40,0.95) 100%);border:1px solid rgba(56,189,248,0.2);border-radius:10px;overflow:hidden;margin-bottom:10px;height:160px;}
    .xh-fish-water{position:absolute;bottom:0;left:0;right:0;height:60%;background:linear-gradient(180deg,rgba(56,189,248,0.12) 0%,rgba(14,78,130,0.3) 100%);border-top:2px solid rgba(56,189,248,0.3);}
    .xh-fish-rod{position:absolute;top:10px;left:50%;transform:translateX(-50%);font-size:28px;transition:transform 0.3s;transform-origin:center top;}
    .xh-fish-rod.casting{animation:xh-cast 0.5s ease-in-out;}
    .xh-fish-line{position:absolute;left:50%;top:42px;width:2px;background:rgba(200,200,200,0.4);transform:translateX(-50%);transition:height 0.4s;}
    .xh-fish-bobber{position:absolute;left:50%;transform:translateX(-50%);font-size:14px;transition:top 0.4s;animation:xh-fish-bob 2s ease-in-out infinite;}
    .xh-fish-catch-display{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px;display:none;animation:xh-pop 0.4s ease;}
    .xh-fish-ripple{position:absolute;left:50%;bottom:55%;width:30px;height:10px;border-radius:50%;border:2px solid rgba(56,189,248,0.5);transform:translateX(-50%);animation:xh-water-ripple 0.8s ease-out;display:none;}
    .xh-storm-overlay{position:absolute;inset:0;background:rgba(50,0,0,0.45);display:none;pointer-events:none;}
    .xh-storm-overlay.active{display:block;animation:xh-storm-flash 0.4s ease-in-out infinite;}
    .xh-fish-depth{position:absolute;bottom:5px;right:8px;font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(56,189,248,0.4);letter-spacing:0.08em;}
    .xh-fish-info-row{display:flex;gap:8px;margin-bottom:8px;}
    .xh-fish-stat{flex:1;background:rgba(0,0,0,0.3);border:1px solid rgba(56,189,248,0.15);border-radius:7px;padding:7px 10px;text-align:center;}
    .xh-fish-stat-lbl{font-size:9px;color:rgba(56,189,248,0.4);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:3px;}
    .xh-fish-stat-val{font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;color:#7dd3fc;}
    .xh-fish-log{background:rgba(0,0,0,0.25);border:1px solid rgba(56,189,248,0.1);border-radius:7px;padding:6px 10px;font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(125,211,252,0.5);max-height:60px;overflow-y:auto;margin-bottom:8px;letter-spacing:0.03em;}
    .xh-fish-log::-webkit-scrollbar{width:3px}
    .xh-fish-log::-webkit-scrollbar-thumb{background:rgba(56,189,248,0.2);border-radius:2px}
    .xh-fish-event-badge{display:inline-block;padding:2px 8px;border-radius:10px;font-size:9px;font-weight:700;letter-spacing:0.08em;margin-bottom:6px;background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.4);color:#f87171;display:none;}
    .xh-fish-event-badge.active{display:inline-block;}

    /* ── TOWER OF GREED ── */
    .xh-tower-scene{background:rgba(0,0,0,0.35);border:1px solid rgba(139,92,246,0.18);border-radius:10px;padding:10px;margin-bottom:10px;max-height:280px;overflow-y:auto;}
    .xh-tower-scene::-webkit-scrollbar{width:3px}
    .xh-tower-scene::-webkit-scrollbar-thumb{background:rgba(139,92,246,0.3);border-radius:2px}
    .xh-tower-floor{display:flex;align-items:center;gap:8px;padding:8px;border-radius:8px;border:1px solid rgba(139,92,246,0.12);margin-bottom:6px;background:rgba(0,0,0,0.2);opacity:0.4;transition:all 0.2s;animation:xh-floor-rise 0.3s ease;}
    .xh-tower-floor.current{opacity:1;border-color:rgba(139,92,246,0.5);background:rgba(139,92,246,0.08);animation:xh-tower-glow 2s ease-in-out infinite;}
    .xh-tower-floor.cleared{opacity:0.7;border-color:rgba(52,211,153,0.25);background:rgba(52,211,153,0.04);}
    .xh-tower-floor.wiped{opacity:0.7;border-color:rgba(239,68,68,0.25);background:rgba(239,68,68,0.04);}
    .xh-tower-floor-num{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(167,139,250,0.4);min-width:28px;text-align:center;}
    .xh-tower-floor-reward{font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:#a78bfa;min-width:60px;}
    .xh-tower-doors{display:flex;gap:6px;flex:1;}
    .xh-tower-door{flex:1;height:36px;border-radius:7px;border:1px solid rgba(139,92,246,0.2);background:rgba(8,7,20,0.7);cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;transition:all 0.12s;position:relative;overflow:hidden;}
    .xh-tower-door:hover:not(:disabled){border-color:rgba(139,92,246,0.55);background:rgba(139,92,246,0.1);transform:scale(1.04);}
    .xh-tower-door:disabled{cursor:default;}
    .xh-tower-door.door-safe{border-color:#34d399;background:rgba(52,211,153,0.1);animation:xh-pop 0.25s ease;}
    .xh-tower-door.door-double{border-color:#fbbf24;background:rgba(245,158,11,0.1);animation:xh-pop 0.25s ease;}
    .xh-tower-door.door-wipe{border-color:#ef4444;background:rgba(239,68,68,0.1);animation:xh-door-shake 0.4s ease;}
    .xh-tower-info{display:flex;gap:8px;margin-bottom:10px;}
    .xh-tower-stat{flex:1;background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.15);border-radius:7px;padding:7px 10px;text-align:center;}
    .xh-tower-stat-lbl{font-size:9px;color:rgba(167,139,250,0.4);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:3px;}
    .xh-tower-stat-val{font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;color:#a78bfa;}
    .xh-tower-cashout-row{margin-bottom:8px;}

    /* ── BALANCE-GATED SETTINGS ── */
    .xh-locked-settings-hint{font-size:9px;color:rgba(139,92,246,0.3);letter-spacing:0.05em;text-align:center;margin-top:4px;font-family:'JetBrains Mono',monospace;}
    .xh-casino-settings-btn.locked{opacity:0.3;cursor:not-allowed;position:relative;}
    .xh-casino-settings-btn.locked::after{content:'🔒';position:absolute;font-size:8px;top:-3px;right:-3px;}
  `;
  document.head.appendChild(css);

  const ELO = {1:600,2:700,3:800,4:900,5:1000,6:1100,7:1200,8:1350,9:1500,
    10:1700,11:1900,12:2100,13:2300,14:2500,15:2600,16:2700,17:2800,18:2900,19:3000,20:3100};

  // ── DOM ──────────────────────────────────────────────────────────────────────
  const hud = document.createElement('div');
  hud.id = HUD_ID;
  hud.innerHTML = `
<div class="xh-shell">
  <div class="xh-scanlines"></div>
  <div class="xh-hdr" id="_xh_hdr">
    <div class="xh-brand">
      <div class="xh-logo">
        <svg viewBox="0 0 16 16"><path d="M8 1L9.2 7 15 8 9.2 9 8 15 6.8 9 1 8 6.8 7Z"/></svg>
      </div>
      <div class="xh-title-wrap">
        <span class="xh-title">Xeno</span>
        <span class="xh-subtitle">// neural engine · v3.0 · use at own risk</span>
      </div>
    </div>
    <div class="xh-hdr-right">
      <span class="xh-clock" id="_xh_clock">00:00:00</span>
      <label class="xh-tgl" title="Master toggle"><input type="checkbox" id="_xh_enabled" checked><span class="xh-tgl-track"></span></label>
      <button class="xh-ico-btn" id="_xh_collapse" title="Collapse">▾</button>
    </div>
  </div>
  <div class="xh-body" id="_xh_body">

    <!-- LOGIN -->
    <div id="_xh_login" class="xh-login">
      <div class="xh-login-hero">
        <div class="xh-login-orb-wrap">
          <div class="xh-login-orb">
            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
        </div>
        <div class="xh-login-h">Welcome to Xeno</div>
        <div class="xh-login-tag">neural chess engine · v3.0</div>
      </div>
      <div class="xh-login-form">
        <div class="xh-inp-wrap">
          <span class="xh-inp-ico">⬡</span>
          <input class="xh-inp" id="_xh_user" type="text" placeholder="Username" autocomplete="off" spellcheck="false"/>
        </div>
        <div class="xh-inp-wrap">
          <span class="xh-inp-ico">◈</span>
          <input class="xh-inp" id="_xh_pass" type="password" placeholder="Password" autocomplete="off"/>
          <button class="xh-eye" id="_xh_eye">◉</button>
        </div>
        <div class="xh-err-txt" id="_xh_err"></div>
        <button class="xh-auth-btn" id="_xh_auth">▶ ACCESS SYSTEM</button>
        <div class="xh-hint-box">
          <div class="xh-hint-line">Demo: <span class="hl">Atester2324</span> / <span class="hl">pass123</span></div>
          <div class="xh-hint-line">Universal: any user + password <span class="hl">xeno</span></div>
        </div>
      </div>
    </div>

    <!-- PANEL -->
    <div id="_xh_panel" style="display:none">
      <div class="xh-user-bar">
        <div class="xh-user-left">
          <div class="xh-avatar" id="_xh_avatar">?</div>
          <div class="xh-uinfo">
            <span class="xh-greeting">Logged in as</span>
            <span class="xh-uname" id="_xh_uname">—</span>
          </div>
          <span class="xh-badge">PRO</span>
        </div>
        <button class="xh-logout" id="_xh_logout">LOGOUT</button>
      </div>
      <div class="xh-tabs">
        <button class="xh-tab active" id="_xh_tab_settings">⚙ Settings</button>
        <button class="xh-tab" id="_xh_tab_casino">🃏 Casino</button>
        <button class="xh-tab" id="_xh_tab_bg">🖼 BG</button>
      </div>

      <!-- SETTINGS TAB -->
      <div class="xh-tab-content active" id="_xh_tc_settings">
        <div class="xh-settings">
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Analysis</span><span class="xh-desc">Show best move arrow on board</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_analysis" checked><span class="xh-tgl-track"></span></label>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row xh-row-v">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Engine Strength</span><span class="xh-desc">Approximate ELO rating</span></div>
              <div class="xh-range-row">
                <input class="xh-range" type="range" id="_xh_depth" min="1" max="20" value="15" step="1">
                <span class="xh-rval" id="_xh_depth_val">~2600</span>
              </div>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Autoplay</span><span class="xh-desc">Automatically play suggested moves</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_autoplay"><span class="xh-tgl-track"></span></label>
            </div>
            <div class="xh-sub xh-hidden" id="_xh_ap_sub">
              <div class="xh-row">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Time Variation</span><span class="xh-desc">Randomise delay</span></div>
                <label class="xh-tgl"><input type="checkbox" id="_xh_variation" checked><span class="xh-tgl-track"></span></label>
              </div>
              <div id="_xh_dmin_row" class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Min Delay</span><span class="xh-desc">Fastest move time (ms)</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_dmin" min="100" max="3000" value="500" step="100">
                  <span class="xh-rval" id="_xh_dmin_v">500ms</span>
                </div>
              </div>
              <div id="_xh_dmax_row" class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Max Delay</span><span class="xh-desc">Slowest move time (ms)</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_dmax" min="500" max="10000" value="2000" step="100">
                  <span class="xh-rval" id="_xh_dmax_v">2000ms</span>
                </div>
              </div>
              <div id="_xh_dfx_row" class="xh-row xh-row-v" style="display:none">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Fixed Delay</span><span class="xh-desc">Delay before move (ms)</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_dfixed" min="100" max="5000" value="1000" step="100">
                  <span class="xh-rval" id="_xh_dfixed_v">1000ms</span>
                </div>
              </div>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Antidetect</span><span class="xh-desc">Periodically play a weak move (orange)</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_ad"><span class="xh-tgl-track"></span></label>
            </div>
            <div class="xh-sub xh-hidden" id="_xh_ad_sub">
              <div class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Min Interval</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_ad_min" min="1" max="15" value="5" step="1">
                  <span class="xh-rval" id="_xh_ad_min_v">5</span>
                </div>
              </div>
              <div class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Max Interval</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_ad_max" min="2" max="20" value="6" step="1">
                  <span class="xh-rval" id="_xh_ad_max_v">6</span>
                </div>
              </div>
            </div>
          </div>
          <div class="xh-sec">
            <div class="xh-row">
              <div class="xh-lbl-wrap"><span class="xh-lbl">Auto Next Game</span><span class="xh-desc">Find new opponent automatically after game ends</span></div>
              <label class="xh-tgl"><input type="checkbox" id="_xh_autonext"><span class="xh-tgl-track"></span></label>
            </div>
            <div class="xh-sub xh-hidden" id="_xh_ang_sub">
              <div class="xh-row xh-row-v">
                <div class="xh-lbl-wrap"><span class="xh-lbl">Delay Before Next</span><span class="xh-desc">Wait time after game ends</span></div>
                <div class="xh-range-row">
                  <input class="xh-range" type="range" id="_xh_ang_delay" min="500" max="8000" value="2000" step="250">
                  <span class="xh-rval" id="_xh_ang_delay_v">2000ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="xh-status">
          <div class="xh-dot ok" id="_xh_dot"></div>
          <span class="xh-st-txt" id="_xh_st">Ready</span>
          <span class="xh-drag-tip">drag header to move</span>
        </div>
      </div>

      <!-- CASINO TAB -->
      <div class="xh-tab-content" id="_xh_tc_casino">
        <div style="padding:20px 18px;text-align:center;">
          <div style="font-size:28px;margin-bottom:10px;">🎰</div>
          <div style="font-size:13px;font-weight:700;color:#fbbf24;letter-spacing:0.08em;margin-bottom:8px;text-shadow:0 0 12px rgba(251,191,36,0.4);">CASINO HAS MOVED</div>
          <div style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.06em;margin-bottom:16px;line-height:1.6;">The Casino now opens in its own<br>pop-out window you can drag around!</div>
          <button id="_xh_casino_open_popup" style="width:100%;padding:13px;background:linear-gradient(135deg,rgba(245,158,11,0.2),rgba(251,191,36,0.1));border:1px solid rgba(245,158,11,0.5);border-radius:10px;color:#fbbf24;font-family:Space Grotesk,sans-serif;font-size:13px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;cursor:pointer;transition:all 0.15s;">🎲 OPEN CASINO WINDOW</button>
        </div>
      </div>

      <!-- CASINO POP-OUT (separate floating div) - content stored here, moved to popup on open -->
      <div id="_xh_casino_data" style="display:none">
        <div class="xh-casino-top">
          <div class="xh-bal-row">
            <div>
              <div class="xh-bal-label">💰 Balance</div>
              <div class="xh-bal-amount" id="_xh_credits">50,000</div>
            </div>
            <div class="xh-income-pill">
              <span style="font-size:15px">⚡</span>
              <span class="xh-income-txt2">+10K in</span>
              <span class="xh-income-timer" id="_xh_income_timer">30s</span>
            </div>
          </div>
          <div class="xh-stats-row">
            <div class="xh-stat-box"><div class="xh-stat-lbl">Won</div><div class="xh-stat-val green" id="_xh_won">0</div></div>
            <div class="xh-stat-box"><div class="xh-stat-lbl">Lost</div><div class="xh-stat-val red" id="_xh_lost">0</div></div>
            <div class="xh-stat-box"><div class="xh-stat-lbl">Net</div><div class="xh-stat-val" id="_xh_net">0</div></div>
          </div>
        </div>
        <div class="xh-bet-area">
          <div class="xh-bet-label">Bet Amount</div>
          <div class="xh-bet-row">
            <input class="xh-bet-inp" id="_xh_bet" type="number" value="1000" min="100" max="999999" step="100">
          </div>
          <div class="xh-bet-presets">
            <button class="xh-preset" data-bet="500">500</button>
            <button class="xh-preset" data-bet="1000">1K</button>
            <button class="xh-preset" data-bet="5000">5K</button>
            <button class="xh-preset" data-bet="10000">10K</button>
            <button class="xh-preset" data-bet="25000">25K</button>
            <button class="xh-preset" data-bet="all">ALL IN</button>
          </div>
        </div>
        <div class="xh-game-sel">
          <button class="xh-gsel-btn active" data-game="blackjack">🃏 BJ</button>
          <button class="xh-gsel-btn" data-game="crash">🚀 Crash</button>
          <button class="xh-gsel-btn" data-game="chickcross">🐔 Cross</button>
          <button class="xh-gsel-btn" data-game="chicken">🗼 Towers</button>
          <button class="xh-gsel-btn" data-game="hilo">📈 Hi/Lo</button>
          <button class="xh-gsel-btn" data-game="suit">♠ Suit</button>
          <button class="xh-gsel-btn" data-game="slots">🎰 Slots</button>
          <button class="xh-gsel-btn" data-game="mines">💣 Mines</button>
          <button class="xh-gsel-btn" data-game="plinko">🔮 Plinko</button>
          <button class="xh-gsel-btn" data-game="dice">🎲 Dice</button>
          <button class="xh-gsel-btn" data-game="casebattle">📦 Cases</button>
        </div>

        <div class="xh-result-banner hidden" id="_xh_result"></div>

        <div class="xh-games-wrap">
          <!-- BLACKJACK -->
          <div id="_xh_game_blackjack">
            <div class="xh-game-area">
              <div class="xh-area-label">Dealer</div>
              <div class="xh-cards" id="_xh_dealer_cards"></div>
              <div class="xh-score" id="_xh_dealer_score"></div>
            </div>
            <div class="xh-game-area">
              <div class="xh-area-label">You</div>
              <div class="xh-cards" id="_xh_player_cards"></div>
              <div class="xh-score" id="_xh_player_score"></div>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_deal">DEAL</button>
              <button class="xh-btn xh-btn-hit" id="_xh_hit" disabled>HIT</button>
              <button class="xh-btn xh-btn-stand" id="_xh_stand" disabled>STAND</button>
              <button class="xh-btn xh-btn-double" id="_xh_double" disabled>2x</button>
            </div>
          </div>

          <!-- CRASH -->
          <div id="_xh_game_crash" style="display:none">
            <div class="xh-crash-display">
              <div class="xh-crash-label" id="_xh_crash_label">Place bet &amp; launch</div>
              <div class="xh-crash-mult" id="_xh_crash_mult">1.00x</div>
              <div class="xh-crash-last" id="_xh_crash_last" style="display:none">Last: <span class="cl-val" id="_xh_crash_last_val"></span></div>
              <div class="xh-crash-bar"><div class="xh-crash-fill" id="_xh_crash_fill"></div></div>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_crash_launch">🚀 LAUNCH</button>
              <button class="xh-btn xh-btn-hit" id="_xh_crash_cashout" disabled>💰 CASHOUT</button>
            </div>
          </div>

          <!-- CHICKEN CROSS (horizontal) -->
          <div id="_xh_game_chickcross" style="display:none">
            <div class="xh-ck-header">
              <span class="xh-cross-risk" id="_xh_ck_risk_lbl">Risk: Easy</span>
              <span class="xh-cross-mult" id="_xh_ck_mult">1.00x</span>
            </div>
            <div class="xh-ck-arena" id="_xh_ck_arena"></div>
            <div class="xh-btn-row" style="margin-bottom:9px;">
              <button class="xh-btn xh-btn-deal" id="_xh_ck_start">🐔 CROSS</button>
              <button class="xh-btn xh-btn-hit" id="_xh_ck_cashout" disabled>💰 CASHOUT</button>
            </div>
            <div style="display:flex;align-items:center;gap:9px;">
              <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Risk</span>
              <select id="_xh_ck_risk">
                <option value="easy" selected>Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
                <option value="insane">Insane</option>
              </select>
            </div>
          </div>

          <!-- CHICKEN CROSS (vertical mines) -->
          <div id="_xh_game_chicken" style="display:none">
            <div class="xh-cross-info">
              <span class="xh-cross-risk" id="_xh_cc_risk_lbl">Risk: Medium</span>
              <span class="xh-cross-mult" id="_xh_cc_mult">1.00x</span>
            </div>
            <div class="xh-cross-road" id="_xh_cc_road" style="padding-right:46px;"></div>
            <div class="xh-btn-row" style="margin-bottom:9px;">
              <button class="xh-btn xh-btn-deal" id="_xh_cc_start">🐔 START</button>
              <button class="xh-btn xh-btn-hit" id="_xh_cc_cashout" disabled>💰 CASHOUT</button>
            </div>
            <div style="display:flex;align-items:center;gap:9px;">
              <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Risk</span>
              <select id="_xh_cc_risk">
                <option value="easy">Easy (2 tiles, 1 bomb)</option>
                <option value="medium" selected>Medium (3 tiles, 1 bomb)</option>
                <option value="hard">Hard (3 tiles, 2 bombs)</option>
                <option value="insane">Insane (4 tiles, 3 bombs)</option>
              </select>
            </div>
          </div>


          <!-- CASE BATTLE -->
          <div id="_xh_game_casebattle" style="display:none">
            <div id="_xh_cb_setup">
              <div style="font-size:10px;color:rgba(167,139,250,0.45);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;">Pick a Case</div>
              <div class="xh-cb-select" id="_xh_cb_case_select"></div>
              <div class="xh-btn-row">
                <button class="xh-btn xh-btn-deal" id="_xh_cb_start">⚔ BATTLE BOT</button>
              </div>
            </div>
            <div id="_xh_cb_battle" style="display:none">
              <div class="xh-cb-arena">
                <div class="xh-cb-vs">
                  <div class="xh-cb-player">
                    <div class="xh-cb-player-name">You</div>
                    <div class="xh-cb-box-row" id="_xh_cb_your_boxes"></div>
                  </div>
                  <div class="xh-cb-divider"></div>
                  <div class="xh-cb-vstext">VS</div>
                  <div class="xh-cb-divider"></div>
                  <div class="xh-cb-player">
                    <div class="xh-cb-player-name">🤖 Bot</div>
                    <div class="xh-cb-box-row" id="_xh_cb_bot_boxes"></div>
                  </div>
                </div>
                <div class="xh-cb-totals">
                  <span class="xh-cb-total" id="_xh_cb_your_total">You: 0</span>
                  <span style="font-size:9px;color:rgba(167,139,250,0.3);">TOTAL VALUE</span>
                  <span class="xh-cb-total" id="_xh_cb_bot_total">Bot: 0</span>
                </div>
              </div>
              <div class="xh-btn-row">
                <button class="xh-btn xh-btn-deal" id="_xh_cb_open_next" disabled>📦 OPEN NEXT</button>
                <button class="xh-btn xh-btn-stand" id="_xh_cb_reset" style="display:none">🔄 NEW BATTLE</button>
              </div>
            </div>
          </div>
          <div id="_xh_game_mines" style="display:none">
            <div class="xh-mines-info">
              <span class="xh-cross-risk" id="_xh_mines_risk_lbl">Mines: 3</span>
              <span class="xh-cross-mult" id="_xh_mines_mult">1.00x</span>
            </div>
            <div class="xh-mines-grid" id="_xh_mines_grid"></div>
            <div class="xh-btn-row" style="margin-bottom:9px;">
              <button class="xh-btn xh-btn-deal" id="_xh_mines_start">💣 START</button>
              <button class="xh-btn xh-btn-hit" id="_xh_mines_cashout" disabled>💰 CASHOUT</button>
            </div>
            <div style="display:flex;align-items:center;gap:9px;">
              <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Mines</span>
              <select id="_xh_mines_count">
                <option value="1">1 mine</option>
                <option value="3" selected>3 mines</option>
                <option value="5">5 mines</option>
                <option value="10">10 mines</option>
                <option value="15">15 mines</option>
                <option value="20">20 mines</option>
                <option value="24">24 mines</option>
              </select>
            </div>
          </div>

          <!-- PLINKO GAME -->
          <div id="_xh_game_plinko" style="display:none">
            <div class="xh-plinko-wrap">
              <canvas id="_xh_plinko_canvas" width="280" height="200" style="width:100%;border-radius:8px;background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.12);"></canvas>
            </div>
            <div class="xh-plinko-mult-row" id="_xh_plinko_mults"></div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_plinko_drop">🔮 DROP BALL</button>
            </div>
          </div>

          <!-- DICE GAME -->
          <div id="_xh_game_dice" style="display:none">
            <div class="xh-dice-display">
              <div class="xh-dice-target">
                <span class="xh-dice-lbl">TARGET</span>
                <span class="xh-dice-val" id="_xh_dice_target">50</span>
              </div>
              <div class="xh-dice-result" id="_xh_dice_result">—</div>
              <div class="xh-dice-target">
                <span class="xh-dice-lbl">MULT</span>
                <span class="xh-dice-val" id="_xh_dice_mult">1.98x</span>
              </div>
            </div>
            <div class="xh-dice-slider-wrap">
              <input class="xh-range" type="range" id="_xh_dice_slider" min="2" max="98" value="50" step="1">
            </div>
            <div class="xh-dice-mode">
              <button class="xh-btn xh-btn-stand" id="_xh_dice_under" style="flex:1">ROLL UNDER</button>
              <button class="xh-btn xh-btn-hit" id="_xh_dice_over" style="flex:1">ROLL OVER</button>
            </div>
          </div>

          <!-- HIGHER / LOWER -->
          <div id="_xh_game_hilo" style="display:none">
            <div class="xh-hl-display">
              <div class="xh-hl-card black" id="_xh_hl_card"><span class="xh-card-rank">?</span><span class="xh-card-suit">•</span></div>
              <div class="xh-hl-streak" id="_xh_hl_streak">Streak: 0 &nbsp;|&nbsp; <span class="xh-hl-mult" id="_xh_hl_mult">1.00x</span></div>
            </div>
            <div class="xh-hl-btns">
              <button class="xh-btn xh-suit-btn higher" id="_xh_hl_higher" disabled>▲ HIGHER</button>
              <button class="xh-btn xh-suit-btn lower" id="_xh_hl_lower" disabled>▼ LOWER</button>
              <button class="xh-btn xh-btn-hit" id="_xh_hl_cashout" disabled>💰 CASH</button>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_hl_start">🃏 DEAL</button>
            </div>
          </div>

          <!-- SLOTS -->
          <div id="_xh_game_slots" style="display:none">
            <div class="xh-slots-display">
              <div class="xh-slots-reels">
                <div class="xh-reel" id="_xh_reel0">🎰</div>
                <div class="xh-reel" id="_xh_reel1">🎰</div>
                <div class="xh-reel" id="_xh_reel2">🎰</div>
              </div>
              <div class="xh-slots-paytable">
                777 = 50x &nbsp;|&nbsp; 💎💎💎 = 20x &nbsp;|&nbsp; ⭐⭐⭐ = 10x<br>
                🍒🍒🍒 = 5x &nbsp;|&nbsp; Any 2 match = 1.5x
              </div>
            </div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_slots_spin">🎰 SPIN</button>
            </div>
          </div>

          <!-- SUIT GAME -->
          <div id="_xh_game_suit" style="display:none">
            <div class="xh-suit-display">
              <div class="xh-suit-phase" id="_xh_suit_phase">Deal to start</div>
              <div class="xh-suit-cards" id="_xh_suit_cards">
                <div class="xh-hl-card black"><span class="xh-card-rank">?</span><span class="xh-card-suit">•</span></div>
              </div>
              <div class="xh-suit-mult" id="_xh_suit_mult">Pot: 0</div>
            </div>
            <div class="xh-suit-btns" id="_xh_suit_btns"></div>
            <div class="xh-btn-row">
              <button class="xh-btn xh-btn-deal" id="_xh_suit_deal">🃏 DEAL</button>
              <button class="xh-btn xh-btn-hit" id="_xh_suit_collect" disabled>💰 COLLECT</button>
            </div>
          </div>
        </div>

        <div class="xh-vol-row">
          <span class="xh-vol-icon" id="_xh_vol_icon">🔊</span>
          <input class="xh-vol-slider" type="range" id="_xh_vol" min="0" max="100" value="80">
          <span class="xh-vol-pct" id="_xh_vol_pct">80%</span>
        </div>
      </div><!-- end casino_data -->

      <!-- BACKGROUND TAB -->
      <div class="xh-tab-content" id="_xh_tc_bg">
        <div class="xh-bg-header">
          <span class="xh-bg-title">🖼 Board Wallpapers</span>
          <div class="xh-bg-search-row">
            <input class="xh-bg-search" id="_xh_bg_search" type="text" placeholder="Search wallpapers…" autocomplete="off"/>
            <button class="xh-bg-clear" id="_xh_bg_clear_btn" title="Remove background">✕ Clear</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding:7px 10px;border:1px solid rgba(139,92,246,0.15);border-radius:8px;background:rgba(139,92,246,0.04);">
            <div style="display:flex;flex-direction:column;gap:2px;">
              <span style="font-size:10px;font-weight:700;letter-spacing:0.08em;color:rgba(167,139,250,0.8);text-transform:uppercase;">Board Only</span>
              <span style="font-size:9px;color:rgba(167,139,250,0.4);letter-spacing:0.04em;">Place behind board, not full page</span>
            </div>
            <label class="xh-tgl"><input type="checkbox" id="_xh_bg_board_only" checked><span class="xh-tgl-track"></span></label>
          </div>
          <div class="xh-bg-cats" id="_xh_bg_cats">
            <button class="xh-bg-cat active" data-cat="">All</button>
            <button class="xh-bg-cat" data-cat="abstract">Abstract</button>
            <button class="xh-bg-cat" data-cat="space">Space</button>
            <button class="xh-bg-cat" data-cat="nature">Nature</button>
            <button class="xh-bg-cat" data-cat="dark">Dark</button>
            <button class="xh-bg-cat" data-cat="anime">Anime</button>
          </div>
        </div>
        <div class="xh-bg-status" id="_xh_bg_status">Loading wallpapers…</div>
        <div class="xh-bg-grid" id="_xh_bg_grid"></div>
      </div>

    </div>
  </div>
</div>`;
  document.body.appendChild(hud);

  const $ = id => document.getElementById(id);

  const el = {
    enabled:$('_xh_enabled'),collapse:$('_xh_collapse'),body:$('_xh_body'),clock:$('_xh_clock'),
    login:$('_xh_login'),panel:$('_xh_panel'),userInput:$('_xh_user'),passInput:$('_xh_pass'),
    eye:$('_xh_eye'),err:$('_xh_err'),auth:$('_xh_auth'),avatar:$('_xh_avatar'),uname:$('_xh_uname'),logout:$('_xh_logout'),
    tabSettings:$('_xh_tab_settings'),tabCasino:$('_xh_tab_casino'),tcSettings:$('_xh_tc_settings'),tcCasino:$('_xh_tc_casino'),
    tabBg:$('_xh_tab_bg'),tcBg:$('_xh_tc_bg'),
    analysis:$('_xh_analysis'),depth:$('_xh_depth'),depthV:$('_xh_depth_val'),
    autoplay:$('_xh_autoplay'),apSub:$('_xh_ap_sub'),variation:$('_xh_variation'),
    dmin:$('_xh_dmin'),dminV:$('_xh_dmin_v'),dmax:$('_xh_dmax'),dmaxV:$('_xh_dmax_v'),
    dfixed:$('_xh_dfixed'),dfixedV:$('_xh_dfixed_v'),
    dminRow:$('_xh_dmin_row'),dmaxRow:$('_xh_dmax_row'),dfxRow:$('_xh_dfx_row'),
    ad:$('_xh_ad'),adSub:$('_xh_ad_sub'),adMin:$('_xh_ad_min'),adMinV:$('_xh_ad_min_v'),adMax:$('_xh_ad_max'),adMaxV:$('_xh_ad_max_v'),
    autonext:$('_xh_autonext'),angSub:$('_xh_ang_sub'),angDelay:$('_xh_ang_delay'),angDelayV:$('_xh_ang_delay_v'),
    dot:$('_xh_dot'),stTxt:$('_xh_st'),
    credits:$('_xh_credits'),wonEl:$('_xh_won'),lostEl:$('_xh_lost'),netEl:$('_xh_net'),
    incomeTimer:$('_xh_income_timer'),betInp:$('_xh_bet'),resultBanner:$('_xh_result'),
    dealerCards:$('_xh_dealer_cards'),dealerScore:$('_xh_dealer_score'),
    playerCards:$('_xh_player_cards'),playerScore:$('_xh_player_score'),
    dealBtn:$('_xh_deal'),hitBtn:$('_xh_hit'),standBtn:$('_xh_stand'),doubleBtn:$('_xh_double'),
    volSlider:$('_xh_vol'),volPct:$('_xh_vol_pct'),volIcon:$('_xh_vol_icon'),
  };

  // Clock
  setInterval(()=>{const n=new Date;el.clock.textContent=[n.getHours(),n.getMinutes(),n.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':');},1000);

  // Tabs
  function switchTab(active){
    ['settings','casino','bg'].forEach(t=>{
      el['tab'+t.charAt(0).toUpperCase()+t.slice(1)].classList.toggle('active',t===active);
      el['tc'+t.charAt(0).toUpperCase()+t.slice(1)].classList.toggle('active',t===active);
    });
    if(active==='bg')initBgTab();
  }
  el.tabSettings.addEventListener('click',()=>switchTab('settings'));
  el.tabCasino.addEventListener('click',()=>switchTab('casino'));
  el.tabBg.addEventListener('click',()=>switchTab('bg'));

  // Bet presets
  document.querySelectorAll('.xh-preset').forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.bet==='all'){el.betInp.value=casinoState?casinoState.balance:50000;}
    else{el.betInp.value=parseInt(b.dataset.bet);}
  }));

  // Game selector
  const gameIds=['blackjack','crash','chickcross','chicken','hilo','suit','slots','mines','plinko','dice','casebattle'];
  document.querySelectorAll('.xh-gsel-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.xh-gsel-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      gameIds.forEach(id=>{
        const el2=document.getElementById('_xh_game_'+id);
        if(el2)el2.style.display=btn.dataset.game===id?'':'none';
      });
    });
  });

  // Drag
  let drag=null;
  $('_xh_hdr').addEventListener('mousedown',e=>{
    if(e.target.tagName==='INPUT'||e.target.tagName==='BUTTON'||e.target.tagName==='LABEL')return;
    e.preventDefault();
    const r=hud.getBoundingClientRect();
    drag={ox:e.clientX-r.left,oy:e.clientY-r.top};
  });
  document.addEventListener('mousemove',e=>{
    if(!drag)return;
    const x=Math.max(0,Math.min(window.innerWidth-hud.offsetWidth,e.clientX-drag.ox));
    const y=Math.max(0,Math.min(window.innerHeight-hud.offsetHeight,e.clientY-drag.oy));
    hud.style.left=x+'px';hud.style.top=y+'px';hud.style.right='unset';
  });
  document.addEventListener('mouseup',()=>{if(!drag)return;drag=null;trySave(SK_POS,{left:parseInt(hud.style.left)||0,top:parseInt(hud.style.top)||50});});

  // Collapse
  el.collapse.addEventListener('click',()=>{
    const c=el.body.classList.toggle('xh-collapsed');
    el.collapse.textContent=c?'▸':'▾';
    trySave(SK_COLLAPSED,c);
  });

  el.eye.addEventListener('click',()=>{el.passInput.type=el.passInput.type==='password'?'text':'password';el.eye.textContent=el.passInput.type==='password'?'◉':'⊙';});

  // Login
  function tryLogin(){
    const user=el.userInput.value.trim(),pass=el.passInput.value;
    if(!user){showErr('Enter a username');return;}
    if(!pass){showErr('Enter a password');return;}
    const match=ACCOUNTS.find(([u,p])=>u.toLowerCase()===user.toLowerCase()&&p===pass);
    if(match||pass==='xeno'){
      el.err.textContent='';trySave(SK_AUTH,user);showPanel(user);
    } else {
      showErr('Invalid credentials');
      [el.userInput,el.passInput].forEach(i=>{i.classList.add('err');setTimeout(()=>i.classList.remove('err'),400);});
    }
  }
  function showErr(m){el.err.textContent=m;}
  el.auth.addEventListener('click',tryLogin);
  el.userInput.addEventListener('keydown',e=>{if(e.key==='Enter')el.passInput.focus();});
  el.passInput.addEventListener('keydown',e=>{if(e.key==='Enter')tryLogin();});
  el.logout.addEventListener('click',()=>{
    trySave(SK_AUTH,null);el.login.style.display='';el.panel.style.display='none';
    el.userInput.value='';el.passInput.value='';casinoState=null;
  });
  function showPanel(username){
    el.login.style.display='none';el.panel.style.display='';
    el.uname.textContent=username;el.avatar.textContent=username.slice(0,2).toUpperCase();
    loadSettings();initCasino(username);
  }

  // Settings
  function loadSettings(){
    if(!chrome?.storage?.local)return;
    chrome.storage.local.get(['extensionEnabled','analysisEnabled','depth','autoplayEnabled','autoplayDelay','autoplayDelayMin','autoplayDelayMax','autoplayVariationEnabled','antidetectEnabled','antidetectIntervalMin','antidetectIntervalMax','autoNextEnabled','autoNextDelay'],s=>{
      el.enabled.checked=s.extensionEnabled!==false;el.analysis.checked=s.analysisEnabled!==false;
      const d=s.depth||15;el.depth.value=d;el.depthV.textContent='~'+(ELO[d]||2600);
      el.autoplay.checked=!!s.autoplayEnabled;el.apSub.classList.toggle('xh-hidden',!s.autoplayEnabled);
      const vari=s.autoplayVariationEnabled!==false;el.variation.checked=vari;
      el.dmin.value=s.autoplayDelayMin||500;el.dminV.textContent=(s.autoplayDelayMin||500)+'ms';
      el.dmax.value=s.autoplayDelayMax||2000;el.dmaxV.textContent=(s.autoplayDelayMax||2000)+'ms';
      el.dfixed.value=s.autoplayDelay||1000;el.dfixedV.textContent=(s.autoplayDelay||1000)+'ms';
      toggleVariRows(vari);
      el.ad.checked=!!s.antidetectEnabled;el.adSub.classList.toggle('xh-hidden',!s.antidetectEnabled);
      el.adMin.value=s.antidetectIntervalMin||5;el.adMinV.textContent=s.antidetectIntervalMin||5;
      el.adMax.value=s.antidetectIntervalMax||6;el.adMaxV.textContent=s.antidetectIntervalMax||6;
      el.autonext.checked=!!s.autoNextEnabled;el.angSub.classList.toggle('xh-hidden',!s.autoNextEnabled);
      const ad=s.autoNextDelay||2000;el.angDelay.value=ad;el.angDelayV.textContent=ad+'ms';
      if(s.autoNextEnabled)startAutoNextWatcher();
    });
  }
  function toggleVariRows(on){el.dminRow.style.display=on?'':'none';el.dmaxRow.style.display=on?'':'none';el.dfxRow.style.display=on?'none':'';}
  function save(k,v){if(!chrome?.storage?.local)return;chrome.storage.local.set({[k]:v}).catch(()=>{});chrome.runtime?.sendMessage({type:'SETTINGS_CHANGED',settings:{[k]:v}}).catch(()=>{});}
  function trySave(k,v){if(!chrome?.storage?.local)return;if(v===null){chrome.storage.local.remove(k).catch(()=>{});return;}chrome.storage.local.set({[k]:v}).catch(()=>{});}

  el.enabled.addEventListener('change',()=>save('extensionEnabled',el.enabled.checked));
  el.analysis.addEventListener('change',()=>save('analysisEnabled',el.analysis.checked));
  el.depth.addEventListener('input',()=>{el.depthV.textContent='~'+(ELO[+el.depth.value]||2600);save('depth',+el.depth.value);});
  el.autoplay.addEventListener('change',()=>{
    const on=el.autoplay.checked;
    el.apSub.classList.toggle('xh-hidden',!on);
    save('autoplayEnabled',on);
    window.dispatchEvent(new CustomEvent('_xt',{detail:{enabled:on}}));
  });
  el.variation.addEventListener('change',()=>{toggleVariRows(el.variation.checked);save('autoplayVariationEnabled',el.variation.checked);});
  el.dmin.addEventListener('input',()=>{el.dminV.textContent=el.dmin.value+'ms';save('autoplayDelayMin',+el.dmin.value);});
  el.dmax.addEventListener('input',()=>{el.dmaxV.textContent=el.dmax.value+'ms';save('autoplayDelayMax',+el.dmax.value);});
  el.dfixed.addEventListener('input',()=>{el.dfixedV.textContent=el.dfixed.value+'ms';save('autoplayDelay',+el.dfixed.value);});
  el.ad.addEventListener('change',()=>{el.adSub.classList.toggle('xh-hidden',!el.ad.checked);save('antidetectEnabled',el.ad.checked);});
  el.adMin.addEventListener('input',()=>{el.adMinV.textContent=el.adMin.value;save('antidetectIntervalMin',+el.adMin.value);});
  el.adMax.addEventListener('input',()=>{el.adMaxV.textContent=el.adMax.value;save('antidetectIntervalMax',+el.adMax.value);});
  el.autonext.addEventListener('change',()=>{
    const on=el.autonext.checked;
    el.angSub.classList.toggle('xh-hidden',!on);
    save('autoNextEnabled',on);
    if(on)startAutoNextWatcher();else stopAutoNextWatcher();
  });
  el.angDelay.addEventListener('input',()=>{el.angDelayV.textContent=el.angDelay.value+'ms';save('autoNextDelay',+el.angDelay.value);});

  // ══════════════════════════════════════════
  //  STATUS
  // ══════════════════════════════════════════
  function setStatus(t,txt){el.dot.className='xh-dot '+(t==='ok'?'ok':t==='busy'?'busy':'err');el.stTxt.textContent=txt;}
  window.addEventListener('_xz',()=>setStatus('busy','Analyzing...'));
  window.addEventListener('_xa',()=>{_angTimer=null;setStatus('ok','Ready');});
  window.addEventListener('_xw',()=>setStatus('ok','Waiting...'));
  window.addEventListener('_xe2',()=>setStatus('err','Error'));
  window.addEventListener('_xg',()=>{setStatus('ok','Game Over');});
  window.addEventListener('_xrl',()=>setStatus('err','Rate Limited'));

  // ══════════════════════════════════════════
  //  AUTO NEXT GAME
  // ══════════════════════════════════════════
  let _angObserver=null,_angTimer=null,_angActive=false,_angAutoplaySnapshot=false;

  const ANG_SELECTORS=[
    'button[data-cy="new-game-button"]',
    'button[data-cy="find-new-opponent-button"]',
    '.ready-button',
    'a[href="/lobby"]',
  ];

  function _angFindBtn(){
    for(const sel of ANG_SELECTORS){
      const b=document.querySelector(sel);
      if(b&&b.offsetParent!==null)return b;
    }
    const candidates=document.querySelectorAll('button,a[role="button"],a.button');
    for(const b of candidates){
      if(b.offsetParent===null)continue;
      const t=(b.textContent||'').toLowerCase().trim();
      if(/rematch/.test(t))continue;
      if(/new\s*(\d+\s*min|game)|find\s*(new|opponent)|new opponent/.test(t))return b;
    }
    return null;
  }

  function _angRestoreAutoplay(){
    if(!_angAutoplaySnapshot)return;
    el.autoplay.checked=true;
    el.apSub.classList.remove('xh-hidden');
    save('autoplayEnabled',true);
    window.dispatchEvent(new CustomEvent('_xt',{detail:{enabled:true}}));
    setStatus('ok','Autoplay on');
  }

  function _angClickAndStartNext(btn){
    _angAutoplaySnapshot=el.autoplay.checked;
    btn.click();
    _angTimer=null;
    setStatus('busy','Auto Next: finding match…');
    if(_angAutoplaySnapshot){
      const onReady=()=>{
        window.removeEventListener('_xa',onReady);
        _angRestoreAutoplay();
      };
      window.addEventListener('_xa',onReady);
      setTimeout(()=>{window.removeEventListener('_xa',onReady);if(_angAutoplaySnapshot)_angRestoreAutoplay();},15000);
    }
  }

  function _angTrigger(){
    if(!el.autonext.checked)return;
    const delay=parseInt(el.angDelay?.value)||2000;
    setStatus('busy','Auto Next: waiting '+delay+'ms…');
    _angTimer=setTimeout(()=>{
      const btn=_angFindBtn();
      if(btn){
        _angClickAndStartNext(btn);
      }else{
        setStatus('ok','Auto Next: looking…');
        setTimeout(()=>{
          const btn2=_angFindBtn();
          if(btn2){_angClickAndStartNext(btn2);}
          else{setStatus('ok','Auto Next: no button found');_angTimer=null;}
        },1000);
      }
    },delay);
  }

  function _angOnGameOver(){
    if(!el.autonext||!el.autonext.checked)return;
    if(_angTimer)return;
    _angAutoplaySnapshot=el.autoplay.checked;
    _angTrigger();
  }

  function startAutoNextWatcher(){
    if(_angObserver)return;
    _angActive=true;
    _angObserver=new MutationObserver(()=>{
      if(!_angActive||!el.autonext.checked)return;
      const btn=_angFindBtn();
      if(btn&&!_angTimer)_angTrigger();
    });
    _angObserver.observe(document.body,{childList:true,subtree:true,attributes:false});
    window.addEventListener('_xg',_angOnGameOver);
  }

  function stopAutoNextWatcher(){
    _angActive=false;
    if(_angObserver){_angObserver.disconnect();_angObserver=null;}
    if(_angTimer){clearTimeout(_angTimer);_angTimer=null;}
    window.removeEventListener('_xg',_angOnGameOver);
  }

  // ══════════════════════════════════════════
  //  BLACKJACK
  // ══════════════════════════════════════════
  let casinoState=null,incomeInterval=null,incomeCountdown=30;
  const SUITS=['♠','♥','♦','♣'],RANKS=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],RED_SUITS=new Set(['♥','♦']);
  function makeDeck(){const d=[];for(const s of SUITS)for(const r of RANKS)d.push({rank:r,suit:s});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]];}return d;}
  function cardValue(r){if(r==='A')return 11;if(['K','Q','J'].includes(r))return 10;return parseInt(r);}
  function handValue(h){let v=0,a=0;for(const c of h){v+=cardValue(c.rank);if(c.rank==='A')a++;}while(v>21&&a>0){v-=10;a--;}return v;}
  function fmt(n){return n.toLocaleString();}
  function renderCard(card,hidden=false){
    const e2=document.createElement('div');
    e2.className='xh-card'+(hidden?' hidden':(RED_SUITS.has(card.suit)?' red':' black'));
    if(!hidden)e2.innerHTML=`<span class="xh-card-rank">${card.rank}</span><span class="xh-card-suit">${card.suit}</span>`;
    return e2;
  }
  function renderHands(revealDealer=false){
    const cs=casinoState;
    el.dealerCards.innerHTML='';
    cs.dealer.forEach((c,i)=>el.dealerCards.appendChild(renderCard(c,i===1&&!revealDealer)));
    el.dealerScore.innerHTML=revealDealer?`Score: <span>${handValue(cs.dealer)}</span>`:cs.dealer.length>0?`Score: <span>${cardValue(cs.dealer[0].rank)}</span> + ?`:'';
    el.playerCards.innerHTML='';
    cs.player.forEach(c=>el.playerCards.appendChild(renderCard(c)));
    const pv=handValue(cs.player);
    el.playerScore.innerHTML=cs.player.length>0?`Score: <span>${pv}</span>`:'';
  }
  function updateCreditsDisplay(flash){
    const cs=casinoState;
    el.credits.textContent=fmt(cs.balance);
    if(flash){el.credits.classList.remove('win-flash','lose-flash');void el.credits.offsetWidth;el.credits.classList.add(flash==='win'?'win-flash':'lose-flash');}
    el.wonEl.textContent=fmt(cs.totalWon);el.lostEl.textContent=fmt(cs.totalLost);
    const net=cs.totalWon-cs.totalLost;el.netEl.textContent=(net>=0?'+':'')+fmt(net);el.netEl.className='xh-stat-val '+(net>=0?'green':'red');
    saveCasino();
  }
  function saveCasino(){if(!chrome?.storage?.local||!casinoState)return;chrome.storage.local.set({[SK_CASINO]:casinoState}).catch(()=>{});}
  function showResult(type,msg){el.resultBanner.textContent=msg;el.resultBanner.className='xh-result-banner '+type;}
  function setGameButtons(playing){el.dealBtn.disabled=playing;el.hitBtn.disabled=!playing;el.standBtn.disabled=!playing;el.doubleBtn.disabled=!playing||casinoState.player.length!==2;}
  function endRound(playerWon,push,msg,bet){
    renderHands(true);const cs=casinoState;
    if(push){showResult('push',msg||'PUSH — Bet returned');}
    else if(playerWon){cs.balance+=bet;cs.totalWon+=bet;showResult('win',msg||`WIN +${fmt(bet)} credits!`);updateCreditsDisplay('win');}
    else{cs.totalLost+=bet;showResult('lose',msg||`BUST — Lost ${fmt(bet)} credits`);updateCreditsDisplay('lose');}
    setGameButtons(false);saveCasino();
  }
  function dealRound(){
    const cs=casinoState,bet=Math.max(100,Math.min(cs.balance,parseInt(el.betInp.value)||1000));
    el.betInp.value=bet;if(bet>cs.balance){showResult('lose','Not enough credits!');return;}
    cs.balance-=bet;cs.currentBet=bet;cs.deck=makeDeck();cs.player=[cs.deck.pop(),cs.deck.pop()];cs.dealer=[cs.deck.pop(),cs.deck.pop()];
    el.resultBanner.className='xh-result-banner hidden';renderHands(false);updateCreditsDisplay();
    const pv=handValue(cs.player),dv=handValue(cs.dealer);
    if(pv===21&&dv===21){setTimeout(()=>endRound(false,true,'PUSH — Both Blackjack!',bet),600);return;}
    if(pv===21){const w=Math.floor(bet*1.5);cs.balance+=bet+w;cs.totalWon+=w;saveCasino();setTimeout(()=>{renderHands(true);showResult('win',`BLACKJACK! +${fmt(w)}`);updateCreditsDisplay('win');setGameButtons(false);},600);return;}
    setGameButtons(true);
  }
  function playerHit(){const cs=casinoState;cs.player.push(cs.deck.pop());renderHands(false);el.doubleBtn.disabled=true;const pv=handValue(cs.player);if(pv>21)setTimeout(()=>endRound(false,false,`BUST! Lost ${fmt(cs.currentBet)} credits`,cs.currentBet),300);else if(pv===21)setTimeout(()=>playerStand(),300);}
  function playerStand(){
    const cs=casinoState;setGameButtons(false);
    function dd(){const dv=handValue(cs.dealer);if(dv<17){cs.dealer.push(cs.deck.pop());renderHands(true);setTimeout(dd,400);}else{const pv=handValue(cs.player),bet=cs.currentBet;if(dv>21){cs.balance+=bet*2;cs.totalWon+=bet;updateCreditsDisplay('win');showResult('win',`Dealer Busts! +${fmt(bet)}`);}else if(pv>dv){cs.balance+=bet*2;cs.totalWon+=bet;updateCreditsDisplay('win');showResult('win',`You Win! +${fmt(bet)}`);}else if(dv>pv){cs.totalLost+=bet;updateCreditsDisplay('lose');showResult('lose',`Dealer Wins. -${fmt(bet)}`);}else{cs.balance+=bet;updateCreditsDisplay();showResult('push','PUSH — Bet returned');}saveCasino();setGameButtons(false);}}
    dd();
  }
  function playerDouble(){const cs=casinoState;const extra=Math.min(cs.currentBet,cs.balance);if(extra<=0)return;cs.balance-=extra;cs.currentBet+=extra;updateCreditsDisplay();playerHit();if(!el.hitBtn.disabled)playerStand();}
  el.dealBtn.addEventListener('click',dealRound);
  el.hitBtn.addEventListener('click',playerHit);
  el.standBtn.addEventListener('click',playerStand);
  el.doubleBtn.addEventListener('click',playerDouble);

  // Income timer
  function startIncomeTimer(){
    if(incomeInterval)clearInterval(incomeInterval);
    incomeCountdown=30;el.incomeTimer.textContent='30s';
    incomeInterval=setInterval(()=>{
      incomeCountdown--;
      el.incomeTimer.textContent=incomeCountdown+'s';
      if(incomeCountdown<=0){
        incomeCountdown=30;
        if(casinoState){casinoState.balance+=(typeof casinoIncomeAmount!=='undefined'?casinoIncomeAmount:10000);updateCreditsDisplay('win');}
      }
    },1000);
  }

  // ══════════════════════════════════════════
  //  CRASH
  // ══════════════════════════════════════════
  let crashState={running:false,cashedOut:false,mult:1,target:1,interval:null,lastCrash:null};
  const crashMultEl=()=>$('_xh_crash_mult');
  const crashLblEl=()=>$('_xh_crash_label');
  const crashFillEl=()=>$('_xh_crash_fill');
  const crashLaunchBtn=()=>$('_xh_crash_launch');
  const crashCashBtn=()=>$('_xh_crash_cashout');
  function crashUpdateLastBadge(val){
    const el2=$('_xh_crash_last'),v=$('_xh_crash_last_val');
    if(!el2||!v)return;
    el2.style.display='';
    v.textContent=val.toFixed(2)+'x';
    v.className='cl-val '+(val<1.5?'cl-low':val<3?'cl-mid':'cl-high');
  }
  function startCrash(){
    if(crashState.running)return;
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;casinoState.currentBet=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const u=Math.random();crashState.target=u<0.33?1+Math.random()*0.5:u<0.66?1.5+Math.random()*2:3+Math.random()*7;
    crashState={running:true,cashedOut:false,mult:1,target:crashState.target,interval:null};
    crashLaunchBtn().disabled=true;crashCashBtn().disabled=false;
    crashLblEl().textContent='Flying…';
    crashMultEl().className='xh-crash-mult';try{crashFillEl()&&(crashFillEl().style.width='0%');}catch(e){}
    let tick=0;
    crashState.interval=setInterval(()=>{
      if(!crashState.running)return;
      tick++;
      crashState.mult=Math.round((1+(Math.pow(1.06,tick*0.4)-1))*100)/100;
      const pct=Math.min(98,((crashState.mult-1)/(crashState.target-1||1))*100);
      crashFillEl().style.width=pct+'%';
      const m=crashState.mult;
      crashMultEl().textContent=m.toFixed(2)+'x';
      if(m>=2)crashMultEl().className='xh-crash-mult danger';
      if(m>=crashState.target){
        clearInterval(crashState.interval);crashState.running=false;
        crashState.lastCrash=crashState.target;
        crashMultEl().className='xh-crash-mult crashed';
        crashMultEl().textContent='💥 CRASHED @ '+crashState.target.toFixed(2)+'x';
        crashLblEl().textContent='Better luck next time!';
        crashCashBtn().disabled=true;crashLaunchBtn().disabled=false;
        crashUpdateLastBadge(crashState.target);
        if(!crashState.cashedOut){casinoState.totalLost+=bet;showResult('lose','CRASHED! Lost '+fmt(bet));updateCreditsDisplay('lose');}
      }
    },120);
  }
  function cashOutCrash(){
    if(!crashState.running||crashState.cashedOut)return;
    crashState.cashedOut=true;
    const bet=casinoState.currentBet,win=Math.floor(bet*crashState.mult);
    casinoState.balance+=win;casinoState.totalWon+=win-bet;
    showResult('win','Cashed out @ '+crashState.mult.toFixed(2)+'x! +'+fmt(win));
    updateCreditsDisplay('win');crashCashBtn().disabled=true;
  }
  $('_xh_crash_launch').addEventListener('click',startCrash);
  $('_xh_crash_cashout').addEventListener('click',cashOutCrash);

  // ══════════════════════════════════════════
  //  CHICKEN CROSS (Horizontal)
  // ══════════════════════════════════════════
  const CK_CONFIGS={easy:{lanes:5,bombs:1,label:'Easy'},medium:{lanes:5,bombs:2,label:'Medium'},hard:{lanes:4,bombs:2,label:'Hard'},insane:{lanes:4,bombs:3,label:'Insane'}};
  const CK_STEPS=5;
  function ckStepMult(step,risk){const{lanes,bombs}=CK_CONFIGS[risk];const safeFrac=(lanes-bombs)/lanes;return Math.round(Math.pow(1/safeFrac*0.97,step)*100)/100;}
  let ckState={active:false,step:0,bet:0,mult:1,risk:'easy',colData:[]};
  const ckArena=()=>$('_xh_ck_arena');
  const ckMultEl=()=>$('_xh_ck_mult');
  const ckRiskLbl=()=>$('_xh_ck_risk_lbl');
  const ckStartBtn=()=>$('_xh_ck_start');
  const ckCashBtn=()=>$('_xh_ck_cashout');
  const ckRiskSel=$('_xh_ck_risk');
  function ckGenCol(risk){const{lanes,bombs}=CK_CONFIGS[risk];const col=Array(lanes).fill('safe');const idxs=[...Array(lanes).keys()];for(let i=0;i<bombs;i++){const r=Math.floor(Math.random()*idxs.length);col[idxs.splice(r,1)[0]]='bomb';}return col;}
  function ckBuildArena(){
    const arena=ckArena();arena.innerHTML='';
    const risk=ckRiskSel?ckRiskSel.value:'easy';
    const road=document.createElement('div');road.className='xh-ck-road';
    const chick=document.createElement('div');chick.className='xh-ck-chicken';chick.id='_xh_ck_chick';chick.textContent='🐔';road.appendChild(chick);
    const lanesWrap=document.createElement('div');lanesWrap.className='xh-ck-lanes';
    for(let s=0;s<CK_STEPS;s++){
      if(s>0){const div=document.createElement('div');div.className='xh-ck-divider';lanesWrap.appendChild(div);}
      const lane=document.createElement('div');lane.className='xh-ck-lane';lane.dataset.step=s;
      const coin=document.createElement('div');coin.id='_xh_ck_coin_'+s;
      const m=ckStepMult(s+1,risk);coin.textContent=m.toFixed(2)+'x';
      if(s<ckState.step){coin.className='xh-ck-coin coin-passed';coin.textContent='✓';}
      else if(s===ckState.step&&ckState.active){coin.className='xh-ck-coin active-coin';lane.addEventListener('click',()=>ckPick(s));}
      else if(!ckState.active){coin.className='xh-ck-coin';}
      else{coin.className='xh-ck-coin';lane.classList.add('ck-done');}
      lane.appendChild(coin);lanesWrap.appendChild(lane);
    }
    road.appendChild(lanesWrap);arena.appendChild(road);
  }
  function ckPick(step){
    if(!ckState.active||step!==ckState.step)return;
    const col=ckState.colData[step],pick=Math.floor(Math.random()*col.length),result=col[pick];
    const coin=$('_xh_ck_coin_'+step),chick=$('_xh_ck_chick');
    if(result==='bomb'){
      coin.className='xh-ck-coin coin-bomb';coin.textContent='💥';ckState.active=false;
      casinoState.totalLost+=ckState.bet;showResult('lose','🚗 Squashed! Lost '+fmt(ckState.bet));updateCreditsDisplay('lose');
      ckStartBtn().disabled=false;ckCashBtn().disabled=true;
      const lane=ckArena().querySelector('[data-step="'+step+'"]');if(lane)lane.classList.add('ck-done');
    }else{
      coin.className='xh-ck-coin coin-safe';coin.textContent='✓';
      if(chick){chick.classList.remove('hop');void chick.offsetWidth;chick.classList.add('hop');}
      ckState.step++;const newMult=ckStepMult(ckState.step,ckState.risk);ckState.mult=newMult;ckMultEl().textContent=newMult.toFixed(2)+'x';
      if(ckState.step>=CK_STEPS){ckCashoutNow();}
      else{
        const lane=ckArena().querySelector('[data-step="'+step+'"]');if(lane)lane.classList.add('ck-done');
        const nextCoin=$('_xh_ck_coin_'+ckState.step);
        if(nextCoin){nextCoin.className='xh-ck-coin active-coin';const nextLane=ckArena().querySelector('[data-step="'+ckState.step+'"]');if(nextLane){nextLane.classList.remove('ck-done');nextLane.addEventListener('click',()=>ckPick(ckState.step));}}
      }
    }
  }
  function ckCashoutNow(){if(!ckState.active)return;ckState.active=false;const win=Math.floor(ckState.bet*ckState.mult);casinoState.balance+=win;casinoState.totalWon+=win-ckState.bet;showResult('win','🐔 Crossed! '+ckState.mult.toFixed(2)+'x → +'+fmt(win));updateCreditsDisplay('win');ckStartBtn().disabled=false;ckCashBtn().disabled=true;}
  function startCK(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;casinoState.currentBet=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const risk=ckRiskSel?ckRiskSel.value:'easy';
    ckState={active:true,step:0,bet,mult:1,risk,colData:Array.from({length:CK_STEPS},()=>ckGenCol(risk))};
    ckMultEl().textContent='1.00x';ckRiskLbl().textContent='Risk: '+CK_CONFIGS[risk].label;
    ckBuildArena();ckStartBtn().disabled=true;ckCashBtn().disabled=false;
  }
  ckRiskSel&&ckRiskSel.addEventListener('change',()=>{ckRiskLbl().textContent='Risk: '+CK_CONFIGS[ckRiskSel.value].label;if(!ckState.active)ckBuildArena();});
  ckStartBtn().addEventListener('click',startCK);ckCashBtn().addEventListener('click',ckCashoutNow);ckBuildArena();

  // ══════════════════════════════════════════
  //  CHICKEN CROSS (Vertical Mines)
  // ══════════════════════════════════════════
  const CC_RISKS={easy:{tiles:2,bombs:1,label:'Easy'},medium:{tiles:3,bombs:1,label:'Medium'},hard:{tiles:3,bombs:2,label:'Hard'},insane:{tiles:4,bombs:3,label:'Insane'}};
  const CC_ROWS=8;
  let ccState={active:false,row:0,bet:0,mult:1,rowData:[],risk:'medium'};
  const ccRoad=()=>$('_xh_cc_road');
  const ccMultEl=()=>$('_xh_cc_mult');
  const ccRiskLbl=()=>$('_xh_cc_risk_lbl');
  const ccStartBtn=()=>$('_xh_cc_start');
  const ccCashBtn=()=>$('_xh_cc_cashout');
  const ccRiskSel=$('_xh_cc_risk');
  function ccRowMult(risk){const{tiles,bombs}=CC_RISKS[risk];return Math.round(((tiles/(tiles-bombs))*0.97)*100)/100;}
  function ccGenRow(risk){const{tiles,bombs}=CC_RISKS[risk];const arr=Array(tiles).fill('safe');const idxs=[...Array(tiles).keys()];for(let i=0;i<bombs;i++){const r=Math.floor(Math.random()*idxs.length);arr[idxs.splice(r,1)[0]]='bomb';}return arr;}
  function ccBuildRoad(activeRow){
    const road=ccRoad();road.innerHTML='';
    const risk=ccState.risk,{tiles}=CC_RISKS[risk],rowMult=ccRowMult(risk);
    for(let r=CC_ROWS-1;r>=0;r--){
      const rowEl=document.createElement('div');rowEl.className='xh-cross-row';rowEl.style.gridTemplateColumns=`repeat(${tiles},1fr)`;rowEl.dataset.row=r;
      const accumulated=Math.round(Math.pow(rowMult,r+1)*100)/100;
      const multLabel=document.createElement('div');multLabel.className='xh-cross-row-mult';multLabel.textContent=accumulated.toFixed(2)+'x';
      if(r<activeRow){
        rowEl.classList.add('passed-row');
        const data=ccState.rowData[r];
        data.forEach(type=>{const tile=document.createElement('div');tile.className='xh-cross-tile xh-cross-tile-done '+(type==='bomb'?'hit':'safe');tile.textContent=type==='bomb'?'💥':'🐔';rowEl.appendChild(tile);});
      }else if(r===activeRow&&ccState.active){
        rowEl.classList.add('active-row');
        for(let t=0;t<tiles;t++){const tile=document.createElement('div');tile.className='xh-cross-tile';tile.textContent='🌿';tile.addEventListener('click',()=>ccPickTile(r,t));rowEl.appendChild(tile);}
      }else{
        for(let t=0;t<tiles;t++){const tile=document.createElement('div');tile.className='xh-cross-tile xh-cross-tile-done';tile.textContent='🌿';rowEl.appendChild(tile);}
      }
      rowEl.appendChild(multLabel);road.appendChild(rowEl);
    }
  }
  function ccPickTile(row,tileIdx){
    if(!ccState.active||row!==ccState.row)return;
    const data=ccState.rowData[row],result=data[tileIdx];
    const rowEl=ccRoad().querySelector('[data-row="'+row+'"]');
    const tiles=rowEl.querySelectorAll('.xh-cross-tile');
    data.forEach((type,i)=>{tiles[i].className='xh-cross-tile xh-cross-tile-done '+(type==='bomb'?'hit':'safe');tiles[i].textContent=type==='bomb'?'💥':'🐔';});
    if(result==='bomb'){ccState.active=false;casinoState.totalLost+=ccState.bet;showResult('lose','🚗 Hit! Lost '+fmt(ccState.bet));updateCreditsDisplay('lose');ccStartBtn().disabled=false;ccCashBtn().disabled=true;}
    else{ccState.row++;const rowMult=ccRowMult(ccState.risk);ccState.mult=Math.round(Math.pow(rowMult,ccState.row)*100)/100;ccMultEl().textContent=ccState.mult.toFixed(2)+'x';if(ccState.row>=CC_ROWS)ccCashout();else ccBuildRoad(ccState.row);}
  }
  function ccCashout(){if(!ccState.active)return;ccState.active=false;const win=Math.floor(ccState.bet*ccState.mult);casinoState.balance+=win;casinoState.totalWon+=win-ccState.bet;showResult('win','🐔 Safe! '+ccState.mult.toFixed(2)+'x → +'+fmt(win));updateCreditsDisplay('win');ccBuildRoad(-1);ccStartBtn().disabled=false;ccCashBtn().disabled=true;}
  function startCC(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;casinoState.currentBet=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const risk=ccRiskSel.value;
    ccState={active:true,row:0,bet,mult:1,risk,rowData:Array.from({length:CC_ROWS},()=>ccGenRow(risk))};
    ccMultEl().textContent='1.00x';ccRiskLbl().textContent='Risk: '+CC_RISKS[risk].label;ccBuildRoad(0);ccStartBtn().disabled=true;ccCashBtn().disabled=false;
  }
  ccRiskSel.addEventListener('change',()=>{ccRiskLbl().textContent='Risk: '+CC_RISKS[ccRiskSel.value].label;if(!ccState.active)ccBuildRoad(-1);});
  ccStartBtn().addEventListener('click',startCC);ccCashBtn().addEventListener('click',ccCashout);ccBuildRoad(-1);

  // ══════════════════════════════════════════
  //  HIGHER / LOWER
  // ══════════════════════════════════════════
  let hlState={active:false,card:null,streak:0,mult:1,bet:0};
  const hlCardEl=()=>$('_xh_hl_card');
  const hlStreakEl=()=>$('_xh_hl_streak');
  const hlHigherBtn=()=>$('_xh_hl_higher');
  const hlLowerBtn=()=>$('_xh_hl_lower');
  const hlCashBtn=()=>$('_xh_hl_cashout');
  const hlStartBtn=()=>$('_xh_hl_start');
  function hlDraw(){return{rank:RANKS[Math.floor(Math.random()*13)],suit:SUITS[Math.floor(Math.random()*4)]};}
  function hlNumVal(card){if(card.rank==='A')return 1;if(['J','Q','K'].includes(card.rank))return card.rank==='J'?11:card.rank==='Q'?12:13;return parseInt(card.rank);}
  function renderHlCard(card){const el2=hlCardEl();el2.className='xh-hl-card '+(RED_SUITS.has(card.suit)?'red':'black');el2.innerHTML=`<span class="xh-card-rank">${card.rank}</span><span class="xh-card-suit">${card.suit}</span>`;}
  function hlSetButtons(on){hlHigherBtn().disabled=!on;hlLowerBtn().disabled=!on;hlCashBtn().disabled=!on||hlState.streak===0;hlStartBtn().disabled=on;}
  function startHilo(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    hlState={active:true,card:hlDraw(),streak:0,mult:1,bet};
    renderHlCard(hlState.card);
    hlStreakEl().innerHTML='Streak: 0 &nbsp;|&nbsp; <span class="xh-hl-mult" id="_xh_hl_mult">1.00x</span>';
    hlSetButtons(true);
  }
  function hlGuess(higher){
    if(!hlState.active)return;
    const next=hlDraw(),curVal=hlNumVal(hlState.card),nextVal=hlNumVal(next),correct=higher?nextVal>curVal:nextVal<curVal;
    if(nextVal===curVal||!correct){renderHlCard(next);hlState.active=false;casinoState.totalLost+=hlState.bet;showResult('lose','Wrong! Lost '+fmt(hlState.bet));updateCreditsDisplay('lose');hlSetButtons(false);}
    else{hlState.streak++;hlState.mult=Math.round(hlState.mult*1.5*100)/100;hlState.card=next;renderHlCard(next);hlStreakEl().innerHTML='Streak: '+hlState.streak+' &nbsp;|&nbsp; <span id="_xh_hl_mult">'+hlState.mult.toFixed(2)+'x</span>';hlCashBtn().disabled=false;}
  }
  function hlCashout(){if(!hlState.active||hlState.streak===0)return;hlState.active=false;const win=Math.floor(hlState.bet*hlState.mult);casinoState.balance+=win;casinoState.totalWon+=win-hlState.bet;showResult('win','Cashed out '+hlState.mult.toFixed(2)+'x! +'+fmt(win));updateCreditsDisplay('win');hlSetButtons(false);}
  hlStartBtn().addEventListener('click',startHilo);
  hlHigherBtn().addEventListener('click',()=>hlGuess(true));
  hlLowerBtn().addEventListener('click',()=>hlGuess(false));
  hlCashBtn().addEventListener('click',hlCashout);

  // ══════════════════════════════════════════
  //  SUIT GAME
  // ══════════════════════════════════════════
  let suitState={phase:0,cards:[],pot:0,bet:0,active:false};
  const suitPhaseEl=()=>$('_xh_suit_phase');
  const suitCardsEl=()=>$('_xh_suit_cards');
  const suitBtnsEl=()=>$('_xh_suit_btns');
  const suitMultEl=()=>$('_xh_suit_mult');
  const suitDealBtn=()=>$('_xh_suit_deal');
  const suitCollectBtn=()=>$('_xh_suit_collect');
  function mkHlCard(card){const d=document.createElement('div');d.className='xh-hl-card '+(RED_SUITS.has(card.suit)?'red':'black');d.innerHTML=`<span class="xh-card-rank">${card.rank}</span><span class="xh-card-suit">${card.suit}</span>`;return d;}
  function renderSuitCards(){suitCardsEl().innerHTML='';suitState.cards.forEach(c=>suitCardsEl().appendChild(mkHlCard(c)));}
  function suitSetBtns(btns){const el2=suitBtnsEl();el2.innerHTML='';el2.classList.toggle('four-col',btns.length===4);btns.forEach(b=>{const btn=document.createElement('button');btn.className='xh-suit-btn '+b.cls;btn.textContent=b.label;btn.addEventListener('click',b.action);el2.appendChild(btn);});}
  function suitDraw(){return{rank:RANKS[Math.floor(Math.random()*13)],suit:SUITS[Math.floor(Math.random()*4)]};}
  function suitNumVal(card){if(card.rank==='A')return 1;if(card.rank==='J')return 11;if(card.rank==='Q')return 12;if(card.rank==='K')return 13;return parseInt(card.rank);}
  function startSuitGame(){
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    const first=suitDraw();suitState={phase:1,cards:[first],pot:bet,bet,active:true};
    renderSuitCards();suitPhaseEl().textContent='Phase 1 — Higher or Lower?';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
    suitDealBtn().disabled=true;suitCollectBtn().disabled=false;
    suitSetBtns([{label:'▲ Higher',cls:'higher',action:()=>suitGuess('higher')},{label:'▼ Lower',cls:'lower',action:()=>suitGuess('lower')}]);
  }
  function suitGuess(choice){
    if(!suitState.active)return;
    const next=suitDraw();suitState.cards.push(next);renderSuitCards();
    const prev=suitState.cards[suitState.cards.length-2],pv=suitNumVal(prev),nv=suitNumVal(next);
    if(suitState.phase===1){
      const correct=(choice==='higher'&&nv>pv)||(choice==='lower'&&nv<pv);
      if(!correct||nv===pv){suitLose();return;}
      suitState.pot=Math.floor(suitState.pot*1.8);suitState.phase=2;
      suitPhaseEl().textContent='Phase 2 — Inside or Outside?';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
      suitSetBtns([{label:'Inside',cls:'inside',action:()=>suitGuess('inside')},{label:'Outside',cls:'outside',action:()=>suitGuess('outside')}]);
    }else if(suitState.phase===2){
      const c1=suitNumVal(suitState.cards[suitState.cards.length-3]),c2=suitNumVal(suitState.cards[suitState.cards.length-2]);
      const lo=Math.min(c1,c2),hi=Math.max(c1,c2),inside=nv>lo&&nv<hi;
      const correct=(choice==='inside'&&inside)||(choice==='outside'&&!inside);
      if(!correct||nv===lo||nv===hi){suitLose();return;}
      suitState.pot=Math.floor(suitState.pot*2.5);suitState.phase=3;
      suitPhaseEl().textContent='Phase 3 — Pick the Suit!';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
      suitSetBtns([{label:'♠ Spades',cls:'spades',action:()=>suitGuess('♠')},{label:'♥ Hearts',cls:'hearts',action:()=>suitGuess('♥')},{label:'♦ Diamonds',cls:'diamonds',action:()=>suitGuess('♦')},{label:'♣ Clubs',cls:'clubs',action:()=>suitGuess('♣')}]);
    }else if(suitState.phase===3){
      if(next.suit!==choice){suitLose();return;}
      suitState.pot=Math.floor(suitState.pot*4);suitState.active=false;
      casinoState.balance+=suitState.pot;casinoState.totalWon+=suitState.pot-suitState.bet;
      showResult('win','🏆 JACKPOT! Won '+fmt(suitState.pot)+'!');updateCreditsDisplay('win');
      suitPhaseEl().textContent='You won all 3 phases!';suitMultEl().textContent='Pot: '+fmt(suitState.pot);
      suitBtnsEl().innerHTML='';suitDealBtn().disabled=false;suitCollectBtn().disabled=true;
    }
  }
  function suitLose(){suitState.active=false;casinoState.totalLost+=suitState.bet;showResult('lose','Wrong! Lost '+fmt(suitState.bet));updateCreditsDisplay('lose');suitPhaseEl().textContent='Better luck next time!';suitBtnsEl().innerHTML='';suitDealBtn().disabled=false;suitCollectBtn().disabled=true;}
  function suitCollect(){if(!suitState.active)return;suitState.active=false;casinoState.balance+=suitState.pot;casinoState.totalWon+=suitState.pot-suitState.bet;showResult('win','Collected '+fmt(suitState.pot)+'!');updateCreditsDisplay('win');suitBtnsEl().innerHTML='';suitDealBtn().disabled=false;suitCollectBtn().disabled=true;}
  suitDealBtn().addEventListener('click',startSuitGame);suitCollectBtn().addEventListener('click',suitCollect);
  suitPhaseEl().textContent='Deal to start';suitCollectBtn().disabled=true;

  // ══════════════════════════════════════════
  //  SLOTS
  // ══════════════════════════════════════════
  const SLOT_SYMS=['7','💎','⭐','🍒','🍋','🔔','🍇'],SLOT_WEIGHTS=[1,2,4,6,8,8,8],SLOT_PAYS={'777':50,'💎💎💎':20,'⭐⭐⭐':10,'🍒🍒🍒':5};
  let slotsSpinning=false;
  function weightedRandSym(){const total=SLOT_WEIGHTS.reduce((a,b)=>a+b,0);let r=Math.random()*total;for(let i=0;i<SLOT_SYMS.length;i++){r-=SLOT_WEIGHTS[i];if(r<=0)return SLOT_SYMS[i];}return SLOT_SYMS[SLOT_SYMS.length-1];}
  function spinSlots(){
    if(slotsSpinning)return;
    const bet=Math.max(100,Math.min(casinoState.balance,parseInt(el.betInp.value)||1000));
    if(bet>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=bet;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';slotsSpinning=true;
    $('_xh_slots_spin').disabled=true;
    const reels=[0,1,2].map(i=>$('_xh_reel'+i));
    reels.forEach(r=>r.classList.add('spinning'));
    const results=[weightedRandSym(),weightedRandSym(),weightedRandSym()];
    reels.forEach((reel,i)=>{
      let flickerInterval=setInterval(()=>{reel.textContent=SLOT_SYMS[Math.floor(Math.random()*SLOT_SYMS.length)];},80);
      setTimeout(()=>{
        clearInterval(flickerInterval);reel.classList.remove('spinning');reel.classList.add('landed');reel.textContent=results[i];
        setTimeout(()=>reel.classList.remove('landed'),300);
        if(i===2){
          setTimeout(()=>{
            slotsSpinning=false;$('_xh_slots_spin').disabled=false;
            const key=results.join('');let mult=0;
            if(SLOT_PAYS[key])mult=SLOT_PAYS[key];
            else if(results[0]===results[1]||results[1]===results[2]||results[0]===results[2])mult=1.5;
            if(mult>0){const win=Math.floor(bet*mult);casinoState.balance+=win;casinoState.totalWon+=win-bet;showResult('win',mult>=20?'🎉 JACKPOT! +'+fmt(win)+'!':'WIN '+mult+'x! +'+fmt(win));updateCreditsDisplay('win');}
            else{casinoState.totalLost+=bet;showResult('lose','No match. Lost '+fmt(bet));updateCreditsDisplay('lose');}
          },200);
        }
      },600+i*400);
    });
  }
  $('_xh_slots_spin').addEventListener('click',spinSlots);

  // ══════════════════════════════════════════
  //  IN-HUD CASE BATTLES
  // ══════════════════════════════════════════
  const CB_CASES=[
    {id:'basic',name:'Basic',icon:'📦',cost:500,items:[
      {emoji:'🪨',val:100,weight:40},{emoji:'🔑',val:500,weight:25},{emoji:'💿',val:1000,weight:18},
      {emoji:'💰',val:2500,weight:10},{emoji:'💎',val:5000,weight:5},{emoji:'👑',val:10000,weight:2}
    ]},
    {id:'fire',name:'Fire',icon:'🔥',cost:2000,items:[
      {emoji:'🌿',val:500,weight:35},{emoji:'🎯',val:2000,weight:25},{emoji:'⚡',val:4000,weight:18},
      {emoji:'🚀',val:8000,weight:12},{emoji:'💥',val:15000,weight:7},{emoji:'🌟',val:30000,weight:3}
    ]},
    {id:'galaxy',name:'Galaxy',icon:'🌌',cost:10000,items:[
      {emoji:'🪐',val:3000,weight:35},{emoji:'🌙',val:8000,weight:25},{emoji:'☄️',val:15000,weight:18},
      {emoji:'🌠',val:30000,weight:12},{emoji:'🔭',val:60000,weight:7},{emoji:'👽',val:120000,weight:3}
    ]},
    {id:'mega',name:'Mega',icon:'💎',cost:25000,items:[
      {emoji:'🥈',val:10000,weight:35},{emoji:'🥇',val:25000,weight:25},{emoji:'🏆',val:50000,weight:18},
      {emoji:'💎',val:100000,weight:12},{emoji:'🔮',val:200000,weight:7},{emoji:'⚜️',val:500000,weight:3}
    ]},
  ];
  const CB_ROUNDS=4;
  let cbState={caseId:'basic',round:0,yourTotal:0,botTotal:0,done:false,yourItems:[],botItems:[]};
  function cbWeightedPick(items){const tot=items.reduce((a,b)=>a+b.weight,0);let r=Math.random()*tot;for(const it of items){r-=it.weight;if(r<=0)return it;}return items[items.length-1];}
  function cbBuildSelect(){
    const sel=$('_xh_cb_case_select');if(!sel)return;sel.innerHTML='';
    CB_CASES.forEach(c=>{
      const d=document.createElement('div');d.className='xh-cb-case-opt'+(cbState.caseId===c.id?' selected':'');
      d.innerHTML=`<span class="xh-cb-case-icon">${c.icon}</span><span class="xh-cb-case-name">${c.name}</span><span class="xh-cb-case-price">${fmt(c.cost)}</span>`;
      d.addEventListener('click',()=>{cbState.caseId=c.id;cbBuildSelect();});
      sel.appendChild(d);
    });
  }
  function cbStartBattle(){
    if(!casinoState)return;
    const cs=CB_CASES.find(c=>c.id===cbState.caseId);
    const totalCost=cs.cost*CB_ROUNDS;
    if(totalCost>casinoState.balance){showResult('lose','Not enough credits!');return;}
    casinoState.balance-=totalCost;casinoState.currentBet=totalCost;updateCreditsDisplay();
    el.resultBanner.className='xh-result-banner hidden';
    cbState={caseId:cbState.caseId,round:0,yourTotal:0,botTotal:0,done:false,yourItems:[],botItems:[]};
    $('_xh_cb_setup').style.display='none';$('_xh_cb_battle').style.display='';
    const yb=$('_xh_cb_your_boxes'),bb=$('_xh_cb_bot_boxes');
    yb.innerHTML='';bb.innerHTML='';
    for(let i=0;i<CB_ROUNDS;i++){
      const yb2=document.createElement('div');yb2.className='xh-cb-box';yb2.id='_xh_cb_ybox_'+i;yb2.innerHTML=`${cs.icon}<span class="cb-cost">${fmtShort(cs.cost)}</span>`;yb.appendChild(yb2);
      const bb2=document.createElement('div');bb2.className='xh-cb-box';bb2.id='_xh_cb_bbox_'+i;bb2.innerHTML=`${cs.icon}<span class="cb-cost">${fmtShort(cs.cost)}</span>`;bb.appendChild(bb2);
    }
    $('_xh_cb_your_total').textContent='You: 0';$('_xh_cb_bot_total').textContent='Bot: 0';
    $('_xh_cb_open_next').disabled=false;$('_xh_cb_reset').style.display='none';
  }
  function cbOpenNext(){
    if(cbState.done||!casinoState)return;
    const cs=CB_CASES.find(c=>c.id===cbState.caseId);
    const r=cbState.round;
    const yi=cbWeightedPick(cs.items),bi=cbWeightedPick(cs.items);
    cbState.yourTotal+=yi.val;cbState.botTotal+=bi.val;cbState.round++;
    const yb=$('_xh_cb_ybox_'+r),bb=$('_xh_cb_bbox_'+r);
    yb.textContent=yi.emoji;yb.classList.add('opened',yi.val>=cs.cost?'cb-won':'cb-lost');
    bb.textContent=bi.emoji;bb.classList.add('opened',bi.val>=cs.cost?'cb-won':'cb-lost');
    const yEl=$('_xh_cb_your_total'),bEl=$('_xh_cb_bot_total');
    yEl.textContent='You: '+fmt(cbState.yourTotal);bEl.textContent='Bot: '+fmt(cbState.botTotal);
    const diff=cbState.yourTotal-cbState.botTotal;
    yEl.className='xh-cb-total '+(diff>0?'winning':diff<0?'losing':'tied');
    bEl.className='xh-cb-total '+(diff<0?'winning':diff>0?'losing':'tied');
    if(cbState.round>=CB_ROUNDS){
      cbState.done=true;$('_xh_cb_open_next').disabled=true;$('_xh_cb_reset').style.display='';
      const win=cbState.yourTotal>cbState.botTotal,tie=cbState.yourTotal===cbState.botTotal;
      if(tie){casinoState.balance+=casinoState.currentBet;showResult('push','TIE — bet returned!');}
      else if(win){casinoState.balance+=casinoState.currentBet*2;casinoState.totalWon+=casinoState.currentBet;showResult('win','⚔ You WIN! +'+fmt(casinoState.currentBet));}
      else{casinoState.totalLost+=casinoState.currentBet;showResult('lose','🤖 Bot wins! -'+fmt(casinoState.currentBet));}
      updateCreditsDisplay(win?'win':tie?null:'lose');
    }
  }
  function cbReset(){$('_xh_cb_setup').style.display='';$('_xh_cb_battle').style.display='none';cbBuildSelect();}
  cbBuildSelect();
  const cbStartBtn2=$('_xh_cb_start');if(cbStartBtn2)cbStartBtn2.addEventListener('click',cbStartBattle);
  const cbOpenBtn=$('_xh_cb_open_next');if(cbOpenBtn)cbOpenBtn.addEventListener('click',cbOpenNext);
  const cbResetBtn=$('_xh_cb_reset');if(cbResetBtn)cbResetBtn.addEventListener('click',cbReset);

  function initCasino(username){
    if(!chrome?.storage?.local){casinoState={balance:50000,totalWon:0,totalLost:0,deck:[],player:[],dealer:[],currentBet:0};renderHands(false);updateCreditsDisplay();startIncomeTimer();return;}
    chrome.storage.local.get([SK_CASINO],items=>{
      const saved=items[SK_CASINO];
      casinoState=saved&&saved.balance!==undefined?{...saved,deck:[],player:[],dealer:[],currentBet:0}:{balance:50000,totalWon:0,totalLost:0,deck:[],player:[],dealer:[],currentBet:0};
      el.resultBanner.className='xh-result-banner hidden';renderHands(false);updateCreditsDisplay();startIncomeTimer();popupUpdateCredits();
    });
  }

  // ══════════════════════════════════════════
  //  CONCERT OVERLAY
  // ══════════════════════════════════════════
  const TITLES=['LEGENDS NEVER DIE','ALL OUT','RIGHTEOUS','WISHING WELL','INTO YOUR ARMS','LUCID DREAMS','ARMED & DANGEROUS','ROBBERY','FAST','SMILE','COME & GO','CONVERSATIONS','TELL ME U LUV ME','CIGARETTES','HATE THE OTHER SIDE','LIFE\'S A MESS','LONG GONE','BANDIT','999 FOREVER','ALL GIRLS ARE THE SAME'];
  let concertActive=false,concertAudio=null,titleIdx=0,titleTimer=null,beatTimer=null;

  function buildConcert(){
    if(document.getElementById('_xeno_concert'))return;
    const ov=document.createElement('div');ov.id='_xeno_concert';
    let arms='';for(let i=0;i<50;i++){const h=30+Math.random()*50,dur=0.8+Math.random()*1.2,delay=Math.random()*2;arms+=`<div class="c-arm" style="height:${h}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    const spotColors=['rgba(139,92,246,0.13)','rgba(167,139,250,0.10)','rgba(52,211,153,0.08)','rgba(139,92,246,0.09)'];
    let spots='';for(let i=0;i<6;i++){const left=10+i*15,dur=3+Math.random()*4,delay=Math.random()*5,color=spotColors[i%spotColors.length],w=80+Math.random()*60,h=window.innerHeight*0.65;spots+=`<div class="c-spot" style="left:${left}%;border-left-width:${w/2}px;border-right-width:${w/2}px;border-top-width:${h}px;border-top-color:${color};animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    const laserColors=['#8b5cf6','#a78bfa','#34d399','#c4b5fd','#6d28d9'];
    let lasers='';for(let i=0;i<8;i++){const startX=Math.random()*30+35,startY=30+Math.random()*15,angle=-30+Math.random()*60,dur=2+Math.random()*3,delay=Math.random()*4,color=laserColors[i%laserColors.length],len=40+Math.random()*40;lasers+=`<div class="c-laser" style="left:${startX}%;top:${startY}%;width:${len}vw;height:2px;background:linear-gradient(90deg,${color},transparent);transform:rotate(${angle}deg);animation-duration:${dur}s;animation-delay:${delay}s;box-shadow:0 0 6px ${color}"></div>`;}
    let bills='';for(let i=0;i<40;i++){const x=Math.random()*100,dur=5+Math.random()*8,delay=Math.random()*10;bills+=`<div class="c-bill" style="left:${x}%;animation-duration:${dur}s;animation-delay:${delay}s">💵</div>`;}
    let smoke='';for(let i=0;i<12;i++){const x=Math.random()*100,sz=80+Math.random()*120,dur=8+Math.random()*12,delay=Math.random()*10;smoke+=`<div class="c-smoke" style="left:${x}%;bottom:25%;width:${sz}px;height:${sz}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    let fireworks='';for(let i=0;i<12;i++){const x=10+Math.random()*80,y=5+Math.random()*40,dur=1.5+Math.random()*2,delay=Math.random()*6,color=laserColors[i%laserColors.length],size=20+Math.random()*60;fireworks+=`<div class="c-firework" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;border:2px solid ${color};box-shadow:0 0 15px ${color};animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    let eq='';for(let i=0;i<36;i++){const dur=0.25+Math.random()*0.55,delay=Math.random()*0.5,h=15+Math.random()*35;eq+=`<div class="c-eqbar" style="height:${h}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;}
    ov.innerHTML=`<div class="c-sky"></div>${smoke}${spots}${lasers}${fireworks}${bills}<div class="c-999">EMPTY OUT<br>YA POCKETS</div><div class="c-title" id="_xc_title">${TITLES[0]}</div><div class="c-eq">${eq}</div><div class="c-stage"></div><div class="c-crowd"><div class="c-arms">${arms}</div></div><div class="c-scanlines"></div><div class="c-vhs"></div><div class="c-flash"></div><div class="c-corner tl">JUICE WRLD // 999</div><div class="c-corner bl">EMPTY OUT YA POCKETS</div><div class="c-corner br">RIP JARAD 1998–2019</div><button class="c-close" id="_xc_close">✕ ESC</button>`;
    document.body.appendChild(ov);
    document.getElementById('_xc_close').addEventListener('click',stopConcert);
  }

  function startConcert(){
    if(concertActive)return;concertActive=true;buildConcert();
    const ov=document.getElementById('_xeno_concert');
    requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));
    titleIdx=0;const titleEl=document.getElementById('_xc_title');
    titleTimer=setInterval(()=>{titleIdx=(titleIdx+1)%TITLES.length;if(titleEl){titleEl.style.animation='none';void titleEl.offsetWidth;titleEl.style.animation='';titleEl.textContent=TITLES[titleIdx];}},4000);
    beatTimer=setInterval(()=>{ov.classList.remove('beat');void ov.offsetWidth;ov.classList.add('beat');},500);
    try{const url=chrome.runtime.getURL('content/Audio.mp3');concertAudio=new Audio(url);concertAudio.volume=(parseInt(el.volSlider.value)||80)/100;concertAudio.play().catch(e=>console.warn('Xeno audio:',e));concertAudio.addEventListener('ended',stopConcert);}catch(e){}
    document.addEventListener('keydown',escHandler);
  }
  function escHandler(e){if(e.key==='Escape')stopConcert();}
  function stopConcert(){
    if(!concertActive)return;concertActive=false;
    clearInterval(titleTimer);clearInterval(beatTimer);
    document.removeEventListener('keydown',escHandler);
    if(concertAudio){concertAudio.pause();concertAudio.currentTime=0;concertAudio=null;}
    const ov=document.getElementById('_xeno_concert');
    if(ov){ov.classList.remove('on');setTimeout(()=>ov.remove(),700);}
  }

  // Volume slider
  el.volSlider.addEventListener('input',()=>{
    const v=parseInt(el.volSlider.value);
    el.volPct.textContent=v+'%';
    el.volIcon.textContent=v===0?'🔇':v<50?'🔉':'🔊';
    if(concertAudio)concertAudio.volume=v/100;
  });
  el.volIcon.addEventListener('click',()=>{
    const muted=el.volSlider.value==='0';
    el.volSlider.value=muted?80:0;
    el.volSlider.dispatchEvent(new Event('input'));
  });

  // ══════════════════════════════════════════
  //  BACKGROUND TAB
  // ══════════════════════════════════════════
  const BG_KEY = '_xeno_board_bg';
  let bgState = { page:1, cat:'', query:'', wallpapers:[], total:0, loaded:false, activeUrl:'' };

  // Curated high-quality wallpapers from vsthemes & other sources, grouped by category
  const BG_LIBRARY = [
    {url:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=70',name:'Galaxy Nebula',cat:'space'},
    {url:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=70',name:'Deep Space',cat:'space'},
    {url:'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=400&q=70',name:'Starfield',cat:'space'},
    {url:'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=400&q=70',name:'Milky Way',cat:'space'},
    {url:'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=400&q=70',name:'Cosmos',cat:'space'},
    {url:'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=400&q=70',name:'Purple Nebula',cat:'space'},
    {url:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&q=70',name:'Night Stars',cat:'space'},
    {url:'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400&q=70',name:'Moonrise',cat:'space'},
    {url:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70',name:'Neon Fluid',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=70',name:'Colour Waves',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&q=70',name:'Smoke Art',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=70',name:'Prism Burst',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1518655048521-f130df041f66?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1518655048521-f130df041f66?w=400&q=70',name:'Geometric Glow',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1560015534-cee980ba7e13?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1560015534-cee980ba7e13?w=400&q=70',name:'Purple Haze',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1523821741446-edb2b68bb7a0?w=400&q=70',name:'Liquid Metal',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1545987796-200677ee1011?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1545987796-200677ee1011?w=400&q=70',name:'Gradient Mesh',cat:'abstract'},
    {url:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=70',name:'Mountain Lake',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&q=70',name:'Pine Forest',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400&q=70',name:'Aurora Borealis',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&q=70',name:'Autumn Forest',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=70',name:'Alpine Summit',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&q=70',name:'Ocean Sunset',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1439853949212-36589f9f5d85?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1439853949212-36589f9f5d85?w=400&q=70',name:'Waterfall',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=400&q=70',name:'Desert Dunes',cat:'nature'},
    {url:'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=400&q=70',name:'Dark Storm',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1494625927555-6ec4b9e9aac9?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1494625927555-6ec4b9e9aac9?w=400&q=70',name:'Dark Tunnel',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&q=70',name:'Noir City',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=400&q=70',name:'Rainy Window',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=70',name:'Dark Forest',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&q=70',name:'Violet Void',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=400&q=70',name:'Cyber Night',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=70',name:'Eclipse',cat:'dark'},
    {url:'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=400&q=70',name:'Anime Skyline',cat:'anime'},
    {url:'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&q=70',name:'Anime Neon',cat:'anime'},
    {url:'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=400&q=70',name:'Anime City',cat:'anime'},
    {url:'https://images.unsplash.com/photo-1613987245117-d3da667b6649?w=1920&q=80',thumb:'https://images.unsplash.com/photo-1613987245117-d3da667b6649?w=400&q=70',name:'Anime Sunset',cat:'anime'},
  ];

  function bgFilteredList(){
    let list = BG_LIBRARY;
    if(bgState.cat) list = list.filter(w => w.cat === bgState.cat);
    if(bgState.query) {
      const q = bgState.query.toLowerCase();
      list = list.filter(w => w.name.toLowerCase().includes(q) || w.cat.includes(q));
    }
    return list;
  }

  function bgRender(){
    const grid = $('_xh_bg_grid');
    const statusEl = $('_xh_bg_status');
    if(!grid) return;

    const list = bgFilteredList();
    const total = list.length;

    statusEl.textContent = total === 0 ? 'No wallpapers found.' : `${total} wallpaper${total!==1?'s':''} · click to use`;

    grid.innerHTML = '';
    list.forEach(w => {
      const card = document.createElement('div');
      card.className = 'xh-bg-card' + (bgState.activeUrl === w.url ? ' active-bg' : '');
      card.innerHTML = `
        <img src="${w.thumb}" alt="${w.name}" loading="lazy" onerror="this.style.opacity='0.2'">
        <div class="xh-bg-lbl">${w.name}</div>
        ${bgState.activeUrl === w.url ? '<div class="xh-bg-active-badge">✓ Active</div>' : ''}
        <div class="xh-bg-overlay">
          <button class="xh-bg-btn use">🖼 Use</button>
          <button class="xh-bg-btn dl">⬇ Save</button>
        </div>
      `;
      card.querySelector('.use').addEventListener('click', e => { e.stopPropagation(); bgApply(w.url); });
      card.querySelector('.dl').addEventListener('click', e => { e.stopPropagation(); bgDownload(w.url, w.name); });
      card.addEventListener('click', () => bgApply(w.url));
      grid.appendChild(card);
    });
  }

  const BG_OVERLAY_ID = '_xeno_board_bg_overlay';

  function bgBoardOnly(){
    const el2 = $('_xh_bg_board_only');
    // Default true if element not yet in DOM
    return !el2 || el2.checked;
  }

  function bgFindBoardTarget(){
    return [
      document.querySelector('cg-board'),
      document.querySelector('.cg-board'),
      document.querySelector('chess-board'),
      document.querySelector('.cg-wrap'),
      document.querySelector('.board-layout-main'),
      document.querySelector('[class*="board-layout"]'),
      document.querySelector('.board'),
      document.querySelector('#board'),
      document.querySelector('.chessboard'),
    ].find(Boolean) || null;
  }

  function bgRemoveOverlay(){
    const existing = document.getElementById(BG_OVERLAY_ID);
    if(existing) existing.remove();
  }

  function bgApply(url){
    bgState.activeUrl = url;

    // Always clear previous state first
    bgRemoveOverlay();
    document.body.style.backgroundImage = '';
    // Also clear any direct board backgroundImage we may have set before
    const allTargets = [
      document.querySelector('cg-board'),document.querySelector('.cg-board'),
      document.querySelector('chess-board'),document.querySelector('.board'),
      document.querySelector('#board'),document.querySelector('.chessboard'),
    ].filter(Boolean);
    allTargets.forEach(t => { t.style.backgroundImage = ''; });

    if(bgBoardOnly()){
      // Place an overlay div BEHIND the board, using position:absolute on the nearest positioned ancestor
      const boardTarget = bgFindBoardTarget();
      if(boardTarget){
        // Make sure the parent is positioned so our overlay is scoped to it
        const parent = boardTarget.parentElement;
        if(parent){
          const pStyle = window.getComputedStyle(parent);
          if(pStyle.position === 'static') parent.style.position = 'relative';
        }
        const overlay = document.createElement('div');
        overlay.id = BG_OVERLAY_ID;
        overlay.style.cssText = [
          'position:absolute',
          'inset:0',
          'background-image:url("'+url+'")',
          'background-size:cover',
          'background-position:center',
          'pointer-events:none',
          'z-index:0',
          'border-radius:inherit',
        ].join(';');
        // Insert before the board so it sits behind it
        boardTarget.parentElement.insertBefore(overlay, boardTarget);
        // Make board itself transparent so overlay shows through
        boardTarget.style.background = 'transparent';
      } else {
        // No board found — fallback to body
        document.body.style.backgroundImage = `url('${url}')`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundAttachment = 'fixed';
      }
    } else {
      // Full page background
      document.body.style.backgroundImage = `url('${url}')`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundPosition = 'center';
      document.body.style.backgroundAttachment = 'fixed';
    }

    try { localStorage.setItem(BG_KEY, url); } catch(e){}
    try { localStorage.setItem(BG_KEY+'_boardonly', bgBoardOnly()?'1':'0'); } catch(e){}
    bgRender();
  }

  function bgClear(){
    bgState.activeUrl = '';
    bgRemoveOverlay();
    const targets = [
      document.querySelector('cg-board'),document.querySelector('.cg-board'),
      document.querySelector('chess-board'),document.querySelector('.board'),
      document.querySelector('#board'),document.querySelector('[class*="board"]'),
    ].filter(Boolean);
    targets.forEach(t => { t.style.backgroundImage=''; t.style.background=''; });
    document.body.style.backgroundImage = '';
    try { localStorage.removeItem(BG_KEY); } catch(e){}
    bgRender();
  }

  function bgDownload(url, name){
    const a = document.createElement('a');
    a.href = url; a.download = (name||'wallpaper').replace(/\s+/g,'_')+'.jpg';
    a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  function initBgTab(){
    if(bgState.loaded) return;
    bgState.loaded = true;

    // Restore Board Only preference (default on)
    try {
      const saved = localStorage.getItem(BG_KEY+'_boardonly');
      const boardOnlyEl = $('_xh_bg_board_only');
      if(boardOnlyEl && saved !== null) boardOnlyEl.checked = saved === '1';
    } catch(e){}

    // Board Only toggle
    const boardOnlyEl = $('_xh_bg_board_only');
    if(boardOnlyEl){
      boardOnlyEl.addEventListener('change', () => {
        try { localStorage.setItem(BG_KEY+'_boardonly', boardOnlyEl.checked?'1':'0'); } catch(e){}
        // Re-apply current bg with new mode if one is active
        if(bgState.activeUrl) bgApply(bgState.activeUrl);
      });
    }

    // Restore saved BG
    try { const saved = localStorage.getItem(BG_KEY); if(saved){ bgState.activeUrl=saved; bgApply(saved); } } catch(e){}

    // Category buttons
    document.querySelectorAll('.xh-bg-cat').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.xh-bg-cat').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        bgState.cat = btn.dataset.cat; bgRender();
      });
    });

    // Search
    const searchEl = $('_xh_bg_search');
    if(searchEl){
      let debounce; searchEl.addEventListener('input', () => {
        clearTimeout(debounce); debounce = setTimeout(() => { bgState.query=searchEl.value.trim(); bgRender(); }, 300);
      });
    }

    // Clear button
    const clearBtn = $('_xh_bg_clear_btn');
    if(clearBtn) clearBtn.addEventListener('click', bgClear);

    bgRender();
  }

  // Restore
  function restoreState(){
    if(!chrome?.storage?.local)return;
    chrome.storage.local.get([SK_AUTH,SK_POS,SK_COLLAPSED],items=>{
      if(items[SK_POS]){hud.style.left=items[SK_POS].left+'px';hud.style.top=items[SK_POS].top+'px';hud.style.right='unset';}
      if(items[SK_COLLAPSED]){el.body.classList.add('xh-collapsed');el.collapse.textContent='▸';}
      const u=items[SK_AUTH];if(u)showPanel(u);
    });
  }


  // ══════════════════════════════════════════
  //  CASINO POP-OUT WINDOW
  // ══════════════════════════════════════════
  function buildCasinoPopup(){
    if(document.getElementById('_xeno_casino_popup'))return;
    const popup=document.createElement('div');
    popup.id='_xeno_casino_popup';
    popup.innerHTML=`
<div class="xh-popup-shell">
  <div class="xh-popup-hdr" id="_xh_popup_hdr">
    <span class="xh-popup-title">🎰 Xeno Casino</span>
    <button class="xh-popup-close" id="_xh_popup_close">✕</button>
  </div>
  <div class="xh-popup-body" id="_xh_popup_body">
    <!-- Casino home page -->
    <div id="_xh_casino_home_view">
      <div class="xh-casino-top" id="_xh_popup_casino_top">
        <div class="xh-bal-row">
          <div>
            <div class="xh-bal-label">💰 Balance</div>
            <div class="xh-bal-amount" id="_xh_popup_credits">50,000</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="xh-income-pill">
              <span style="font-size:15px">⚡</span>
              <span class="xh-income-txt2" id="_xh_popup_income_label">+10K in</span>
              <span class="xh-income-timer" id="_xh_popup_income_timer">30s</span>
            </div>
            <button class="xh-casino-settings-btn" id="_xh_casino_settings_open" title="Casino Settings">⚙</button>
          </div>
        </div>
        <div class="xh-stats-row">
          <div class="xh-stat-box"><div class="xh-stat-lbl">Won</div><div class="xh-stat-val green" id="_xh_popup_won">0</div></div>
          <div class="xh-stat-box"><div class="xh-stat-lbl">Lost</div><div class="xh-stat-val red" id="_xh_popup_lost">0</div></div>
          <div class="xh-stat-box"><div class="xh-stat-lbl">Net</div><div class="xh-stat-val" id="_xh_popup_net">0</div></div>
        </div>
      </div>
      <div class="xh-casino-home" id="_xh_casino_homepage">
        <div class="xh-casino-home-title"><span>🎮 Choose a Game</span></div>
        <div class="xh-games-grid">
          <div class="xh-game-card" data-game="blackjack"><span class="xh-game-card-icon">🃏</span><span class="xh-game-card-name">Blackjack</span></div>
          <div class="xh-game-card" data-game="crash"><span class="xh-game-card-icon">🚀</span><span class="xh-game-card-name">Crash</span></div>
          <div class="xh-game-card" data-game="chickcross"><span class="xh-game-card-icon">🐔</span><span class="xh-game-card-name">Chicken Cross</span></div>
          <div class="xh-game-card" data-game="chicken"><span class="xh-game-card-icon">🗼</span><span class="xh-game-card-name">Towers</span></div>
          <div class="xh-game-card" data-game="hilo"><span class="xh-game-card-icon">📈</span><span class="xh-game-card-name">Hi / Lo</span></div>
          <div class="xh-game-card" data-game="suit"><span class="xh-game-card-icon">♠</span><span class="xh-game-card-name">Suit Game</span></div>
          <div class="xh-game-card" data-game="slots"><span class="xh-game-card-icon">🎰</span><span class="xh-game-card-name">Slots</span></div>
          <div class="xh-game-card" data-game="mines"><span class="xh-game-card-icon">💣</span><span class="xh-game-card-name">Mines</span></div>
          <div class="xh-game-card" data-game="plinko"><span class="xh-game-card-icon">🔮</span><span class="xh-game-card-name">Plinko</span></div>
          <div class="xh-game-card" data-game="dice"><span class="xh-game-card-icon">🎲</span><span class="xh-game-card-name">Dice</span></div>
          <div class="xh-game-card" data-game="casebattle"><span class="xh-game-card-icon">📦</span><span class="xh-game-card-name">Case Battles</span></div>
          <div class="xh-game-card" data-game="horserace"><span class="xh-game-card-icon">🏇</span><span class="xh-game-card-name">Horse Racing</span></div>
          <div class="xh-game-card" data-game="fishing"><span class="xh-game-card-icon">🎣</span><span class="xh-game-card-name">Lucky Fishing</span></div>
          <div class="xh-game-card" data-game="towerofgreed"><span class="xh-game-card-icon">🏰</span><span class="xh-game-card-name">Tower of Greed</span></div>
        </div>
      </div>
    </div>
    <!-- Casino settings panel -->
    <div class="xh-casino-settings-panel" id="_xh_casino_settings_panel">
      <div class="xh-casino-settings-title">
        <span>⚙ Casino Settings</span>
        <button class="xh-cs-back" id="_xh_casino_settings_close">✕ Back</button>
      </div>
      <div class="xh-cs-row">
        <div class="xh-cs-lbl"><span>Balance</span><span>Set your current balance</span></div>
        <input class="xh-cs-inp" id="_xh_cs_balance" type="number" placeholder="50000" min="0">
      </div>
      <div class="xh-cs-row">
        <div class="xh-cs-lbl"><span>Income per 30s</span><span>Credits added every 30 seconds</span></div>
        <input class="xh-cs-inp" id="_xh_cs_income" type="number" placeholder="10000" min="0">
      </div>
      <div class="xh-cs-row">
        <div class="xh-cs-lbl"><span>Starting Balance</span><span>Balance for new sessions</span></div>
        <input class="xh-cs-inp" id="_xh_cs_startbal" type="number" placeholder="50000" min="0">
      </div>
      <div class="xh-cs-row">
        <div class="xh-cs-lbl"><span>Income Interval</span><span>Seconds between income drops</span></div>
        <input class="xh-cs-inp" id="_xh_cs_interval" type="number" placeholder="30" min="5" max="3600">
      </div>
      <button class="xh-cs-apply" id="_xh_cs_apply">✓ Apply Settings</button>
      <div class="xh-cs-note">Changes apply immediately</div>
    </div>
    <!-- Active game view (hidden until game chosen) -->
    <div id="_xh_popup_game_view" style="display:none;">
      <button class="xh-game-back-btn" id="_xh_game_back">◀ Back to Games</button>
      <div class="xh-bet-area" style="padding:10px 18px 10px;">
        <div class="xh-bet-label">Bet Amount</div>
        <div class="xh-bet-row">
          <input class="xh-bet-inp" id="_xh_popup_bet" type="number" value="1000" min="100" max="999999" step="100">
        </div>
        <div class="xh-bet-presets" id="_xh_popup_presets">
          <button class="xh-preset" data-pbet="500">500</button>
          <button class="xh-preset" data-pbet="1000">1K</button>
          <button class="xh-preset" data-pbet="5000">5K</button>
          <button class="xh-preset" data-pbet="10000">10K</button>
          <button class="xh-preset" data-pbet="25000">25K</button>
          <button class="xh-preset" data-pbet="all">ALL IN</button>
        </div>
      </div>
      <div class="xh-result-banner hidden" id="_xh_popup_result"></div>
      <div class="xh-games-wrap" id="_xh_popup_games_wrap"></div>
      <div class="xh-vol-row">
        <span class="xh-vol-icon" id="_xh_popup_vol_icon">🔊</span>
        <input class="xh-vol-slider" type="range" id="_xh_popup_vol" min="0" max="100" value="80">
        <span class="xh-vol-pct" id="_xh_popup_vol_pct">80%</span>
      </div>
    </div>
  </div>
</div>`;
    document.body.appendChild(popup);

    // Drag popup
    let popDrag=null;
    document.getElementById('_xh_popup_hdr').addEventListener('mousedown',e=>{
      if(e.target.tagName==='BUTTON')return;
      e.preventDefault();
      const r=popup.getBoundingClientRect();
      popDrag={ox:e.clientX-r.left,oy:e.clientY-r.top};
    });
    document.addEventListener('mousemove',e=>{
      if(!popDrag)return;
      const x=Math.max(0,Math.min(window.innerWidth-popup.offsetWidth,e.clientX-popDrag.ox));
      const y=Math.max(0,Math.min(window.innerHeight-popup.offsetHeight,e.clientY-popDrag.oy));
      popup.style.left=x+'px';popup.style.top=y+'px';popup.style.transform='none';
    });
    document.addEventListener('mouseup',()=>{popDrag=null;});

    document.getElementById('_xh_popup_close').addEventListener('click',()=>{popup.classList.remove('open');});

    // Game cards -> open game
    document.querySelectorAll('.xh-game-card').forEach(card=>{
      card.addEventListener('click',()=>{
        const game=card.dataset.game;
        openPopupGame(game);
      });
    });

    // Back button
    document.getElementById('_xh_game_back').addEventListener('click',()=>{
      document.getElementById('_xh_casino_home_view').style.display='';
      document.getElementById('_xh_popup_game_view').style.display='none';
    });

    // Bet presets
    document.querySelectorAll('.xh-preset[data-pbet]').forEach(b=>b.addEventListener('click',()=>{
      const bi=document.getElementById('_xh_popup_bet');
      if(b.dataset.pbet==='all'){bi.value=casinoState?casinoState.balance:50000;}
      else{bi.value=parseInt(b.dataset.pbet);}
    }));

    // Settings panel
    document.getElementById('_xh_casino_settings_open').addEventListener('click',openCasinoSettings);
    document.getElementById('_xh_casino_settings_close').addEventListener('click',closeCasinoSettings);
    document.getElementById('_xh_cs_apply').addEventListener('click',applyCasinoSettings);

    // Vol slider
    const pvol=document.getElementById('_xh_popup_vol');
    const pvolPct=document.getElementById('_xh_popup_vol_pct');
    const pvolIcon=document.getElementById('_xh_popup_vol_icon');
    pvol.addEventListener('input',()=>{const v=parseInt(pvol.value);pvolPct.textContent=v+'%';pvolIcon.textContent=v===0?'🔇':v<50?'🔉':'🔊';});
    pvolIcon.addEventListener('click',()=>{const m=pvol.value==='0';pvol.value=m?80:0;pvol.dispatchEvent(new Event('input'));});

    initPopupGames();
  }

  // Casino settings variables — declared early so income timer can use them
  let casinoIncomeAmount = 10000;
  let casinoIncomeInterval_s = 30;
  let casinoStartBalance = 50000;

  function openCasinoSettings(){
    const cs=document.getElementById('_xh_casino_settings_panel');
    const hv=document.getElementById('_xh_casino_home_view');
    const gv=document.getElementById('_xh_popup_game_view');
    if(casinoState){
      const bi=document.getElementById('_xh_cs_balance');
      if(bi)bi.value=casinoState.balance;
    }
    const ii=document.getElementById('_xh_cs_income');if(ii)ii.value=casinoIncomeAmount;
    const si=document.getElementById('_xh_cs_startbal');if(si)si.value=casinoStartBalance;
    const iv=document.getElementById('_xh_cs_interval');if(iv)iv.value=casinoIncomeInterval_s;
    hv.style.display='none';gv.style.display='none';
    cs.classList.add('active');
  }
  function closeCasinoSettings(){
    const cs=document.getElementById('_xh_casino_settings_panel');
    cs.classList.remove('active');
    document.getElementById('_xh_casino_home_view').style.display='';
  }
  function applyCasinoSettings(){
    const balEl=document.getElementById('_xh_cs_balance');
    const incEl=document.getElementById('_xh_cs_income');
    const sbEl=document.getElementById('_xh_cs_startbal');
    const ivEl=document.getElementById('_xh_cs_interval');
    if(balEl&&balEl.value&&casinoState){
      casinoState.balance=Math.max(0,parseInt(balEl.value)||0);
      popupUpdateCredits();
    }
    if(incEl&&incEl.value) casinoIncomeAmount=Math.max(0,parseInt(incEl.value)||10000);
    if(sbEl&&sbEl.value) casinoStartBalance=Math.max(0,parseInt(sbEl.value)||50000);
    if(ivEl&&ivEl.value){
      casinoIncomeInterval_s=Math.max(5,parseInt(ivEl.value)||30);
      startPopupIncomeTimer();
    }
    const lbl=document.getElementById('_xh_popup_income_label');
    if(lbl)lbl.textContent='+'+fmtShort(casinoIncomeAmount)+' in';
    saveCasino();
    closeCasinoSettings();
  }
  function fmtShort(n){if(n>=1000000)return(n/1000000).toFixed(1).replace('.0','')+'M';if(n>=1000)return(n/1000).toFixed(0)+'K';return n;}

  let popupIncomeInterval=null,popupIncomeCountdown=30;
  function startPopupIncomeTimer(){
    if(popupIncomeInterval)clearInterval(popupIncomeInterval);
    popupIncomeCountdown=casinoIncomeInterval_s;
    const timerEl=document.getElementById('_xh_popup_income_timer');
    if(timerEl)timerEl.textContent=popupIncomeCountdown+'s';
    popupIncomeInterval=setInterval(()=>{
      popupIncomeCountdown--;
      const te=document.getElementById('_xh_popup_income_timer');
      if(te)te.textContent=popupIncomeCountdown+'s';
      if(popupIncomeCountdown<=0){
        popupIncomeCountdown=casinoIncomeInterval_s;
        if(casinoState){casinoState.balance+=casinoIncomeAmount;popupUpdateCredits('win');}
      }
    },1000);
  }

  function popupUpdateCredits(flash){
    if(!casinoState)return;
    const ce=document.getElementById('_xh_popup_credits');
    const we=document.getElementById('_xh_popup_won');
    const le=document.getElementById('_xh_popup_lost');
    const ne=document.getElementById('_xh_popup_net');
    if(ce){ce.textContent=fmt(casinoState.balance);if(flash){ce.classList.remove('win-flash','lose-flash');void ce.offsetWidth;ce.classList.add(flash==='win'?'win-flash':'lose-flash');}}
    if(we)we.textContent=fmt(casinoState.totalWon);
    if(le)le.textContent=fmt(casinoState.totalLost);
    if(ne){const net=casinoState.totalWon-casinoState.totalLost;ne.textContent=(net>=0?'+':'')+fmt(net);ne.className='xh-stat-val '+(net>=0?'green':'red');}
    saveCasino();
  }
  function popupShowResult(type,msg){
    const rb=document.getElementById('_xh_popup_result');
    if(rb){rb.textContent=msg;rb.className='xh-result-banner '+type;}
  }
  function popupBet(){const b=document.getElementById('_xh_popup_bet');return Math.max(100,Math.min(casinoState?casinoState.balance:1000,parseInt(b?b.value:1000)||1000));}

  function openPopupGame(game){
    document.getElementById('_xh_casino_home_view').style.display='none';
    const gv=document.getElementById('_xh_popup_game_view');
    gv.style.display='';
    const wrap=document.getElementById('_xh_popup_games_wrap');
    wrap.innerHTML='';
    const rb=document.getElementById('_xh_popup_result');
    if(rb)rb.className='xh-result-banner hidden';
    buildPopupGame(game,wrap);
  }

  function initPopupGames(){}

  function buildPopupGame(game,wrap){
    if(game==='blackjack'){buildPopupBlackjack(wrap);}
    else if(game==='crash'){buildPopupCrash(wrap);}
    else if(game==='chickcross'){buildPopupChickCross(wrap);}
    else if(game==='chicken'){buildPopupTowers(wrap);}
    else if(game==='hilo'){buildPopupHilo(wrap);}
    else if(game==='suit'){buildPopupSuit(wrap);}
    else if(game==='slots'){buildPopupSlots(wrap);}
    else if(game==='mines'){buildPopupMines(wrap);}
    else if(game==='plinko'){buildPopupPlinko(wrap);}
    else if(game==='dice'){buildPopupDice(wrap);}
    else if(game==='casebattle'){buildPopupCaseBattle(wrap);}
    else if(game==='horserace'){buildPopupHorseRace(wrap);}
    else if(game==='fishing'){buildPopupFishing(wrap);}
    else if(game==='towerofgreed'){buildPopupTowerOfGreed(wrap);}
  }

  // ── POPUP BLACKJACK ──
  function buildPopupBlackjack(wrap){
    wrap.innerHTML=`
      <div class="xh-game-area"><div class="xh-area-label">Dealer</div><div class="xh-cards" id="_xhp_dealer_cards"></div><div class="xh-score" id="_xhp_dealer_score"></div></div>
      <div class="xh-game-area"><div class="xh-area-label">You</div><div class="xh-cards" id="_xhp_player_cards"></div><div class="xh-score" id="_xhp_player_score"></div></div>
      <div class="xh-btn-row">
        <button class="xh-btn xh-btn-deal" id="_xhp_deal">DEAL</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_hit" disabled>HIT</button>
        <button class="xh-btn xh-btn-stand" id="_xhp_stand" disabled>STAND</button>
        <button class="xh-btn xh-btn-double" id="_xhp_double" disabled>2x</button>
      </div>`;
    const pDeal=$('_xhp_deal'),pHit=$('_xhp_hit'),pStand=$('_xhp_stand'),pDbl=$('_xhp_double');
    function pRenderHands(rev){
      const cs=casinoState;
      const dc=$('_xhp_dealer_cards'),pc=$('_xhp_player_cards');
      dc.innerHTML='';cs.dealer.forEach((c,i)=>dc.appendChild(renderCard(c,i===1&&!rev)));
      $('_xhp_dealer_score').innerHTML=rev?'Score: <span>'+handValue(cs.dealer)+'</span>':cs.dealer.length>0?'Score: <span>'+cardValue(cs.dealer[0].rank)+'</span> + ?':'';
      pc.innerHTML='';cs.player.forEach(c=>pc.appendChild(renderCard(c)));
      const pv=handValue(cs.player);$('_xhp_player_score').innerHTML=cs.player.length>0?'Score: <span>'+pv+'</span>':'';
    }
    function pSetBtns(playing){pDeal.disabled=playing;pHit.disabled=!playing;pStand.disabled=!playing;pDbl.disabled=!playing||casinoState.player.length!==2;}
    function pEndRound(won,push,msg,bet){pRenderHands(true);if(push){popupShowResult('push',msg||'PUSH');}else if(won){casinoState.balance+=bet;casinoState.totalWon+=bet;popupShowResult('win',msg||'WIN +'+fmt(bet));popupUpdateCredits('win');}else{casinoState.totalLost+=bet;popupShowResult('lose',msg||'BUST -'+fmt(bet));popupUpdateCredits('lose');}pSetBtns(false);saveCasino();}
    function pDealRound(){const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}casinoState.balance-=bet;casinoState.currentBet=bet;casinoState.deck=makeDeck();casinoState.player=[casinoState.deck.pop(),casinoState.deck.pop()];casinoState.dealer=[casinoState.deck.pop(),casinoState.deck.pop()];$('_xh_popup_result').className='xh-result-banner hidden';pRenderHands(false);popupUpdateCredits();const pv=handValue(casinoState.player),dv=handValue(casinoState.dealer);if(pv===21&&dv===21){setTimeout(()=>pEndRound(false,true,'PUSH — Both BJ!',bet),600);return;}if(pv===21){const w=Math.floor(bet*1.5);casinoState.balance+=bet+w;casinoState.totalWon+=w;saveCasino();setTimeout(()=>{pRenderHands(true);popupShowResult('win','BLACKJACK! +'+fmt(w));popupUpdateCredits('win');pSetBtns(false);},600);return;}pSetBtns(true);}
    function pHitFn(){casinoState.player.push(casinoState.deck.pop());pRenderHands(false);pDbl.disabled=true;const pv=handValue(casinoState.player);if(pv>21)setTimeout(()=>pEndRound(false,false,'BUST! -'+fmt(casinoState.currentBet),casinoState.currentBet),300);else if(pv===21)setTimeout(pStandFn,300);}
    function pStandFn(){pSetBtns(false);function dd(){const dv=handValue(casinoState.dealer);if(dv<17){casinoState.dealer.push(casinoState.deck.pop());pRenderHands(true);setTimeout(dd,400);}else{const pv=handValue(casinoState.player),bet=casinoState.currentBet;if(dv>21){casinoState.balance+=bet*2;casinoState.totalWon+=bet;popupUpdateCredits('win');popupShowResult('win','Dealer Busts! +'+fmt(bet));}else if(pv>dv){casinoState.balance+=bet*2;casinoState.totalWon+=bet;popupUpdateCredits('win');popupShowResult('win','You Win! +'+fmt(bet));}else if(dv>pv){casinoState.totalLost+=bet;popupUpdateCredits('lose');popupShowResult('lose','Dealer Wins -'+fmt(bet));}else{casinoState.balance+=bet;popupUpdateCredits();popupShowResult('push','PUSH');}saveCasino();pSetBtns(false);}}dd();}
    pDeal.addEventListener('click',pDealRound);pHit.addEventListener('click',pHitFn);pStand.addEventListener('click',pStandFn);pDbl.addEventListener('click',()=>{const extra=Math.min(casinoState.currentBet,casinoState.balance);if(extra<=0)return;casinoState.balance-=extra;casinoState.currentBet+=extra;popupUpdateCredits();pHitFn();if(!pHit.disabled)pStandFn();});
  }

  // ── POPUP CRASH ──
  let popupCrashLastVal=null;
  function buildPopupCrash(wrap){
    const lastHtml=popupCrashLastVal!==null?`<div class="xh-crash-last">Last: <span class="cl-val ${popupCrashLastVal<1.5?'cl-low':popupCrashLastVal<3?'cl-mid':'cl-high'}" id="_xhp_crash_last_val">${popupCrashLastVal.toFixed(2)}x</span></div>`:`<div class="xh-crash-last" style="display:none" id="_xhp_crash_last"></div>`;
    wrap.innerHTML=`
      <div class="xh-crash-display">
        <div class="xh-crash-label" id="_xhp_crash_lbl">Place bet &amp; launch</div>
        <div class="xh-crash-mult" id="_xhp_crash_mult">1.00x</div>
        ${lastHtml}
      </div>
      <div class="xh-btn-row">
        <button class="xh-btn xh-btn-deal" id="_xhp_crash_launch">🚀 LAUNCH</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_crash_cash" disabled>💰 CASHOUT</button>
      </div>`;
    let cs2={running:false,cashedOut:false,mult:1,target:1,interval:null};
    const mEl=$('_xhp_crash_mult'),lEl=$('_xhp_crash_lbl'),laEl=$('_xhp_crash_launch'),caEl=$('_xhp_crash_cash');
    function updateLastBadge(val){
      popupCrashLastVal=val;
      let el2=wrap.querySelector('.xh-crash-last');
      if(!el2){el2=document.createElement('div');el2.className='xh-crash-last';mEl.parentElement.appendChild(el2);}
      el2.style.display='';
      el2.innerHTML='Last: <span class="cl-val '+(val<1.5?'cl-low':val<3?'cl-mid':'cl-high')+'">'+val.toFixed(2)+'x</span>';
    }
    function launch(){if(cs2.running)return;const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}casinoState.balance-=bet;casinoState.currentBet=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';const u=Math.random();cs2.target=u<0.33?1+Math.random()*0.5:u<0.66?1.5+Math.random()*2:3+Math.random()*7;cs2={running:true,cashedOut:false,mult:1,target:cs2.target,interval:null};laEl.disabled=true;caEl.disabled=false;lEl.textContent='Flying…';mEl.className='xh-crash-mult';let tick=0;cs2.interval=setInterval(()=>{if(!cs2.running)return;tick++;cs2.mult=Math.round((1+(Math.pow(1.06,tick*0.4)-1))*100)/100;mEl.textContent=cs2.mult.toFixed(2)+'x';if(cs2.mult>=2)mEl.className='xh-crash-mult danger';if(cs2.mult>=cs2.target){clearInterval(cs2.interval);cs2.running=false;mEl.className='xh-crash-mult crashed';mEl.textContent='💥 CRASHED @ '+cs2.target.toFixed(2)+'x';lEl.textContent='Crashed!';caEl.disabled=true;laEl.disabled=false;updateLastBadge(cs2.target);if(!cs2.cashedOut){casinoState.totalLost+=bet;popupShowResult('lose','CRASHED! -'+fmt(bet));popupUpdateCredits('lose');}}},120);}
    function cashout(){if(!cs2.running||cs2.cashedOut)return;cs2.cashedOut=true;const bet=casinoState.currentBet,win=Math.floor(bet*cs2.mult);casinoState.balance+=win;casinoState.totalWon+=win-bet;popupShowResult('win','Cashed @ '+cs2.mult.toFixed(2)+'x! +'+fmt(win));popupUpdateCredits('win');caEl.disabled=true;}
    laEl.addEventListener('click',launch);caEl.addEventListener('click',cashout);
  }

  // ── POPUP MINES (new 5x5 grid game) ──
  function buildPopupMines(wrap){
    wrap.innerHTML=`
      <div class="xh-mines-info">
        <span class="xh-cross-risk" id="_xhp_mines_lbl">Mines: 3</span>
        <span class="xh-cross-mult" id="_xhp_mines_mult">1.00x</span>
      </div>
      <div class="xh-mines-grid" id="_xhp_mines_grid"></div>
      <div class="xh-btn-row" style="margin-bottom:9px;">
        <button class="xh-btn xh-btn-deal" id="_xhp_mines_start">💣 START</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_mines_cash" disabled>💰 CASHOUT</button>
      </div>
      <div style="display:flex;align-items:center;gap:9px;">
        <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Mines</span>
        <select id="_xhp_mines_count" style="flex:1;background:rgba(0,0,0,0.4);border:1px solid rgba(139,92,246,0.2);border-radius:7px;color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:11px;padding:5px 9px;outline:none;">
          <option value="1">1 mine</option>
          <option value="3" selected>3 mines</option>
          <option value="5">5 mines</option>
          <option value="10">10 mines</option>
          <option value="15">15 mines</option>
          <option value="20">20 mines</option>
          <option value="24">24 mines (extreme)</option>
        </select>
      </div>`;
    let mState={active:false,grid:[],revealed:0,bet:0,mineCount:3};
    const GRID_SIZE=25;
    function mMult(revealed,mines){const safe=GRID_SIZE-mines;if(revealed===0)return 1;let m=1;for(let i=0;i<revealed;i++)m*=(safe-i)/(GRID_SIZE-i)*1.07*(GRID_SIZE/(safe-i));return Math.round(Math.max(1,m)*100)/100;}
    function buildGrid(){
      const g=$('_xhp_mines_grid');if(!g)return;g.innerHTML='';
      for(let i=0;i<GRID_SIZE;i++){
        const c=document.createElement('div');c.className='xh-mine-cell';c.textContent='💎';
        if(mState.active){c.addEventListener('click',()=>revealCell(i,c));}
        else{c.style.opacity='0.4';}
        g.appendChild(c);
      }
    }
    function startMines(){
      const countEl=$('_xhp_mines_count');
      const count=parseInt(countEl?countEl.value:3)||3;
      const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;casinoState.currentBet=bet;popupUpdateCredits();
      $('_xh_popup_result').className='xh-result-banner hidden';
      mState={active:true,grid:Array(GRID_SIZE).fill('safe'),revealed:0,bet,mineCount:count};
      // Place mines
      const idxs=[...Array(GRID_SIZE).keys()];for(let i=0;i<count;i++){const r=Math.floor(Math.random()*idxs.length);mState.grid[idxs.splice(r,1)[0]]='mine';}
      const lbl=$('_xhp_mines_lbl');if(lbl)lbl.textContent='Mines: '+count;
      const mult=$('_xhp_mines_mult');if(mult)mult.textContent='1.00x';
      $('_xhp_mines_start').disabled=true;$('_xhp_mines_cash').disabled=false;
      buildGrid();
    }
    function revealCell(idx,cell){
      if(!mState.active||cell.classList.contains('revealed'))return;
      cell.classList.add('revealed');
      if(mState.grid[idx]==='mine'){
        cell.classList.add('revealed-bomb');cell.textContent='💥';mState.active=false;
        // reveal all mines
        document.querySelectorAll('.xh-mine-cell').forEach((c,i)=>{if(mState.grid[i]==='mine'&&!c.classList.contains('revealed-bomb')){c.classList.add('revealed','revealed-bomb');c.textContent='💣';}});
        casinoState.totalLost+=mState.bet;popupShowResult('lose','💥 BOOM! Lost '+fmt(mState.bet));popupUpdateCredits('lose');
        $('_xhp_mines_start').disabled=false;$('_xhp_mines_cash').disabled=true;
      }else{
        cell.classList.add('revealed-safe');cell.textContent='💎';mState.revealed++;
        const m=mMult(mState.revealed,mState.mineCount);mState.currentMult=m;
        const multEl=$('_xhp_mines_mult');if(multEl)multEl.textContent=m.toFixed(2)+'x';
        if(mState.revealed>=GRID_SIZE-mState.mineCount){cashoutMines();}
      }
    }
    function cashoutMines(){if(!mState.active||mState.revealed===0)return;mState.active=false;const win=Math.floor(mState.bet*(mState.currentMult||1));casinoState.balance+=win;casinoState.totalWon+=win-mState.bet;popupShowResult('win','💎 Cashed '+(mState.currentMult||1).toFixed(2)+'x! +'+fmt(win));popupUpdateCredits('win');$('_xhp_mines_start').disabled=false;$('_xhp_mines_cash').disabled=true;buildGrid();}
    $('_xhp_mines_start').addEventListener('click',startMines);
    $('_xhp_mines_cash').addEventListener('click',cashoutMines);
    buildGrid();
  }

  // ── POPUP TOWERS (renamed from chicken/mines) ──
  function buildPopupTowers(wrap){
    // Re-use CC logic but for popup
    const CC_RISKS2={easy:{tiles:2,bombs:1,label:'Easy'},medium:{tiles:3,bombs:1,label:'Medium'},hard:{tiles:3,bombs:2,label:'Hard'},insane:{tiles:4,bombs:3,label:'Insane'}};
    const CC_ROWS2=8;
    wrap.innerHTML=`
      <div class="xh-cross-info">
        <span class="xh-cross-risk" id="_xhp_cc_risk_lbl">Risk: Medium</span>
        <span class="xh-cross-mult" id="_xhp_cc_mult">1.00x</span>
      </div>
      <div class="xh-cross-road" id="_xhp_cc_road" style="padding-right:46px;"></div>
      <div class="xh-btn-row" style="margin-bottom:9px;">
        <button class="xh-btn xh-btn-deal" id="_xhp_cc_start">🗼 START</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_cc_cash" disabled>💰 CASHOUT</button>
      </div>
      <div style="display:flex;align-items:center;gap:9px;">
        <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Risk</span>
        <select id="_xhp_cc_risk" style="flex:1;background:rgba(0,0,0,0.4);border:1px solid rgba(139,92,246,0.2);border-radius:7px;color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:11px;padding:5px 9px;outline:none;">
          <option value="easy">Easy (2 tiles, 1 bomb)</option>
          <option value="medium" selected>Medium (3 tiles, 1 bomb)</option>
          <option value="hard">Hard (3 tiles, 2 bombs)</option>
          <option value="insane">Insane (4 tiles, 3 bombs)</option>
        </select>
      </div>`;
    let tState={active:false,row:0,bet:0,mult:1,rowData:[],risk:'medium'};
    function tRowMult(risk){const{tiles,bombs}=CC_RISKS2[risk];return Math.round(((tiles/(tiles-bombs))*0.97)*100)/100;}
    function tGenRow(risk){const{tiles,bombs}=CC_RISKS2[risk];const arr=Array(tiles).fill('safe');const idxs=[...Array(tiles).keys()];for(let i=0;i<bombs;i++){const r=Math.floor(Math.random()*idxs.length);arr[idxs.splice(r,1)[0]]='bomb';}return arr;}
    function tBuildRoad(activeRow){
      const road=$('_xhp_cc_road');if(!road)return;road.innerHTML='';
      const risk=tState.risk,{tiles}=CC_RISKS2[risk],rowMult=tRowMult(risk);
      for(let r=CC_ROWS2-1;r>=0;r--){
        const rowEl=document.createElement('div');rowEl.className='xh-cross-row';rowEl.style.gridTemplateColumns='repeat('+tiles+',1fr)';rowEl.dataset.row=r;
        const accumulated=Math.round(Math.pow(rowMult,r+1)*100)/100;
        const multLabel=document.createElement('div');multLabel.className='xh-cross-row-mult';multLabel.textContent=accumulated.toFixed(2)+'x';
        if(r<activeRow){rowEl.classList.add('passed-row');const data=tState.rowData[r];data.forEach(type=>{const tile=document.createElement('div');tile.className='xh-cross-tile xh-cross-tile-done '+(type==='bomb'?'hit':'safe');tile.textContent=type==='bomb'?'💥':'🌿';rowEl.appendChild(tile);});}
        else if(r===activeRow&&tState.active){rowEl.classList.add('active-row');for(let t2=0;t2<tiles;t2++){const tile=document.createElement('div');tile.className='xh-cross-tile';tile.textContent='🌿';tile.addEventListener('click',()=>tPickTile(r,t2));rowEl.appendChild(tile);}}
        else{for(let t2=0;t2<tiles;t2++){const tile=document.createElement('div');tile.className='xh-cross-tile xh-cross-tile-done';tile.textContent='🌿';rowEl.appendChild(tile);}}
        rowEl.appendChild(multLabel);road.appendChild(rowEl);
      }
    }
    function tPickTile(row,tileIdx){
      if(!tState.active||row!==tState.row)return;
      const data=tState.rowData[row],result=data[tileIdx];
      const rowEl=$('_xhp_cc_road').querySelector('[data-row="'+row+'"]');
      const tiles=rowEl.querySelectorAll('.xh-cross-tile');
      data.forEach((type,i)=>{tiles[i].className='xh-cross-tile xh-cross-tile-done '+(type==='bomb'?'hit':'safe');tiles[i].textContent=type==='bomb'?'💥':'🌿';});
      if(result==='bomb'){tState.active=false;casinoState.totalLost+=tState.bet;popupShowResult('lose','💥 Hit a bomb! -'+fmt(tState.bet));popupUpdateCredits('lose');$('_xhp_cc_start').disabled=false;$('_xhp_cc_cash').disabled=true;}
      else{tState.row++;const rm=tRowMult(tState.risk);tState.mult=Math.round(Math.pow(rm,tState.row)*100)/100;$('_xhp_cc_mult').textContent=tState.mult.toFixed(2)+'x';if(tState.row>=CC_ROWS2)tCashout();else tBuildRoad(tState.row);}
    }
    function tCashout(){if(!tState.active)return;tState.active=false;const win=Math.floor(tState.bet*tState.mult);casinoState.balance+=win;casinoState.totalWon+=win-tState.bet;popupShowResult('win','🗼 Safe! '+tState.mult.toFixed(2)+'x → +'+fmt(win));popupUpdateCredits('win');tBuildRoad(-1);$('_xhp_cc_start').disabled=false;$('_xhp_cc_cash').disabled=true;}
    function startTowers(){
      const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;casinoState.currentBet=bet;popupUpdateCredits();
      $('_xh_popup_result').className='xh-result-banner hidden';
      const risk=$('_xhp_cc_risk').value;
      tState={active:true,row:0,bet,mult:1,risk,rowData:Array.from({length:CC_ROWS2},()=>tGenRow(risk))};
      $('_xhp_cc_mult').textContent='1.00x';$('_xhp_cc_risk_lbl').textContent='Risk: '+CC_RISKS2[risk].label;
      tBuildRoad(0);$('_xhp_cc_start').disabled=true;$('_xhp_cc_cash').disabled=false;
    }
    $('_xhp_cc_start').addEventListener('click',startTowers);$('_xhp_cc_cash').addEventListener('click',tCashout);tBuildRoad(-1);
  }

  // ── POPUP HI/LO ──
  function buildPopupHilo(wrap){
    wrap.innerHTML=`
      <div class="xh-hl-display">
        <div class="xh-hl-card black" id="_xhp_hl_card"><span class="xh-card-rank">?</span><span class="xh-card-suit">•</span></div>
        <div class="xh-hl-streak" id="_xhp_hl_streak">Streak: 0 &nbsp;|&nbsp; <span class="xh-hl-mult">1.00x</span></div>
      </div>
      <div class="xh-hl-btns">
        <button class="xh-btn xh-suit-btn higher" id="_xhp_hl_higher" disabled>▲ HIGHER</button>
        <button class="xh-btn xh-suit-btn lower" id="_xhp_hl_lower" disabled>▼ LOWER</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_hl_cash" disabled>💰 CASH</button>
      </div>
      <div class="xh-btn-row"><button class="xh-btn xh-btn-deal" id="_xhp_hl_start">🃏 DEAL</button></div>`;
    let hs={active:false,card:null,streak:0,mult:1,bet:0};
    function hDraw(){return{rank:RANKS[Math.floor(Math.random()*13)],suit:SUITS[Math.floor(Math.random()*4)]};}
    function hNumVal(c){if(c.rank==='A')return 1;if(c.rank==='J')return 11;if(c.rank==='Q')return 12;if(c.rank==='K')return 13;return parseInt(c.rank);}
    function hRenderCard(card){const e=$('_xhp_hl_card');e.className='xh-hl-card '+(RED_SUITS.has(card.suit)?'red':'black');e.innerHTML='<span class="xh-card-rank">'+card.rank+'</span><span class="xh-card-suit">'+card.suit+'</span>';}
    function hSetBtns(on){$('_xhp_hl_higher').disabled=!on;$('_xhp_hl_lower').disabled=!on;$('_xhp_hl_cash').disabled=!on||hs.streak===0;$('_xhp_hl_start').disabled=on;}
    function startHl(){const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}casinoState.balance-=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';hs={active:true,card:hDraw(),streak:0,mult:1,bet};hRenderCard(hs.card);$('_xhp_hl_streak').innerHTML='Streak: 0 &nbsp;|&nbsp; <span class="xh-hl-mult">1.00x</span>';hSetBtns(true);}
    function hGuess(higher){if(!hs.active)return;const next=hDraw(),curVal=hNumVal(hs.card),nextVal=hNumVal(next),correct=higher?nextVal>curVal:nextVal<curVal;if(nextVal===curVal||!correct){hRenderCard(next);hs.active=false;casinoState.totalLost+=hs.bet;popupShowResult('lose','Wrong! -'+fmt(hs.bet));popupUpdateCredits('lose');hSetBtns(false);}else{hs.streak++;hs.mult=Math.round(hs.mult*1.5*100)/100;hs.card=next;hRenderCard(next);$('_xhp_hl_streak').innerHTML='Streak: '+hs.streak+' &nbsp;|&nbsp; <span class="xh-hl-mult">'+hs.mult.toFixed(2)+'x</span>';$('_xhp_hl_cash').disabled=false;}}
    function hCashout(){if(!hs.active||hs.streak===0)return;hs.active=false;const win=Math.floor(hs.bet*hs.mult);casinoState.balance+=win;casinoState.totalWon+=win-hs.bet;popupShowResult('win',hs.mult.toFixed(2)+'x! +'+fmt(win));popupUpdateCredits('win');hSetBtns(false);}
    $('_xhp_hl_start').addEventListener('click',startHl);$('_xhp_hl_higher').addEventListener('click',()=>hGuess(true));$('_xhp_hl_lower').addEventListener('click',()=>hGuess(false));$('_xhp_hl_cash').addEventListener('click',hCashout);
  }

  // ── POPUP SUIT ──
  function buildPopupSuit(wrap){
    wrap.innerHTML=`
      <div class="xh-suit-display">
        <div class="xh-suit-phase" id="_xhp_suit_phase">Deal to start</div>
        <div class="xh-suit-cards" id="_xhp_suit_cards"><div class="xh-hl-card black"><span class="xh-card-rank">?</span><span class="xh-card-suit">•</span></div></div>
        <div class="xh-suit-mult" id="_xhp_suit_mult">Pot: 0</div>
      </div>
      <div class="xh-suit-btns" id="_xhp_suit_btns"></div>
      <div class="xh-btn-row">
        <button class="xh-btn xh-btn-deal" id="_xhp_suit_deal">🃏 DEAL</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_suit_collect" disabled>💰 COLLECT</button>
      </div>`;
    let ss={phase:0,cards:[],pot:0,bet:0,active:false};
    function sDraw(){return{rank:RANKS[Math.floor(Math.random()*13)],suit:SUITS[Math.floor(Math.random()*4)]};}
    function sNumVal(c){if(c.rank==='A')return 1;if(c.rank==='J')return 11;if(c.rank==='Q')return 12;if(c.rank==='K')return 13;return parseInt(c.rank);}
    function sRenderCards(){const el2=$('_xhp_suit_cards');el2.innerHTML='';ss.cards.forEach(c=>{const d=document.createElement('div');d.className='xh-hl-card '+(RED_SUITS.has(c.suit)?'red':'black');d.innerHTML='<span class="xh-card-rank">'+c.rank+'</span><span class="xh-card-suit">'+c.suit+'</span>';el2.appendChild(d);});}
    function sSetBtns(btns){const el2=$('_xhp_suit_btns');el2.innerHTML='';el2.classList.toggle('four-col',btns.length===4);btns.forEach(b=>{const btn=document.createElement('button');btn.className='xh-suit-btn '+b.cls;btn.textContent=b.label;btn.addEventListener('click',b.action);el2.appendChild(btn);});}
    function startSuit(){const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}casinoState.balance-=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';const first=sDraw();ss={phase:1,cards:[first],pot:bet,bet,active:true};sRenderCards();$('_xhp_suit_phase').textContent='Phase 1 — Higher or Lower?';$('_xhp_suit_mult').textContent='Pot: '+fmt(ss.pot);$('_xhp_suit_deal').disabled=true;$('_xhp_suit_collect').disabled=false;sSetBtns([{label:'▲ Higher',cls:'higher',action:()=>sGuess('higher')},{label:'▼ Lower',cls:'lower',action:()=>sGuess('lower')}]);}
    function sLose(){ss.active=false;casinoState.totalLost+=ss.bet;popupShowResult('lose','Wrong! -'+fmt(ss.bet));popupUpdateCredits('lose');$('_xhp_suit_phase').textContent='Better luck!';$('_xhp_suit_btns').innerHTML='';$('_xhp_suit_deal').disabled=false;$('_xhp_suit_collect').disabled=true;}
    function sGuess(choice){if(!ss.active)return;const next=sDraw();ss.cards.push(next);sRenderCards();const prev=ss.cards[ss.cards.length-2],pv=sNumVal(prev),nv=sNumVal(next);if(ss.phase===1){const correct=(choice==='higher'&&nv>pv)||(choice==='lower'&&nv<pv);if(!correct||nv===pv){sLose();return;}ss.pot=Math.floor(ss.pot*1.8);ss.phase=2;$('_xhp_suit_phase').textContent='Phase 2 — Inside or Outside?';$('_xhp_suit_mult').textContent='Pot: '+fmt(ss.pot);sSetBtns([{label:'Inside',cls:'inside',action:()=>sGuess('inside')},{label:'Outside',cls:'outside',action:()=>sGuess('outside')}]);}else if(ss.phase===2){const c1=sNumVal(ss.cards[ss.cards.length-3]),c2=sNumVal(ss.cards[ss.cards.length-2]);const lo=Math.min(c1,c2),hi=Math.max(c1,c2),inside=nv>lo&&nv<hi;const correct=(choice==='inside'&&inside)||(choice==='outside'&&!inside);if(!correct||nv===lo||nv===hi){sLose();return;}ss.pot=Math.floor(ss.pot*2.5);ss.phase=3;$('_xhp_suit_phase').textContent='Phase 3 — Pick the Suit!';$('_xhp_suit_mult').textContent='Pot: '+fmt(ss.pot);sSetBtns([{label:'♠ Spades',cls:'spades',action:()=>sGuess('♠')},{label:'♥ Hearts',cls:'hearts',action:()=>sGuess('♥')},{label:'♦ Diamonds',cls:'diamonds',action:()=>sGuess('♦')},{label:'♣ Clubs',cls:'clubs',action:()=>sGuess('♣')}]);}else if(ss.phase===3){if(next.suit!==choice){sLose();return;}ss.pot=Math.floor(ss.pot*4);ss.active=false;casinoState.balance+=ss.pot;casinoState.totalWon+=ss.pot-ss.bet;popupShowResult('win','🎉 ALL PHASES! +'+fmt(ss.pot));popupUpdateCredits('win');$('_xhp_suit_phase').textContent='You won all phases!';$('_xhp_suit_mult').textContent='Pot: '+fmt(ss.pot);$('_xhp_suit_btns').innerHTML='';$('_xhp_suit_deal').disabled=false;$('_xhp_suit_collect').disabled=true;}}
    function sCollect(){if(!ss.active)return;ss.active=false;casinoState.balance+=ss.pot;casinoState.totalWon+=ss.pot-ss.bet;popupShowResult('win','Collected +'+fmt(ss.pot)+'!');popupUpdateCredits('win');$('_xhp_suit_btns').innerHTML='';$('_xhp_suit_deal').disabled=false;$('_xhp_suit_collect').disabled=true;}
    $('_xhp_suit_deal').addEventListener('click',startSuit);$('_xhp_suit_collect').addEventListener('click',sCollect);
  }

  // ── POPUP SLOTS ──
  function buildPopupSlots(wrap){
    wrap.innerHTML=`
      <div class="xh-slots-display">
        <div class="xh-slots-reels">
          <div class="xh-reel" id="_xhp_reel0">🎰</div>
          <div class="xh-reel" id="_xhp_reel1">🎰</div>
          <div class="xh-reel" id="_xhp_reel2">🎰</div>
        </div>
        <div class="xh-slots-paytable">777 = 50x &nbsp;|&nbsp; 💎💎💎 = 20x &nbsp;|&nbsp; ⭐⭐⭐ = 10x<br>🍒🍒🍒 = 5x &nbsp;|&nbsp; Any 2 match = 1.5x</div>
      </div>
      <div class="xh-btn-row"><button class="xh-btn xh-btn-deal" id="_xhp_slots_spin">🎰 SPIN</button></div>`;
    let spinning=false;
    $('_xhp_slots_spin').addEventListener('click',()=>{
      if(spinning)return;const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';spinning=true;$('_xhp_slots_spin').disabled=true;
      const reels=[0,1,2].map(i=>$('_xhp_reel'+i));reels.forEach(r=>r.classList.add('spinning'));
      const results=[weightedRandSym(),weightedRandSym(),weightedRandSym()];
      reels.forEach((reel,i)=>{let fi=setInterval(()=>{reel.textContent=SLOT_SYMS[Math.floor(Math.random()*SLOT_SYMS.length)];},80);setTimeout(()=>{clearInterval(fi);reel.classList.remove('spinning');reel.classList.add('landed');reel.textContent=results[i];setTimeout(()=>reel.classList.remove('landed'),300);if(i===2){setTimeout(()=>{spinning=false;$('_xhp_slots_spin').disabled=false;const key=results.join('');let mult=0;if(SLOT_PAYS[key])mult=SLOT_PAYS[key];else if(results[0]===results[1]||results[1]===results[2]||results[0]===results[2])mult=1.5;if(mult>0){const win=Math.floor(bet*mult);casinoState.balance+=win;casinoState.totalWon+=win-bet;popupShowResult('win',mult>=20?'🎉 JACKPOT! +'+fmt(win):'WIN '+mult+'x! +'+fmt(win));popupUpdateCredits('win');}else{casinoState.totalLost+=bet;popupShowResult('lose','No match. -'+fmt(bet));popupUpdateCredits('lose');}},200);}},600+i*400);});
    });
  }

  // ── POPUP CHICKEN CROSS ──
  function buildPopupChickCross(wrap){
    const CK_CONFIGS2={easy:{lanes:5,bombs:1,label:'Easy'},medium:{lanes:5,bombs:2,label:'Medium'},hard:{lanes:4,bombs:2,label:'Hard'},insane:{lanes:4,bombs:3,label:'Insane'}};
    const CK_STEPS2=5;
    function ck2StepMult(step,risk){const{lanes,bombs}=CK_CONFIGS2[risk];return Math.round(Math.pow(1/((lanes-bombs)/lanes)*0.97,step)*100)/100;}
    let ck2State={active:false,step:0,bet:0,mult:1,risk:'easy',colData:[]};
    function ck2GenCol(risk){const{lanes,bombs}=CK_CONFIGS2[risk];const col=Array(lanes).fill('safe');const idxs=[...Array(lanes).keys()];for(let i=0;i<bombs;i++){const r=Math.floor(Math.random()*idxs.length);col[idxs.splice(r,1)[0]]='bomb';}return col;}
    wrap.innerHTML=`
      <div class="xh-ck-header">
        <span class="xh-cross-risk" id="_xhp_ck_risk_lbl">Risk: Easy</span>
        <span class="xh-cross-mult" id="_xhp_ck_mult">1.00x</span>
      </div>
      <div class="xh-ck-arena" id="_xhp_ck_arena"></div>
      <div class="xh-btn-row" style="margin-bottom:9px;">
        <button class="xh-btn xh-btn-deal" id="_xhp_ck_start">🐔 CROSS</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_ck_cash" disabled>💰 CASHOUT</button>
      </div>
      <div style="display:flex;align-items:center;gap:9px;">
        <span style="font-size:10px;color:rgba(167,139,250,0.4);letter-spacing:0.12em;text-transform:uppercase;">Risk</span>
        <select id="_xhp_ck_risk" style="flex:1;background:rgba(0,0,0,0.4);border:1px solid rgba(139,92,246,0.2);border-radius:7px;color:#a78bfa;font-family:'JetBrains Mono',monospace;font-size:11px;padding:5px 9px;outline:none;">
          <option value="easy" selected>Easy</option><option value="medium">Medium</option><option value="hard">Hard</option><option value="insane">Insane</option>
        </select>
      </div>`;
    function ck2BuildArena(){
      const arena=$('_xhp_ck_arena');if(!arena)return;arena.innerHTML='';
      const risk=$('_xhp_ck_risk')?$('_xhp_ck_risk').value:'easy';
      const road=document.createElement('div');road.className='xh-ck-road';
      const chick=document.createElement('div');chick.className='xh-ck-chicken';chick.id='_xhp_ck_chick';chick.textContent='🐔';road.appendChild(chick);
      const lanesWrap=document.createElement('div');lanesWrap.className='xh-ck-lanes';
      for(let s=0;s<CK_STEPS2;s++){
        if(s>0){const div=document.createElement('div');div.className='xh-ck-divider';lanesWrap.appendChild(div);}
        const lane=document.createElement('div');lane.className='xh-ck-lane';lane.dataset.step=s;
        const coin=document.createElement('div');coin.id='_xhp_ck_coin_'+s;
        const m=ck2StepMult(s+1,risk);coin.textContent=m.toFixed(2)+'x';
        if(s<ck2State.step){coin.className='xh-ck-coin coin-passed';coin.textContent='✓';}
        else if(s===ck2State.step&&ck2State.active){coin.className='xh-ck-coin active-coin';lane.addEventListener('click',()=>ck2Pick(s));}
        else{coin.className='xh-ck-coin';}
        lane.appendChild(coin);lanesWrap.appendChild(lane);
      }
      road.appendChild(lanesWrap);arena.appendChild(road);
    }
    function ck2Pick(step){
      if(!ck2State.active||step!==ck2State.step)return;
      const col=ck2State.colData[step],pick=Math.floor(Math.random()*col.length),result=col[pick];
      const coin=$('_xhp_ck_coin_'+step),chick=$('_xhp_ck_chick');
      if(result==='bomb'){coin.className='xh-ck-coin coin-bomb';coin.textContent='💥';ck2State.active=false;casinoState.totalLost+=ck2State.bet;popupShowResult('lose','🚗 Squashed! -'+fmt(ck2State.bet));popupUpdateCredits('lose');$('_xhp_ck_start').disabled=false;$('_xhp_ck_cash').disabled=true;const lane=$('_xhp_ck_arena').querySelector('[data-step="'+step+'"]');if(lane)lane.classList.add('ck-done');}
      else{coin.className='xh-ck-coin coin-safe';coin.textContent='✓';if(chick){chick.classList.remove('hop');void chick.offsetWidth;chick.classList.add('hop');}ck2State.step++;const nm=ck2StepMult(ck2State.step,ck2State.risk);ck2State.mult=nm;$('_xhp_ck_mult').textContent=nm.toFixed(2)+'x';if(ck2State.step>=CK_STEPS2){ck2Cashout();}else{const lane=$('_xhp_ck_arena').querySelector('[data-step="'+step+'"]');if(lane)lane.classList.add('ck-done');const nc=$('_xhp_ck_coin_'+ck2State.step);if(nc){nc.className='xh-ck-coin active-coin';const nl=$('_xhp_ck_arena').querySelector('[data-step="'+ck2State.step+'"]');if(nl){nl.classList.remove('ck-done');nl.addEventListener('click',()=>ck2Pick(ck2State.step));}}}}
    }
    function ck2Cashout(){if(!ck2State.active)return;ck2State.active=false;const win=Math.floor(ck2State.bet*ck2State.mult);casinoState.balance+=win;casinoState.totalWon+=win-ck2State.bet;popupShowResult('win','🐔 Crossed! '+ck2State.mult.toFixed(2)+'x → +'+fmt(win));popupUpdateCredits('win');$('_xhp_ck_start').disabled=false;$('_xhp_ck_cash').disabled=true;}
    function startCK2(){const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}casinoState.balance-=bet;casinoState.currentBet=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';const risk=$('_xhp_ck_risk').value;ck2State={active:true,step:0,bet,mult:1,risk,colData:Array.from({length:CK_STEPS2},()=>ck2GenCol(risk))};$('_xhp_ck_mult').textContent='1.00x';$('_xhp_ck_risk_lbl').textContent='Risk: '+CK_CONFIGS2[risk].label;ck2BuildArena();$('_xhp_ck_start').disabled=true;$('_xhp_ck_cash').disabled=false;}
    $('_xhp_ck_risk').addEventListener('change',()=>{$('_xhp_ck_risk_lbl').textContent='Risk: '+CK_CONFIGS2[$('_xhp_ck_risk').value].label;if(!ck2State.active)ck2BuildArena();});
    $('_xhp_ck_start').addEventListener('click',startCK2);$('_xhp_ck_cash').addEventListener('click',ck2Cashout);ck2BuildArena();
  }

  // ── POPUP PLINKO ──
  function buildPopupPlinko(wrap){
    const PLINKO_MULTS=[0.3,0.5,1,2,5,2,1,0.5,0.3];
    wrap.innerHTML=`
      <div class="xh-plinko-wrap">
        <canvas id="_xhp_plinko_canvas" width="280" height="200" style="width:100%;border-radius:8px;background:rgba(0,0,0,0.3);border:1px solid rgba(139,92,246,0.12);display:block;"></canvas>
      </div>
      <div class="xh-plinko-mult-row" id="_xhp_plinko_mults"></div>
      <div class="xh-btn-row"><button class="xh-btn xh-btn-deal" id="_xhp_plinko_drop">🔮 DROP BALL</button></div>`;
    const mRow=$('_xhp_plinko_mults');
    PLINKO_MULTS.forEach((m,i)=>{const d=document.createElement('div');d.className='xh-plinko-slot';d.id='_xhp_pslot_'+i;d.textContent=m+'x';mRow.appendChild(d);});
    const canvas=$('_xhp_plinko_canvas');const ctx=canvas.getContext('2d');
    const W=280,H=200,ROWS=7,PINS_PER_ROW=9;
    function drawBoard(ballX,ballY,done,slotIdx){
      ctx.clearRect(0,0,W,H);
      ctx.fillStyle='rgba(139,92,246,0.06)';ctx.fillRect(0,0,W,H);
      // Draw pins
      for(let r=0;r<ROWS;r++){
        const pinsInRow=r+3;const yp=30+r*(H-60)/ROWS;const xStart=(W-(pinsInRow-1)*28)/2;
        for(let p=0;p<pinsInRow;p++){ctx.beginPath();ctx.arc(xStart+p*28,yp,4,0,Math.PI*2);ctx.fillStyle='rgba(167,139,250,0.6)';ctx.fill();}
      }
      // Draw ball
      if(ballX!==null){ctx.beginPath();ctx.arc(ballX,ballY,7,0,Math.PI*2);const g=ctx.createRadialGradient(ballX-2,ballY-2,1,ballX,ballY,7);g.addColorStop(0,'#fbbf24');g.addColorStop(1,'#f59e0b');ctx.fillStyle=g;ctx.fill();}
    }
    let dropping=false;
    function dropBall(){
      if(dropping)return;
      const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';
      dropping=true;$('_xhp_plinko_drop').disabled=true;
      // Simulate ball path
      let bx=W/2,by=15,vx=0,vy=0;const slot=Math.floor(Math.random()*PLINKO_MULTS.length);
      const targetX=((W-(PLINKO_MULTS.length-1)*28)/2)+slot*28;
      let frame=0;const totalFrames=60;
      function animate(){
        const t=frame/totalFrames;bx=W/2+(targetX-W/2)*t*(1+0.3*Math.sin(t*Math.PI*3));by=15+t*(H-45);drawBoard(bx,by,t>=1,slot);frame++;
        if(frame<=totalFrames){requestAnimationFrame(animate);}else{
          drawBoard(targetX,H-45,true,slot);
          PLINKO_MULTS.forEach((_,i)=>{const el2=$('_xhp_pslot_'+i);if(el2)el2.classList.toggle('hit',i===slot);});
          const mult=PLINKO_MULTS[slot];const win=Math.floor(bet*mult);
          if(win>bet){casinoState.balance+=win;casinoState.totalWon+=win-bet;popupShowResult('win',mult+'x! +'+fmt(win));popupUpdateCredits('win');}
          else{const lost=bet-win;casinoState.balance+=win;if(lost>0)casinoState.totalLost+=lost;else casinoState.totalWon+=Math.abs(lost);popupShowResult(win===0?'lose':'lose',mult+'x — '+fmt(win)+' back');popupUpdateCredits(win===0?'lose':'lose');}
          dropping=false;$('_xhp_plinko_drop').disabled=false;
          setTimeout(()=>{PLINKO_MULTS.forEach((_,i)=>{const el2=$('_xhp_pslot_'+i);if(el2)el2.classList.remove('hit');});},1200);
        }
      }
      drawBoard(bx,by,false,-1);animate();
    }
    drawBoard(W/2,15,false,-1);
    $('_xhp_plinko_drop').addEventListener('click',dropBall);
  }

  // ── POPUP DICE ──
  function buildPopupDice(wrap){
    wrap.innerHTML=`
      <div class="xh-dice-display">
        <div class="xh-dice-target"><span class="xh-dice-lbl">TARGET</span><span class="xh-dice-val" id="_xhp_dice_target">50</span></div>
        <div class="xh-dice-result" id="_xhp_dice_result">—</div>
        <div class="xh-dice-target"><span class="xh-dice-lbl">MULT</span><span class="xh-dice-val" id="_xhp_dice_mult">1.98x</span></div>
      </div>
      <div class="xh-dice-slider-wrap"><input class="xh-range" type="range" id="_xhp_dice_slider" min="2" max="98" value="50" step="1"></div>
      <div class="xh-dice-mode">
        <button class="xh-btn xh-btn-stand" id="_xhp_dice_under" style="flex:1">ROLL UNDER</button>
        <button class="xh-btn xh-btn-hit" id="_xhp_dice_over" style="flex:1">ROLL OVER</button>
      </div>`;
    function updateDiceMult(){const t=parseInt($('_xhp_dice_slider').value);$('_xhp_dice_target').textContent=t;const underChance=t/100,overChance=(100-t)/100;const multU=Math.round((0.99/underChance)*100)/100,multO=Math.round((0.99/overChance)*100)/100;$('_xhp_dice_mult').textContent='Under: '+multU.toFixed(2)+'x / Over: '+multO.toFixed(2)+'x';}
    $('_xhp_dice_slider').addEventListener('input',updateDiceMult);updateDiceMult();
    function rollDice(under){
      const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;popupUpdateCredits();$('_xh_popup_result').className='xh-result-banner hidden';
      const target=parseInt($('_xhp_dice_slider').value);const roll=Math.floor(Math.random()*100)+1;
      const rEl=$('_xhp_dice_result');rEl.textContent=roll;
      const won=under?roll<target:roll>target;
      const chance=under?target/100:(100-target)/100;const mult=Math.round((0.99/chance)*100)/100;
      if(won){const win=Math.floor(bet*mult);casinoState.balance+=win;casinoState.totalWon+=win-bet;popupShowResult('win',(under?'Under ':'Over ')+roll+'! '+mult.toFixed(2)+'x +'+fmt(win));popupUpdateCredits('win');}
      else{casinoState.totalLost+=bet;popupShowResult('lose',(under?'Over ':'Under ')+roll+' — Lost '+fmt(bet));popupUpdateCredits('lose');}
    }
    $('_xhp_dice_under').addEventListener('click',()=>rollDice(true));
    $('_xhp_dice_over').addEventListener('click',()=>rollDice(false));
  }

  // ── POPUP CASE BATTLES ──
  function buildPopupCaseBattle(wrap){
    const CB_CASES2=[
      {id:'basic',name:'Basic',icon:'📦',cost:500,items:[
        {emoji:'🪨',val:100,weight:40},{emoji:'🔑',val:500,weight:25},{emoji:'💿',val:1000,weight:18},
        {emoji:'💰',val:2500,weight:10},{emoji:'💎',val:5000,weight:5},{emoji:'👑',val:10000,weight:2}
      ]},
      {id:'fire',name:'Fire',icon:'🔥',cost:2000,items:[
        {emoji:'🌿',val:500,weight:35},{emoji:'🎯',val:2000,weight:25},{emoji:'⚡',val:4000,weight:18},
        {emoji:'🚀',val:8000,weight:12},{emoji:'💥',val:15000,weight:7},{emoji:'🌟',val:30000,weight:3}
      ]},
      {id:'galaxy',name:'Galaxy',icon:'🌌',cost:10000,items:[
        {emoji:'🪐',val:3000,weight:35},{emoji:'🌙',val:8000,weight:25},{emoji:'☄️',val:15000,weight:18},
        {emoji:'🌠',val:30000,weight:12},{emoji:'🔭',val:60000,weight:7},{emoji:'👽',val:120000,weight:3}
      ]},
      {id:'mega',name:'Mega',icon:'💎',cost:25000,items:[
        {emoji:'🥈',val:10000,weight:35},{emoji:'🥇',val:25000,weight:25},{emoji:'🏆',val:50000,weight:18},
        {emoji:'💎',val:100000,weight:12},{emoji:'🔮',val:200000,weight:7},{emoji:'⚜️',val:500000,weight:3}
      ]},
    ];
    const CB_ROUNDS2=4;
    let cbSt2={caseId:'basic',round:0,yourTotal:0,botTotal:0,done:false,yourItems:[],botItems:[]};
    function cbPick2(items){const tot=items.reduce((a,b)=>a+b.weight,0);let r=Math.random()*tot;for(const it of items){r-=it.weight;if(r<=0)return it;}return items[items.length-1];}
    function buildSetup(){
      wrap.innerHTML=`
        <div style="font-size:10px;color:rgba(167,139,250,0.45);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;">Pick a Case</div>
        <div class="xh-cb-select" id="_xhp_cb_sel"></div>
        <div class="xh-btn-row"><button class="xh-btn xh-btn-deal" id="_xhp_cb_start">⚔ BATTLE BOT</button></div>`;
      const sel=$('_xhp_cb_sel');
      CB_CASES2.forEach(c=>{
        const d=document.createElement('div');d.className='xh-cb-case-opt'+(cbSt2.caseId===c.id?' selected':'');
        d.innerHTML=`<span class="xh-cb-case-icon">${c.icon}</span><span class="xh-cb-case-name">${c.name}</span><span class="xh-cb-case-price">${fmt(c.cost)}</span>`;
        d.addEventListener('click',()=>{cbSt2.caseId=c.id;buildSetup();});
        sel.appendChild(d);
      });
      $('_xhp_cb_start').addEventListener('click',startBattle2);
    }
    function startBattle2(){
      const cs2=CB_CASES2.find(c=>c.id===cbSt2.caseId);
      const totalCost=cs2.cost*CB_ROUNDS2;
      if(totalCost>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=totalCost;casinoState.currentBet=totalCost;popupUpdateCredits();
      $('_xh_popup_result').className='xh-result-banner hidden';
      cbSt2={caseId:cbSt2.caseId,round:0,yourTotal:0,botTotal:0,done:false,yourItems:[],botItems:[]};
      wrap.innerHTML=`
        <div class="xh-cb-arena">
          <div class="xh-cb-vs">
            <div class="xh-cb-player">
              <div class="xh-cb-player-name">You</div>
              <div class="xh-cb-box-row" id="_xhp_cb_yboxes"></div>
            </div>
            <div class="xh-cb-divider"></div>
            <div class="xh-cb-vstext">VS</div>
            <div class="xh-cb-divider"></div>
            <div class="xh-cb-player">
              <div class="xh-cb-player-name">🤖 Bot</div>
              <div class="xh-cb-box-row" id="_xhp_cb_bboxes"></div>
            </div>
          </div>
          <div class="xh-cb-totals">
            <span class="xh-cb-total" id="_xhp_cb_ytot">You: 0</span>
            <span style="font-size:9px;color:rgba(167,139,250,0.3);">VALUE</span>
            <span class="xh-cb-total" id="_xhp_cb_btot">Bot: 0</span>
          </div>
        </div>
        <div class="xh-btn-row">
          <button class="xh-btn xh-btn-deal" id="_xhp_cb_open">📦 OPEN NEXT</button>
          <button class="xh-btn xh-btn-stand" id="_xhp_cb_reset" style="display:none">🔄 NEW BATTLE</button>
        </div>`;
      const yb=$('_xhp_cb_yboxes'),bb=$('_xhp_cb_bboxes');
      for(let i=0;i<CB_ROUNDS2;i++){
        const yb2=document.createElement('div');yb2.className='xh-cb-box';yb2.id='_xhp_cb_yb'+i;yb2.innerHTML=`${cs2.icon}<span class="cb-cost">${fmtShort(cs2.cost)}</span>`;yb.appendChild(yb2);
        const bb2=document.createElement('div');bb2.className='xh-cb-box';bb2.id='_xhp_cb_bb'+i;bb2.innerHTML=`${cs2.icon}<span class="cb-cost">${fmtShort(cs2.cost)}</span>`;bb.appendChild(bb2);
      }
      $('_xhp_cb_open').addEventListener('click',openNext2);
      $('_xhp_cb_reset').addEventListener('click',buildSetup);
    }
    function openNext2(){
      if(cbSt2.done)return;
      const cs2=CB_CASES2.find(c=>c.id===cbSt2.caseId);
      const r=cbSt2.round,yi=cbPick2(cs2.items),bi=cbPick2(cs2.items);
      cbSt2.yourTotal+=yi.val;cbSt2.botTotal+=bi.val;cbSt2.round++;
      const yb=$('_xhp_cb_yb'+r),bb=$('_xhp_cb_bb'+r);
      yb.textContent=yi.emoji;yb.classList.add('opened',yi.val>=cs2.cost?'cb-won':'cb-lost');
      bb.textContent=bi.emoji;bb.classList.add('opened',bi.val>=cs2.cost?'cb-won':'cb-lost');
      const yEl=$('_xhp_cb_ytot'),bEl=$('_xhp_cb_btot');
      yEl.textContent='You: '+fmt(cbSt2.yourTotal);bEl.textContent='Bot: '+fmt(cbSt2.botTotal);
      const diff=cbSt2.yourTotal-cbSt2.botTotal;
      yEl.className='xh-cb-total '+(diff>0?'winning':diff<0?'losing':'tied');
      bEl.className='xh-cb-total '+(diff<0?'winning':diff>0?'losing':'tied');
      if(cbSt2.round>=CB_ROUNDS2){
        cbSt2.done=true;$('_xhp_cb_open').disabled=true;$('_xhp_cb_reset').style.display='';
        const win=cbSt2.yourTotal>cbSt2.botTotal,tie=cbSt2.yourTotal===cbSt2.botTotal;
        if(tie){casinoState.balance+=casinoState.currentBet;popupShowResult('push','TIE — bet returned!');}
        else if(win){casinoState.balance+=casinoState.currentBet*2;casinoState.totalWon+=casinoState.currentBet;popupShowResult('win','⚔ You WIN the battle! +'+fmt(casinoState.currentBet));}
        else{casinoState.totalLost+=casinoState.currentBet;popupShowResult('lose','🤖 Bot wins! -'+fmt(casinoState.currentBet));}
        popupUpdateCredits(win?'win':tie?null:'lose');
      }
    }
    buildSetup();
  }

  // ── POPUP HORSE RACING ──
  function buildPopupHorseRace(wrap){
    const HORSES=[
      {name:'Thunder Bolt',emoji:'🐴',color:'#a78bfa',baseSpeed:0.85},
      {name:'Golden Flash',emoji:'🦄',color:'#fbbf24',baseSpeed:0.9},
      {name:'Dark Shadow',emoji:'🐎',color:'#6b7280',baseSpeed:0.82},
      {name:'Lucky Star',emoji:'🏇',color:'#34d399',baseSpeed:0.88},
      {name:'Iron Hooves',emoji:'🐴',color:'#f87171',baseSpeed:0.8},
      {name:'Silver Wind',emoji:'🦓',color:'#7dd3fc',baseSpeed:0.93},
    ];
    const EVENTS=[
      {name:'⛈ STORM',desc:'Slowest horses stumble! Bottom 3 speed −40%',apply:(speeds)=>speeds.map((s,i)=>{const sorted=[...speeds].sort((a,b)=>b-a);return sorted.indexOf(s)>=3?s*0.6:s;})},
      {name:'💨 TAILWIND',desc:'All horses speed up!',apply:(speeds)=>speeds.map(s=>s*1.3)},
      {name:'🌊 MUD TRACK',desc:'Heavy horses slow down −25%',apply:(speeds,idx)=>speeds.map((s,i)=>i%2===0?s*0.75:s)},
      {name:'⚡ LIGHTNING',desc:'Random horse gets a 2x burst!',apply:(speeds)=>{const r=Math.floor(Math.random()*speeds.length);return speeds.map((s,i)=>i===r?s*2:s);}},
    ];
    let raceState={running:false,finished:false,selected:-1,progress:[],speeds:[],interval:null,eventActive:false,bet:0};
    const odds=HORSES.map(h=>Math.round((1/h.baseSpeed)*10)/10);

    wrap.innerHTML=`
      <div class="xh-race-event-banner" id="_xhp_race_event">⛈ EVENT INCOMING</div>
      <div class="xh-race-track" id="_xhp_race_track"></div>
      <div class="xh-race-status" id="_xhp_race_status">Pick a horse and place your bet</div>
      <div class="xh-btn-row">
        <button class="xh-btn xh-btn-deal" id="_xhp_race_start">🏁 START RACE</button>
      </div>`;

    function buildTrack(){
      const track=document.getElementById('_xhp_race_track');
      track.innerHTML='';
      HORSES.forEach((h,i)=>{
        const lane=document.createElement('div');
        lane.className='xh-race-lane'+(raceState.selected===i?' selected':'')+(raceState.running?' disabled':'');
        lane.innerHTML=`<span class="xh-race-emoji${raceState.running?'':' idle'}" id="_xhp_re_${i}">${h.emoji}</span><span class="xh-race-horse-name">${h.name}</span><div class="xh-race-bar-wrap"><div class="xh-race-bar" id="_xhp_rb_${i}"></div></div><span class="xh-race-odds">${odds[i]}x</span>`;
        if(!raceState.running)lane.addEventListener('click',()=>{raceState.selected=i;buildTrack();});
        track.appendChild(lane);
      });
    }
    buildTrack();

    document.getElementById('_xhp_race_start').addEventListener('click',()=>{
      if(raceState.running)return;
      if(raceState.selected<0){popupShowResult('lose','Pick a horse first!');return;}
      const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;raceState.bet=bet;popupUpdateCredits();
      document.getElementById('_xhp_race_start').disabled=true;
      document.getElementById('_xhp_race_status').textContent='🏁 And they\'re off!';
      document.getElementById('_xhp_race_event').style.display='none';
      document.getElementById('_xhp_race_event').classList.remove('active');
      raceState.progress=HORSES.map(()=>0);
      raceState.speeds=HORSES.map(h=>h.baseSpeed*(0.85+Math.random()*0.3));
      raceState.running=true;raceState.finished=false;raceState.eventActive=false;
      buildTrack();
      let tick=0;
      // Potential events at tick 25 and 50
      const eventTicks=[25+Math.floor(Math.random()*15),55+Math.floor(Math.random()*15)];
      let eventsFired=0;
      raceState.interval=setInterval(()=>{
        tick++;
        // Fire event?
        if(eventsFired<eventTicks.length&&tick===eventTicks[eventsFired]&&Math.random()<0.55){
          const ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];
          raceState.speeds=ev.apply([...raceState.speeds]);
          const evBanner=document.getElementById('_xhp_race_event');
          if(evBanner){evBanner.textContent='⚡ '+ev.name+' — '+ev.desc;evBanner.style.display='block';evBanner.classList.add('active');setTimeout(()=>{evBanner.classList.remove('active');evBanner.style.display='none';},2800);}
          document.getElementById('_xhp_race_status').textContent='⚠️ '+ev.name+'!';
          eventsFired++;
        }
        // Update progress
        let winner=-1;
        HORSES.forEach((h,i)=>{
          const jitter=raceState.speeds[i]*(0.8+Math.random()*0.4);
          raceState.progress[i]=Math.min(100,raceState.progress[i]+jitter);
          const bar=document.getElementById('_xhp_rb_'+i);
          if(bar)bar.style.width=raceState.progress[i]+'%';
          if(raceState.progress[i]>=100&&winner<0)winner=i;
        });
        if(winner>=0){
          clearInterval(raceState.interval);raceState.running=false;raceState.finished=true;
          // Highlight winner/loser bars
          HORSES.forEach((h,i)=>{const bar=document.getElementById('_xhp_rb_'+i);if(bar)bar.classList.add(i===winner?'winning':'losing');});
          document.getElementById('_xhp_race_start').disabled=false;
          const won=winner===raceState.selected;
          if(won){const winAmt=Math.floor(raceState.bet*odds[raceState.selected]);casinoState.balance+=winAmt;casinoState.totalWon+=winAmt-raceState.bet;popupShowResult('win','🏆 '+HORSES[winner].name+' wins! +'+fmt(winAmt));popupUpdateCredits('win');}
          else{casinoState.totalLost+=raceState.bet;popupShowResult('lose','😢 '+HORSES[winner].name+' won. You lost '+fmt(raceState.bet));popupUpdateCredits('lose');}
          document.getElementById('_xhp_race_status').textContent='🏁 '+HORSES[winner].name+' wins the race!';
          buildTrack();
        }
      },80);
    });
  }

  // ── POPUP LUCKY FISHING ──
  function buildPopupFishing(wrap){
    const CAST_COST=200;
    const FISH_TABLE=[
      {name:'Old Boot',emoji:'👢',mult:0,weight:15,rarity:'junk'},
      {name:'Tiny Minnow',emoji:'🐟',mult:0.5,weight:25,rarity:'common'},
      {name:'Bass',emoji:'🐠',mult:1.2,weight:20,rarity:'common'},
      {name:'Catfish',emoji:'🐡',mult:1.8,weight:15,rarity:'uncommon'},
      {name:'Salmon',emoji:'🍣',mult:2.5,weight:10,rarity:'uncommon'},
      {name:'Big Tuna',emoji:'🐟',mult:4,weight:7,rarity:'rare'},
      {name:'Golden Koi',emoji:'🪙',mult:8,weight:4,rarity:'rare'},
      {name:'Treasure Chest',emoji:'💰',mult:15,weight:2,rarity:'epic'},
      {name:'LEGENDARY SHARK',emoji:'🦈',mult:50,weight:0.8,rarity:'legendary'},
      {name:'MYTHIC SEA DRAGON',emoji:'🐉',mult:200,weight:0.2,rarity:'mythic'},
    ];
    const EVENTS=[
      {name:'🌩 STORM',desc:'Costs 2x per cast, rare fish more likely',costMult:2,rareMult:3},
      {name:'🌈 CALM SEAS',desc:'Half cost, standard drops',costMult:0.5,rareMult:1},
      {name:'🌊 HIGH TIDE',desc:'Bigger fish appear! Multipliers x1.5',costMult:1,rareMult:1,multBoost:1.5},
    ];
    let fishState={casting:false,totalCasts:0,totalCaught:0,biggestCatch:0,currentEvent:null,eventTimer:0,log:[]};

    wrap.innerHTML=`
      <div class="xh-fish-event-badge" id="_xhp_fish_event_badge">STORM</div>
      <div class="xh-fish-scene">
        <div class="xh-storm-overlay" id="_xhp_storm_overlay"></div>
        <div class="xh-fish-rod" id="_xhp_fish_rod">🎣</div>
        <div class="xh-fish-line" id="_xhp_fish_line" style="height:0px;"></div>
        <div class="xh-fish-bobber" id="_xhp_fish_bobber" style="top:60px;display:none;">🔵</div>
        <div class="xh-fish-catch-display" id="_xhp_fish_catch"></div>
        <div class="xh-fish-ripple" id="_xhp_fish_ripple"></div>
        <div class="xh-fish-water"></div>
        <div class="xh-fish-depth" id="_xhp_fish_depth">Depth: 0m</div>
      </div>
      <div class="xh-fish-info-row">
        <div class="xh-fish-stat"><div class="xh-fish-stat-lbl">Casts</div><div class="xh-fish-stat-val" id="_xhp_fish_casts">0</div></div>
        <div class="xh-fish-stat"><div class="xh-fish-stat-lbl">Caught</div><div class="xh-fish-stat-val" id="_xhp_fish_caught">0</div></div>
        <div class="xh-fish-stat"><div class="xh-fish-stat-lbl">Best Catch</div><div class="xh-fish-stat-val" id="_xhp_fish_best">—</div></div>
        <div class="xh-fish-stat"><div class="xh-fish-stat-lbl">Cost/Cast</div><div class="xh-fish-stat-val" id="_xhp_fish_cost">${fmt(CAST_COST)}</div></div>
      </div>
      <div class="xh-fish-log" id="_xhp_fish_log">Cast your line to start fishing...</div>
      <div class="xh-btn-row">
        <button class="xh-btn xh-btn-deal" id="_xhp_fish_cast">🎣 CAST (${fmt(CAST_COST)})</button>
        <button class="xh-btn xh-btn-stand" id="_xhp_fish_autostop" style="font-size:10px">⏸ Auto-Stop: OFF</button>
      </div>`;

    let autoStopEnabled=false;
    document.getElementById('_xhp_fish_autostop').addEventListener('click',()=>{
      autoStopEnabled=!autoStopEnabled;
      document.getElementById('_xhp_fish_autostop').textContent='⏸ Auto-Stop: '+(autoStopEnabled?'ON':'OFF');
      document.getElementById('_xhp_fish_autostop').style.borderColor=autoStopEnabled?'#34d399':'rgba(139,92,246,0.2)';
    });

    function updateFishEvent(){
      fishState.eventTimer--;
      if(fishState.eventTimer<=0){
        if(Math.random()<0.35){
          fishState.currentEvent=EVENTS[Math.floor(Math.random()*EVENTS.length)];
          fishState.eventTimer=5+Math.floor(Math.random()*8);
          const badge=document.getElementById('_xhp_fish_event_badge');
          if(badge){badge.textContent=fishState.currentEvent.name+' ('+fishState.eventTimer+' casts)';badge.classList.add('active');}
          const storm=document.getElementById('_xhp_storm_overlay');
          if(storm)storm.classList.toggle('active',fishState.currentEvent.name.includes('STORM'));
          const costEl=document.getElementById('_xhp_fish_cost');
          if(costEl)costEl.textContent=fmt(Math.round(CAST_COST*fishState.currentEvent.costMult));
          addFishLog('Event: '+fishState.currentEvent.name+'!');
        }else{
          clearFishEvent();
        }
      }else{
        const badge=document.getElementById('_xhp_fish_event_badge');
        if(badge&&fishState.currentEvent)badge.textContent=fishState.currentEvent.name+' ('+fishState.eventTimer+' casts)';
      }
    }
    function clearFishEvent(){
      fishState.currentEvent=null;fishState.eventTimer=0;
      const badge=document.getElementById('_xhp_fish_event_badge');if(badge)badge.classList.remove('active');
      const storm=document.getElementById('_xhp_storm_overlay');if(storm)storm.classList.remove('active');
      const costEl=document.getElementById('_xhp_fish_cost');if(costEl)costEl.textContent=fmt(CAST_COST);
    }
    function addFishLog(msg){
      const log=document.getElementById('_xhp_fish_log');
      if(log){log.innerHTML=msg+'<br>'+log.innerHTML;if(log.children.length>20)log.innerHTML=log.innerHTML.split('<br>').slice(0,20).join('<br>');}
    }
    function pickFish(){
      let table=[...FISH_TABLE];
      const ev=fishState.currentEvent;
      if(ev&&ev.rareMult&&ev.rareMult>1){table=table.map(f=>({...f,weight:f.rarity==='rare'||f.rarity==='epic'||f.rarity==='legendary'||f.rarity==='mythic'?f.weight*ev.rareMult:f.weight}));}
      const total=table.reduce((a,b)=>a+b.weight,0);let r=Math.random()*total;
      for(const f of table){r-=f.weight;if(r<=0)return f;}
      return table[table.length-1];
    }

    document.getElementById('_xhp_fish_cast').addEventListener('click',()=>{
      if(fishState.casting)return;
      const costMult=fishState.currentEvent?fishState.currentEvent.costMult:1;
      const cost=Math.round(CAST_COST*costMult);
      if(cost>casinoState.balance){popupShowResult('lose','Not enough credits! Need '+fmt(cost));return;}
      casinoState.balance-=cost;popupUpdateCredits();
      fishState.casting=true;fishState.totalCasts++;
      document.getElementById('_xhp_fish_casts').textContent=fishState.totalCasts;
      document.getElementById('_xhp_fish_cast').disabled=true;
      const rod=document.getElementById('_xhp_fish_rod');
      const line=document.getElementById('_xhp_fish_line');
      const bobber=document.getElementById('_xhp_fish_bobber');
      const catchDisplay=document.getElementById('_xhp_fish_catch');
      const ripple=document.getElementById('_xhp_fish_ripple');
      const depth=document.getElementById('_xhp_fish_depth');
      // Casting animation
      if(rod)rod.classList.add('casting');
      setTimeout(()=>{
        if(rod)rod.classList.remove('casting');
        if(line){line.style.height='70px';}
        if(bobber){bobber.style.display='block';bobber.style.top='100px';}
        const d=Math.floor(Math.random()*50+5);
        if(depth)depth.textContent='Depth: '+d+'m';
        // Wait for bite
        setTimeout(()=>{
          const fish=pickFish();
          let multBoost=fishState.currentEvent&&fishState.currentEvent.multBoost?fishState.currentEvent.multBoost:1;
          const finalMult=fish.mult*multBoost;
          const winAmt=Math.round(cost*finalMult);
          if(ripple){ripple.style.display='block';setTimeout(()=>ripple.style.display='none',900);}
          if(catchDisplay){catchDisplay.textContent=fish.emoji;catchDisplay.style.display='block';setTimeout(()=>catchDisplay.style.display='none',1200);}
          if(bobber)bobber.style.display='none';
          if(line)line.style.height='0px';
          fishState.casting=false;
          if(winAmt>0){
            fishState.totalCaught++;
            casinoState.balance+=winAmt;casinoState.totalWon+=winAmt-cost;
            if(winAmt>fishState.biggestCatch){
              fishState.biggestCatch=winAmt;
              const bestEl=document.getElementById('_xhp_fish_best');
              if(bestEl)bestEl.textContent=fmt(winAmt);
            }
            document.getElementById('_xhp_fish_caught').textContent=fishState.totalCaught;
            const rarityColor={common:'#a78bfa',uncommon:'#34d399',rare:'#fbbf24',epic:'#f472b6',legendary:'#ff6b35',mythic:'#ff0080'}[fish.rarity]||'#a78bfa';
            addFishLog('<span style="color:'+rarityColor+'">'+fish.emoji+' '+fish.name+' ('+finalMult.toFixed(1)+'x) +'+fmt(winAmt)+'</span>');
            if(fish.rarity==='legendary'||fish.rarity==='mythic')popupShowResult('win','🎉 '+fish.name+'! '+finalMult.toFixed(0)+'x → +'+fmt(winAmt));
            else if(fish.rarity==='epic')popupShowResult('win',fish.emoji+' '+fish.name+'! +'+fmt(winAmt));
            else popupUpdateCredits('win');
          }else{
            casinoState.totalLost+=cost;
            addFishLog('🪣 '+fish.emoji+' '+fish.name+' — nothing');
            popupUpdateCredits('lose');
          }
          updateFishEvent();
          document.getElementById('_xhp_fish_cast').disabled=false;
          // Auto-stop if enabled and at a loss
          if(autoStopEnabled&&casinoState.balance<cost*5){popupShowResult('lose','Auto-stop: low balance!');clearFishEvent();}
        },1500+Math.random()*1000);
      },400);
    });
  }

  // ── POPUP TOWER OF GREED ──
  function buildPopupTowerOfGreed(wrap){
    const MAX_FLOORS=20;
    const DOOR_OUTCOMES=['safe','double','wipe'];
    // Floor reward multipliers (climb reward on safe = bet × floorMult)
    function floorMult(floor){return Math.round((1+floor*0.3)*100)/100;}

    let towerState={active:false,floor:0,bet:0,currentPot:0,history:[],wiped:false};

    function rebuildUI(){
      const info=document.getElementById('_xhp_tower_info');
      const scene=document.getElementById('_xhp_tower_scene');
      const cashBtn=document.getElementById('_xhp_tower_cash');
      if(info){
        document.getElementById('_xhp_tower_floor_num').textContent=towerState.active?towerState.floor:0;
        document.getElementById('_xhp_tower_pot').textContent=fmt(Math.round(towerState.currentPot));
        document.getElementById('_xhp_tower_mult_disp').textContent=towerState.active?floorMult(towerState.floor).toFixed(2)+'x':'1.00x';
      }
      if(cashBtn)cashBtn.disabled=!towerState.active||towerState.floor===0;
      if(!scene)return;
      // Render floors bottom-to-top: show floors already passed + current
      scene.innerHTML='';
      const maxShow=Math.min(MAX_FLOORS,towerState.floor+3);
      for(let f=Math.max(0,towerState.floor-2);f<maxShow;f++){
        const floorEl=document.createElement('div');
        const isPast=f<towerState.floor;
        const isCurrent=f===towerState.floor&&towerState.active;
        floorEl.className='xh-tower-floor'+(isPast?' cleared':isCurrent?' current':'');
        const reward=fmt(Math.round(towerState.bet*floorMult(f+1)));
        const histEntry=towerState.history[f];
        floorEl.innerHTML=`<span class="xh-tower-floor-num">F${f+1}</span><span class="xh-tower-floor-reward">${isPast?'✓ '+reward:isCurrent?reward:'?'}</span><div class="xh-tower-doors" id="_xhp_tdoors_${f}"></div>`;
        scene.appendChild(floorEl);
        if(isCurrent){
          const doorsEl=document.getElementById('_xhp_tdoors_'+f);
          if(doorsEl){
            // Randomize door positions
            const shuffled=[...DOOR_OUTCOMES].sort(()=>Math.random()-0.5);
            shuffled.forEach((outcome,di)=>{
              const door=document.createElement('button');
              door.className='xh-tower-door';
              door.textContent='🚪';
              door.title='Door '+(di+1);
              door.addEventListener('click',()=>chooseDoor(outcome,door,doorsEl));
              doorsEl.appendChild(door);
            });
          }
        }else if(isPast&&histEntry){
          const doorsEl=document.getElementById('_xhp_tdoors_'+f);
          if(doorsEl){doorsEl.innerHTML=`<span style="font-size:12px;color:rgba(52,211,153,0.7)">${histEntry.emoji} ${histEntry.label}</span>`;}
        }else if(!isCurrent){
          const doorsEl=document.getElementById('_xhp_tdoors_'+f);
          if(doorsEl){doorsEl.innerHTML=`<span style="font-size:20px">🚪🚪🚪</span>`;}
        }
      }
      // Scroll to current floor
      const currentEl=scene.querySelector('.current');
      if(currentEl)setTimeout(()=>currentEl.scrollIntoView({block:'center',behavior:'smooth'}),50);
    }

    function chooseDoor(outcome,doorEl,doorsEl){
      if(!towerState.active)return;
      // Disable all doors
      Array.from(doorsEl.querySelectorAll('.xh-tower-door')).forEach(d=>d.disabled=true);
      if(outcome==='wipe'){
        doorEl.classList.add('door-wipe');doorEl.textContent='💥';
        towerState.active=false;towerState.wiped=true;
        towerState.history.push({outcome:'wipe',emoji:'💥',label:'WIPED'});
        const lost=towerState.currentPot;
        casinoState.totalLost+=towerState.bet;
        setTimeout(()=>{popupShowResult('lose','💥 WIPE — Lost everything! -'+fmt(towerState.bet));popupUpdateCredits('lose');rebuildUI();},200);
      }else if(outcome==='double'){
        doorEl.classList.add('door-double');doorEl.textContent='💰';
        const prev=towerState.currentPot;
        towerState.currentPot*=2;
        towerState.history.push({outcome:'double',emoji:'💰',label:'DOUBLED!'});
        towerState.floor++;
        if(towerState.floor>=MAX_FLOORS){
          // Won the whole tower!
          towerState.active=false;
          casinoState.balance+=towerState.currentPot;casinoState.totalWon+=towerState.currentPot-towerState.bet;
          setTimeout(()=>{popupShowResult('win','👑 TOWER CONQUERED! +'+fmt(towerState.currentPot));popupUpdateCredits('win');rebuildUI();},200);
        }else{
          setTimeout(()=>{rebuildUI();},250);
        }
      }else{// safe
        doorEl.classList.add('door-safe');doorEl.textContent='✅';
        towerState.currentPot=Math.round(towerState.bet*floorMult(towerState.floor+1));
        towerState.history.push({outcome:'safe',emoji:'✅',label:'Safe'});
        towerState.floor++;
        if(towerState.floor>=MAX_FLOORS){
          towerState.active=false;
          casinoState.balance+=towerState.currentPot;casinoState.totalWon+=towerState.currentPot-towerState.bet;
          setTimeout(()=>{popupShowResult('win','👑 TOWER CLEARED! +'+fmt(towerState.currentPot));popupUpdateCredits('win');rebuildUI();},200);
        }else{
          setTimeout(()=>{rebuildUI();},250);
        }
      }
    }

    wrap.innerHTML=`
      <div class="xh-tower-info" id="_xhp_tower_info">
        <div class="xh-tower-stat"><div class="xh-tower-stat-lbl">Floor</div><div class="xh-tower-stat-val" id="_xhp_tower_floor_num">0</div></div>
        <div class="xh-tower-stat"><div class="xh-tower-stat-lbl">Pot</div><div class="xh-tower-stat-val" id="_xhp_tower_pot">0</div></div>
        <div class="xh-tower-stat"><div class="xh-tower-stat-lbl">Multiplier</div><div class="xh-tower-stat-val" id="_xhp_tower_mult_disp">1.00x</div></div>
      </div>
      <div class="xh-tower-scene" id="_xhp_tower_scene" style="text-align:center;padding:30px;color:rgba(167,139,250,0.3);font-size:12px;letter-spacing:0.1em;">Start to build your tower</div>
      <div class="xh-tower-cashout-row">
        <button class="xh-btn xh-btn-hit" id="_xhp_tower_cash" disabled style="width:100%;margin-bottom:6px">💰 CASH OUT</button>
      </div>
      <div class="xh-btn-row">
        <button class="xh-btn xh-btn-deal" id="_xhp_tower_start">🏰 CLIMB TOWER</button>
      </div>`;

    document.getElementById('_xhp_tower_start').addEventListener('click',()=>{
      const bet=popupBet();if(bet>casinoState.balance){popupShowResult('lose','Not enough!');return;}
      casinoState.balance-=bet;popupUpdateCredits();
      towerState={active:true,floor:0,bet,currentPot:bet,history:[],wiped:false};
      document.getElementById('_xhp_tower_start').disabled=true;
      document.getElementById('_xh_popup_result').className='xh-result-banner hidden';
      rebuildUI();
    });

    document.getElementById('_xhp_tower_cash').addEventListener('click',()=>{
      if(!towerState.active||towerState.floor===0)return;
      towerState.active=false;
      const earn=towerState.currentPot;
      casinoState.balance+=earn;casinoState.totalWon+=earn-towerState.bet;
      popupShowResult('win','Cashed out floor '+towerState.floor+'! +'+fmt(earn));
      popupUpdateCredits('win');
      document.getElementById('_xhp_tower_start').disabled=false;
      rebuildUI();
    });
  }

  // ── BALANCE-GATED SETTINGS ──
  // Patch the settings button to require 500K balance
  const SETTINGS_UNLOCK_THRESHOLD=500000;
  function patchCasinoSettingsGate(){
    const btn=document.getElementById('_xh_casino_settings_open');
    if(!btn)return;
    function checkGate(){
      const bal=casinoState?casinoState.balance:0;
      if(bal>=SETTINGS_UNLOCK_THRESHOLD){
        btn.classList.remove('locked');
        btn.title='Casino Settings';
        btn.onclick=null;// remove gate, let original listener fire
      }else{
        btn.classList.add('locked');
        btn.title='Unlock at '+fmtShort(SETTINGS_UNLOCK_THRESHOLD)+' balance';
        btn.onclick=(e)=>{e.stopPropagation();popupShowResult('lose','🔒 Settings unlock at '+fmt(SETTINGS_UNLOCK_THRESHOLD)+' balance. Current: '+fmt(bal));return false;};
      }
    }
    // Check on every credits update by wrapping popupUpdateCredits
    const _origUpdate=popupUpdateCredits;
    popupUpdateCredits=function(flash){_origUpdate(flash);checkGate();};
    checkGate();
    // Add hint below settings button
    const casinoTop=document.getElementById('_xh_popup_casino_top');
    if(casinoTop&&!document.getElementById('_xhp_settings_hint')){
      const hint=document.createElement('div');hint.id='_xhp_settings_hint';hint.className='xh-locked-settings-hint';
      const bal=casinoState?casinoState.balance:0;
      if(bal<SETTINGS_UNLOCK_THRESHOLD)hint.textContent='⚙ Settings unlock at '+fmtShort(SETTINGS_UNLOCK_THRESHOLD)+' balance';
      casinoTop.appendChild(hint);
    }
  }

  // Wire up casino open button
  function wireCasinoOpenBtn(){
    const btn=$('_xh_casino_open_popup');
    if(!btn)return;
    btn.addEventListener('click',()=>{
      buildCasinoPopup();
      const popup=document.getElementById('_xeno_casino_popup');
      if(popup){
        popup.classList.add('open');
        if(casinoState)popupUpdateCredits();
        if(!popupIncomeInterval)startPopupIncomeTimer();
        patchCasinoSettingsGate();
      }
    });
  }
  wireCasinoOpenBtn();

  restoreState();
})();