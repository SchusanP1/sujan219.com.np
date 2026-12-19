/* SUJAN.OS — Pure Vanilla JavaScript Engine (Zero Dependencies) */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA;
  var PROFILE = DATA.PROFILE;
  var PROJECTS = DATA.PROJECTS;
  var SKILL_NODES = DATA.SKILL_NODES;
  var TIMELINE = DATA.TIMELINE;
  var SCHEMATICS = DATA.SCHEMATICS;

  var $ = function (id) { return document.getElementById(id); };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ----------------------------------------------------------------
     1. Pure Web Audio API Tactile SFX Engine (muted by default)
     ---------------------------------------------------------------- */
  var sfx = {
    ctx: null,
    enabled: false,
    ensure: function () {
      if (!this.enabled) return null;
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    },
    click: function () {
      var ctx = this.ensure();
      if (!ctx) return;
      var t = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(900, t);
      o.frequency.exponentialRampToValueAtTime(220, t + 0.04);
      g.gain.setValueAtTime(0.055, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.05);
    },
    tick: function () {
      var ctx = this.ensure();
      if (!ctx) return;
      var t = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(1400, t);
      o.frequency.exponentialRampToValueAtTime(640, t + 0.022);
      g.gain.setValueAtTime(0.026, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.028);
    },
    toggle: function (on) {
      var ctx = this.ensure();
      if (!ctx) return;
      var t = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(on ? 520 : 760, t);
      o.frequency.exponentialRampToValueAtTime(on ? 1040 : 360, t + 0.075);
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.095);
    },
    chirp: function () {
      var ctx = this.ensure();
      if (!ctx) return;
      var t = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(2400, t);
      o.frequency.exponentialRampToValueAtTime(9800, t + 0.14);
      o.frequency.exponentialRampToValueAtTime(1320, t + 0.24);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.27);
    },
  };

  /* ----------------------------------------------------------------
     2. Global App State (Theme, SFX, Overclock, Clock, Navbar)
     ---------------------------------------------------------------- */
  var state = {
    theme: 'dark',
    overclock: false,
    deckMode: 'audio',
    labTab: 'audio',
    projCat: 'all',
    projQuery: '',
    projView: 'grid',
    selectedSkillId: SKILL_NODES[0].id,
    modalProjectId: null,
    modalImgIdx: 0,
    paletteOpen: false,
    paletteIdx: 0,
  };

  try {
    if (localStorage.getItem('sujan-theme') === 'light') state.theme = 'light';
  } catch (_) {}

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    $('icon-sun').classList.toggle('hidden', state.theme !== 'dark');
    $('icon-moon').classList.toggle('hidden', state.theme === 'dark');
    try { localStorage.setItem('sujan-theme', state.theme); } catch (_) {}
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    sfx.toggle(state.theme === 'dark');
  }

  function toggleSfx() {
    sfx.enabled = !sfx.enabled;
    $('btn-sfx').classList.toggle('sfx-on', sfx.enabled);
    $('icon-sfx-off').classList.toggle('hidden', sfx.enabled);
    $('icon-sfx-on').classList.toggle('hidden', !sfx.enabled);
    if (sfx.enabled) sfx.toggle(true);
  }

  function toggleOverclock() {
    state.overclock = !state.overclock;
    $('overclock-banner').classList.toggle('hidden', !state.overclock);
    $('avail-pill').textContent = state.overclock ? 'OVERCLOCK' : 'AVAILABLE';
    $('status-led').style.backgroundColor = state.overclock ? '#ff4d00' : 'var(--mint)';
    sfx.toggle(state.overclock);
  }

  applyTheme();

  function updateClock() {
    try {
      var fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: PROFILE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      $('nepal-clock').textContent = fmt.format(new Date()) + ' NPT';
    } catch (_) {
      $('nepal-clock').textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  window.addEventListener('scroll', function () {
    $('navbar').classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  $('btn-theme').addEventListener('click', toggleTheme);
  $('btn-sfx').addEventListener('click', toggleSfx);
  $('btn-mobile-menu').addEventListener('click', function () {
    sfx.click();
    var drawer = $('mobile-drawer');
    var open = drawer.classList.toggle('hidden');
    $('icon-menu').classList.toggle('hidden', !open);
    $('icon-menu-close').classList.toggle('hidden', open);
  });
  $('mobile-drawer').querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      $('mobile-drawer').classList.add('hidden');
      $('icon-menu').classList.remove('hidden');
      $('icon-menu-close').classList.add('hidden');
    });
  });

  /* ----------------------------------------------------------------
     3. Hero Metrics, Role Cycler, Dot-Matrix Canvas & Signal Deck
     ---------------------------------------------------------------- */
  $('hero-metrics').innerHTML = PROFILE.metrics
    .map(function (m) {
      return '<div class="metric-card"><div class="metric-val">' + escapeHtml(m.value) + '</div><div class="metric-lbl">' + escapeHtml(m.label) + '</div></div>';
    })
    .join('');

  var roleIdx = 0;
  setInterval(function () {
    roleIdx = (roleIdx + 1) % PROFILE.roles.length;
    $('role-cycler').textContent = PROFILE.roles[roleIdx];
  }, 2600);

  // Interactive Hero Canvas (dot warp + click shockwave ripples)
  (function initHeroCanvas() {
    var canvas = $('hero-canvas');
    var ctx = canvas.getContext('2d');
    var pointer = { x: -999, y: -999, active: false };
    var ripples = [];
    var w = 0, h = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('pointermove', function (e) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });
    window.addEventListener('pointerleave', function () { pointer.active = false; });
    window.addEventListener('pointerdown', function (e) {
      var rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 8, a: 0.72 });
      }
    }, { passive: true });

    var t = 0;
    var spacing = 34;
    function frame() {
      t += state.overclock ? 0.045 : 0.018;
      ctx.clearRect(0, 0, w, h);
      var dark = state.theme === 'dark';
      var baseRgb = dark ? '243,241,236' : '17,19,23';
      var mintRgb = dark ? '0,229,153' : '0,153,100';

      for (var i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += state.overclock ? 8 : 5.5;
        ripples[i].a -= 0.014;
        if (ripples[i].a <= 0) ripples.splice(i, 1);
      }

      var cols = Math.ceil(w / spacing) + 1;
      var rows = Math.ceil(h / spacing) + 1;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var ox = c * spacing + spacing * 0.5;
          var oy = r * spacing + spacing * 0.5;
          var dx = ox, dy = oy, energy = 0;

          if (pointer.active) {
            var vx = ox - pointer.x, vy = oy - pointer.y;
            var dist = Math.hypot(vx, vy);
            if (dist < 170 && dist > 0.1) {
              var f = 1 - dist / 170;
              var warp = f * f * 15;
              dx += (vx / dist) * warp;
              dy += (vy / dist) * warp;
              energy = Math.max(energy, f);
            }
          }

          for (var k = 0; k < ripples.length; k++) {
            var rp = ripples[k];
            var rd = Math.hypot(ox - rp.x, oy - rp.y);
            var band = Math.abs(rd - rp.r);
            if (band < 36) {
              var wave = (1 - band / 36) * rp.a;
              energy = Math.max(energy, wave * 1.15);
              var ang = Math.atan2(oy - rp.y, ox - rp.x);
              dx += Math.cos(ang) * wave * 7;
              dy += Math.sin(ang) * wave * 7;
            }
          }

          var amb = (Math.sin(c * 0.35 + t) + Math.cos(r * 0.32 - t * 0.8)) * 0.5;
          var rad = 1.1 + Math.max(0, amb) * 0.5 + energy * 2.0;

          if (energy > 0.25) {
            ctx.fillStyle = 'rgba(255,77,0,' + Math.min(0.85, 0.25 + energy * 0.6) + ')';
          } else if (state.overclock && amb > 0.65) {
            ctx.fillStyle = 'rgba(' + mintRgb + ',0.55)';
          } else {
            ctx.fillStyle = 'rgba(' + baseRgb + ',' + (0.08 + Math.max(0, amb) * 0.07) + ')';
          }
          ctx.beginPath();
          ctx.arc(dx, dy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  // Signal Deck mini oscilloscope
  var DECK_META = {
    audio: { ch: 'CH-01', title: 'MultiHeadphone DSP', sub: 'Ultrasonic AutoSync · 20+ QR phones', stat: '0.0 ms DRIFT' },
    airmouse: { ch: 'CH-02', title: 'AirMouse Packet Stream', sub: 'TCP_NODELAY · Mixed-DPI overlay', stat: '10B / 60 FPS' },
    widget: { ch: 'CH-03', title: 'Nothing Dot-Matrix OS', sub: 'Offline-first · 4×2 universal overlay', stat: 'ULTRA ECO' },
    terminal: { ch: 'CH-04', title: 'SUJAN.OS Terminal', sub: 'Run neofetch, projects, matrix', stat: 'READY : $' },
  };

  function setDeckMode(mode) {
    state.deckMode = mode;
    var m = DECK_META[mode];
    $('deck-channel').textContent = m.ch;
    $('deck-title').textContent = m.title;
    $('deck-sub').textContent = m.sub;
    $('deck-stat').textContent = m.stat;
    document.querySelectorAll('.deck-mode').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.deck === mode);
    });
  }

  document.querySelectorAll('.deck-mode').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfx.tick();
      setDeckMode(btn.dataset.deck);
    });
  });

  (function initDeckScope() {
    var canvas = $('deck-scope');
    var ctx = canvas.getContext('2d');
    var phase = 0;

    function draw() {
      var w = canvas.width, h = canvas.height;
      phase += state.overclock ? 0.14 : 0.065;
      ctx.clearRect(0, 0, w, h);

      var dark = state.theme === 'dark';
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
      ctx.lineWidth = 1;
      for (var gx = 0; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (var gy = 0; gy < h; gy += 30) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      var mode = state.deckMode;
      if (mode === 'audio') {
        [
          { color: '#FF4D00', amp: 34, offset: 0 },
          { color: dark ? '#00E599' : '#009964', amp: 26, offset: 0.35 },
        ].forEach(function (tr) {
          ctx.beginPath(); ctx.strokeStyle = tr.color; ctx.lineWidth = 2.2;
          for (var x = 0; x <= w; x += 3) {
            var env = Math.sin((x / w) * Math.PI);
            var y = h / 2 + Math.sin(x * 0.042 - phase + tr.offset) * tr.amp * env;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      } else if (mode === 'airmouse') {
        ctx.beginPath(); ctx.strokeStyle = '#FF4D00'; ctx.lineWidth = 2.2;
        for (var i = 0; i <= 140; i++) {
          var u = (i / 140) * Math.PI * 2;
          var lx = w / 2 + Math.sin(u * 2 + phase * 0.7) * (w * 0.34);
          var ly = h / 2 + Math.sin(u * 3 - phase * 0.45) * (h * 0.34);
          if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
        }
        ctx.stroke();
        ctx.fillStyle = '#00E599';
        ctx.beginPath();
        ctx.arc(w / 2 + Math.sin(phase * 0.7) * (w * 0.34), h / 2 + Math.sin(-phase * 0.45) * (h * 0.34), 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'widget') {
        var cols = 18, rows = 9, cw = w / cols, rh = h / rows;
        for (var c = 0; c < cols; c++) {
          var lvl = Math.floor((Math.sin(c * 0.65 + phase) * 0.5 + 0.5) * (rows - 1) * 0.75 + (Math.cos(c * 1.1 - phase * 1.3) * 0.5 + 0.5) * 2.5);
          for (var r = 0; r < rows; r++) {
            var on = rows - 1 - r <= lvl;
            ctx.fillStyle = on ? (r < 2 ? '#FF4D00' : (dark ? '#F3F1EC' : '#111317')) : (dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)');
            ctx.beginPath();
            ctx.arc(c * cw + cw / 2, r * rh + rh / 2, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else {
        ctx.font = '12px "JetBrains Mono", monospace';
        var lines = [
          'sujan@sujan219:~$ systemctl status lab',
          '● multiheadphone.service  [ACTIVE 48kHz]',
          '● airmouse-ws.service     [10B TCP_NODELAY]',
          '● webtab-loop.service     [127.0.0.1:47832]',
          '● nothing-widget.apk      [v1.2.5 ECO OK]',
        ];
        lines.forEach(function (ln, idx) {
          ctx.fillStyle = idx === 0 ? '#FF4D00' : idx === (Math.floor(phase * 1.2) % 4) + 1 ? (dark ? '#00E599' : '#009964') : (dark ? '#8A909E' : '#525763');
          ctx.fillText(ln, 14, 26 + idx * 24);
        });
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  /* ----------------------------------------------------------------
     4. Interactive Lab Tab Switching
     ---------------------------------------------------------------- */
  function launchLab(tab) {
    state.labTab = tab;
    document.querySelectorAll('.rack-tab').forEach(function (t) {
      t.classList.toggle('active', t.dataset.tab === tab);
    });
    document.querySelectorAll('.lab-pane').forEach(function (p) {
      p.classList.toggle('active', p.id === 'lab-' + tab);
    });
  }

  function scrollToLab(tab) {
    launchLab(tab);
    var el = $('lab');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('.rack-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfx.click();
      launchLab(btn.dataset.tab);
    });
  });

  $('btn-hero-lab').addEventListener('click', function () { sfx.click(); scrollToLab(state.deckMode); });
  $('btn-deck-open').addEventListener('click', function () { sfx.click(); scrollToLab(state.deckMode); });
  $('btn-footer-term').addEventListener('click', function () { sfx.click(); scrollToLab('terminal'); });

  /* ----------------------------------------------------------------
     5. LAB-01: MultiHeadphone Acoustic Sync Simulator
     ---------------------------------------------------------------- */
  var mhState = {
    driftMs: 118,
    syncing: false,
    playing: false,
    audioCtx: null,
    timer: null,
    channels: [
      { id: 'wired', name: 'Wired Headphones', kind: 'WASAPI Direct · 0ms ref', route: 'ST', bass: 2, treble: 1, enabled: true },
      { id: 'bt', name: 'Bluetooth Speaker', kind: 'A2DP Wireless Sink', route: 'ST', bass: 4, treble: 2, enabled: true },
      { id: 'phone', name: 'QR Wi-Fi Phone (×4)', kind: 'Web Audio Ring-Buffer', route: 'MONO', bass: 0, treble: 3, enabled: true },
    ],
  };

  function updateDriftUI() {
    $('mh-drift-slider').value = String(mhState.driftMs);
    $('mh-drift-readout').textContent = mhState.driftMs + ' ms';
    $('mh-legend-drift').textContent = String(mhState.driftMs);
    var pill = $('mh-status-pill');
    if (mhState.syncing) {
      pill.className = 'status-pill sweep';
      pill.textContent = 'ULTRASONIC CHIRP ACTIVE';
    } else if (mhState.driftMs === 0) {
      pill.className = 'status-pill locked';
      pill.textContent = 'PHASE LOCKED · 0.0ms';
    } else {
      pill.className = 'status-pill drift';
      pill.textContent = 'DRIFT DETECTED · ' + mhState.driftMs + 'ms';
    }
  }

  function renderMhChannels() {
    $('mh-channels').innerHTML = mhState.channels
      .map(function (ch) {
        var routes = ['ST', 'L', 'R', 'MONO']
          .map(function (r) {
            return '<button type="button" class="route-btn' + (ch.route === r ? ' active' : '') + '" data-ch="' + ch.id + '" data-route="' + r + '">' + r + '</button>';
          })
          .join('');
        return (
          '<div class="ch-card' + (ch.enabled ? '' : ' muted') + '">' +
            '<div class="ch-head">' +
              '<div><div class="ch-name">' + escapeHtml(ch.name) + '</div><div class="mono-dim">' + escapeHtml(ch.kind) + '</div></div>' +
              '<button type="button" class="ch-toggle' + (ch.enabled ? '' : ' off') + '" data-toggle="' + ch.id + '">' + (ch.enabled ? 'ON' : 'MUTED') + '</button>' +
            '</div>' +
            '<div class="route-row">' + routes + '</div>' +
            '<div class="eq-row"><span>BASS</span><input class="hw-slider" type="range" min="-6" max="6" value="' + ch.bass + '" data-eq="bass" data-ch="' + ch.id + '" /><span>' + (ch.bass >= 0 ? '+' + ch.bass : ch.bass) + 'dB</span></div>' +
            '<div class="eq-row"><span>TREB</span><input class="hw-slider" type="range" min="-6" max="6" value="' + ch.treble + '" data-eq="treble" data-ch="' + ch.id + '" /><span>' + (ch.treble >= 0 ? '+' + ch.treble : ch.treble) + 'dB</span></div>' +
          '</div>'
        );
      })
      .join('');

    $('mh-channels').querySelectorAll('[data-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ch = mhState.channels.find(function (c) { return c.id === btn.dataset.toggle; });
        if (ch) { ch.enabled = !ch.enabled; sfx.toggle(ch.enabled); renderMhChannels(); }
      });
    });
    $('mh-channels').querySelectorAll('[data-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ch = mhState.channels.find(function (c) { return c.id === btn.dataset.ch; });
        if (ch) { ch.route = btn.dataset.route; sfx.tick(); renderMhChannels(); }
      });
    });
    $('mh-channels').querySelectorAll('[data-eq]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var ch = mhState.channels.find(function (c) { return c.id === inp.dataset.ch; });
        if (ch) {
          var v = Number(inp.value);
          ch[inp.dataset.eq] = v;
          inp.nextElementSibling.textContent = (v >= 0 ? '+' + v : v) + 'dB';
        }
      });
    });
  }
  renderMhChannels();

  $('mh-drift-slider').addEventListener('input', function (e) {
    mhState.driftMs = Number(e.target.value);
    updateDriftUI();
  });

  $('mh-sync-btn').addEventListener('click', function () {
    if (mhState.syncing) return;
    mhState.syncing = true;
    $('mh-sync-btn').disabled = true;
    $('mh-sync-btn').textContent = '⚡ SWEEPING 18kHz...';
    sfx.chirp();
    updateDriftUI();

    var startDrift = mhState.driftMs;
    var startTime = performance.now();
    var dur = 1150;
    function step(now) {
      var p = Math.min(1, (now - startTime) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      mhState.driftMs = Math.round(startDrift * (1 - eased));
      updateDriftUI();
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        mhState.driftMs = 0;
        mhState.syncing = false;
        $('mh-sync-btn').disabled = false;
        $('mh-sync-btn').textContent = '⚡ ULTRASONIC AUTO-SYNC';
        updateDriftUI();
      }
    }
    requestAnimationFrame(step);
  });

  $('mh-synth-btn').addEventListener('click', function () {
    if (mhState.playing) {
      clearInterval(mhState.timer);
      mhState.timer = null;
      mhState.playing = false;
      $('mh-synth-btn').textContent = '▶ Play Synth Groove';
      $('mh-synth-btn').classList.remove('active-mint');
      sfx.toggle(false);
      return;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!mhState.audioCtx) mhState.audioCtx = new AC();
    if (mhState.audioCtx.state === 'suspended') mhState.audioCtx.resume();
    var notes = [110, 146.83, 164.81, 130.81];
    var step = 0;
    function beat() {
      var ctx = mhState.audioCtx;
      var now = ctx.currentTime;
      var o = ctx.createOscillator();
      var f = ctx.createBiquadFilter();
      var g = ctx.createGain();
      var bt = mhState.channels[1];
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(notes[step % notes.length], now);
      f.type = 'lowpass';
      f.frequency.setValueAtTime(520 + (bt ? bt.bass : 0) * 85, now);
      f.frequency.exponentialRampToValueAtTime(180, now + 0.19);
      g.gain.setValueAtTime(0.055, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      o.connect(f); f.connect(g); g.connect(ctx.destination);
      o.start(now); o.stop(now + 0.24);
      step++;
    }
    beat();
    mhState.timer = setInterval(beat, 260);
    mhState.playing = true;
    $('mh-synth-btn').textContent = '■ Stop Synth Groove';
    $('mh-synth-btn').classList.add('active-mint');
  });

  (function initMhScope() {
    var canvas = $('mh-scope');
    var ctx = canvas.getContext('2d');
    var phase = 0;
    function draw() {
      var w = canvas.width, h = canvas.height;
      phase += mhState.playing ? 0.14 : 0.055;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(138,144,158,0.14)';
      ctx.lineWidth = 1;
      for (var gx = 0; gx < w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

      ctx.beginPath(); ctx.strokeStyle = '#00E599'; ctx.lineWidth = 2.4;
      for (var x = 0; x <= w; x += 3) {
        var env = 0.35 + 0.65 * Math.sin((x / w) * Math.PI);
        var y = h / 2 + Math.sin(x * 0.036 - phase) * (h * 0.32) * env;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      var lag = (mhState.driftMs / 120) * Math.PI;
      ctx.beginPath(); ctx.strokeStyle = '#FF4D00'; ctx.lineWidth = 2.4;
      ctx.setLineDash(mhState.driftMs > 4 ? [6, 4] : []);
      for (var x2 = 0; x2 <= w; x2 += 3) {
        var env2 = 0.35 + 0.65 * Math.sin((x2 / w) * Math.PI);
        var y2 = h / 2 + Math.sin(x2 * 0.036 - phase + lag) * (h * 0.32) * env2;
        if (x2 === 0) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (mhState.syncing) {
        var sx = ((Date.now() % 900) / 900) * w;
        var grad = ctx.createLinearGradient(sx - 36, 0, sx + 10, 0);
        grad.addColorStop(0, 'rgba(56,189,248,0)');
        grad.addColorStop(1, 'rgba(56,189,248,0.45)');
        ctx.fillStyle = grad;
        ctx.fillRect(sx - 36, 0, 46, h);
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  /* ----------------------------------------------------------------
     6. LAB-02: AirMouse Overlay & 10-Byte Binary Packet Inspector
     ---------------------------------------------------------------- */
  var air = {
    mode: 'laser',
    color: '#FF4D00',
    drawing: false,
    lastPt: null,
    pos: { x: 430, y: 120 },
    trail: [],
    pktCount: 0,
    bytes: ['01', '00', '00', '00', '00', '00', '01', '3C', '7D', '41'],
  };
  var PKT_LABELS = ['OP', 'FLG', 'dX', 'dY', 'SCX', 'SCY', 'SEQ', 'FPS', 'DPI', 'CRC'];

  function toHex(n) { return (n & 0xff).toString(16).toUpperCase().padStart(2, '0'); }

  function renderPacket() {
    $('air-pkt-count').textContent = String(air.pktCount);
    $('air-packet').innerHTML = air.bytes
      .map(function (b, i) {
        return '<div class="byte-cell"><div class="byte-hex">0x' + b + '</div><div class="byte-lbl">' + PKT_LABELS[i] + '</div></div>';
      })
      .join('');
  }
  renderPacket();

  function emitPacket(dx, dy, flags) {
    air.pktCount++;
    var op = air.mode === 'laser' ? 2 : air.mode === 'marker' ? 3 : 1;
    var bx = Math.max(-127, Math.min(127, Math.round(dx))) & 0xff;
    var by = Math.max(-127, Math.min(127, Math.round(dy))) & 0xff;
    var arr = [op, flags, bx, by, 0, 0, air.pktCount & 0xff, 0x3c, 0x7d];
    var crc = arr.reduce(function (a, b) { return a ^ b; }, 0);
    air.bytes = arr.concat(crc).map(toHex);
    renderPacket();
  }

  function updateCoords() {
    var px = Math.max(0, Math.min(100, Math.round((air.pos.x / 860) * 100)));
    var py = Math.max(0, Math.min(100, Math.round((air.pos.y / 240) * 100)));
    $('air-coords').textContent = (air.pos.x < 430 ? 'MON-1 (100%)' : 'MON-2 (125%)') + ' · X:' + px + '% Y:' + py + '%';
  }

  document.querySelectorAll('[data-air-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfx.tick();
      air.mode = btn.dataset.airMode;
      document.querySelectorAll('[data-air-mode]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      $('air-stage').className = 'air-stage mode-' + air.mode;
      $('air-colors').classList.toggle('hidden', air.mode !== 'marker');
      $('air-gyro-panel').classList.toggle('hidden', air.mode !== 'gyro');
      $('air-stage').parentElement.classList.toggle('with-gyro', air.mode === 'gyro');
    });
  });

  document.querySelectorAll('.swatch-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      air.color = btn.dataset.color;
      document.querySelectorAll('.swatch-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
    });
  });

  var airDrawCtx = $('air-draw').getContext('2d');
  var airFxCtx = $('air-fx').getContext('2d');

  $('air-clear-btn').addEventListener('click', function () {
    sfx.click();
    airDrawCtx.clearRect(0, 0, 860, 240);
    air.trail = [];
  });

  function stagePoint(e) {
    var rect = $('air-stage').getBoundingClientRect();
    return { x: (e.clientX - rect.left) * (860 / rect.width), y: (e.clientY - rect.top) * (240 / rect.height) };
  }

  $('air-stage').addEventListener('pointerdown', function (e) {
    var pt = stagePoint(e);
    air.pos = pt;
    if (air.mode === 'marker') { air.drawing = true; air.lastPt = pt; }
    emitPacket(0, 0, air.mode === 'marker' ? 2 : 1);
  });
  $('air-stage').addEventListener('pointerup', function () { air.drawing = false; air.lastPt = null; });
  $('air-stage').addEventListener('pointerleave', function () { air.drawing = false; air.lastPt = null; });
  $('air-stage').addEventListener('pointermove', function (e) {
    var pt = stagePoint(e);
    var dx = pt.x - air.pos.x, dy = pt.y - air.pos.y;
    air.pos = pt;
    updateCoords();
    if (air.mode === 'laser') {
      air.trail.push({ x: pt.x, y: pt.y, life: 1 });
      if (air.trail.length > 40) air.trail.shift();
      emitPacket(dx, dy, 1);
    } else if (air.mode === 'marker' && air.drawing && air.lastPt) {
      airDrawCtx.strokeStyle = air.color;
      airDrawCtx.lineWidth = 3.5;
      airDrawCtx.lineCap = 'round';
      airDrawCtx.beginPath();
      airDrawCtx.moveTo(air.lastPt.x, air.lastPt.y);
      airDrawCtx.lineTo(pt.x, pt.y);
      airDrawCtx.stroke();
      air.lastPt = pt;
      emitPacket(dx, dy, 2);
    }
  });

  // Gyro Pad drag
  $('gyro-pad').addEventListener('pointermove', function (e) {
    if (e.buttons !== 1) return;
    var rect = $('gyro-pad').getBoundingClientRect();
    var nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    var ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    $('gyro-knob').style.transform = 'translate(' + (nx * 40) + 'px,' + (ny * 40) + 'px)';
    air.pos.x = Math.max(20, Math.min(840, air.pos.x + nx * 16));
    air.pos.y = Math.max(20, Math.min(220, air.pos.y + ny * 12));
    air.trail.push({ x: air.pos.x, y: air.pos.y, life: 0.7 });
    if (air.trail.length > 26) air.trail.shift();
    updateCoords();
    emitPacket(nx * 22, ny * 22, 4);
  });
  function resetGyro() { $('gyro-knob').style.transform = 'translate(0,0)'; }
  $('gyro-pad').addEventListener('pointerup', resetGyro);
  $('gyro-pad').addEventListener('pointerleave', resetGyro);

  (function airLoop() {
    airFxCtx.clearRect(0, 0, 860, 240);
    airFxCtx.strokeStyle = 'rgba(138,144,158,0.22)';
    airFxCtx.setLineDash([5, 5]);
    airFxCtx.beginPath(); airFxCtx.moveTo(430, 0); airFxCtx.lineTo(430, 240); airFxCtx.stroke();
    airFxCtx.setLineDash([]);

    for (var i = air.trail.length - 1; i >= 0; i--) {
      air.trail[i].life -= 0.04;
      if (air.trail[i].life <= 0) air.trail.splice(i, 1);
    }
    for (var j = 1; j < air.trail.length; j++) {
      airFxCtx.strokeStyle = 'rgba(255,77,0,' + air.trail[j].life + ')';
      airFxCtx.lineWidth = 1.5 + air.trail[j].life * 6;
      airFxCtx.lineCap = 'round';
      airFxCtx.beginPath();
      airFxCtx.moveTo(air.trail[j - 1].x, air.trail[j - 1].y);
      airFxCtx.lineTo(air.trail[j].x, air.trail[j].y);
      airFxCtx.stroke();
    }
    airFxCtx.fillStyle = air.mode === 'laser' ? '#FF4D00' : air.mode === 'gyro' ? '#00E599' : air.color;
    airFxCtx.beginPath();
    airFxCtx.arc(air.pos.x, air.pos.y, air.mode === 'laser' ? 6 : 4.5, 0, Math.PI * 2);
    airFxCtx.fill();
    if (air.mode === 'laser') {
      airFxCtx.strokeStyle = 'rgba(255,77,0,0.45)';
      airFxCtx.lineWidth = 2;
      airFxCtx.beginPath();
      airFxCtx.arc(air.pos.x, air.pos.y, 13, 0, Math.PI * 2);
      airFxCtx.stroke();
    }
    requestAnimationFrame(airLoop);
  })();

  /* ----------------------------------------------------------------
     7. LAB-03: Nothing OS 4×2 Dot-Matrix Music Widget
     ---------------------------------------------------------------- */
  var TRACKS = [
    {
      title: 'DOT MATRIX NIGHTS',
      artist: 'SCHUSAN // OFFLINE MIX',
      lyrics: [
        'Zero ads, zero cloud, only pure local sound',
        '4×2 matrix glowing on an AMOLED ground',
        'Ultra ECO active, battery barely ticks down',
        'Offline lyrics cached straight from NothingMusicLyrics/',
      ],
    },
    {
      title: 'SIGNAL AT 48 KHZ',
      artist: 'MULTIHEADPHONE LAB',
      lyrics: [
        'Ultrasonic chirp across the living room floor',
        'Twenty phones locked tight with a single QR',
        'Zero drift, zero echo, stereo split clean',
        'Every wireless sink aligned inside one stream',
      ],
    },
    {
      title: 'POKHARA CIRCUIT',
      artist: 'STM32 // LATE BUILD',
      lyrics: [
        'Copper traces humming underneath the workbench light',
        'USB-C Altium layout passed DRC tonight',
        'Bare-metal C clock rising with the morning breeze',
        'From silicon to pure HTML with tactile ease',
      ],
    },
  ];
  var nw = { idx: 0, playing: true, eco: false, progress: 28 };

  // Build 14×7 dot-matrix bars DOM once
  var nwBarsEl = $('nw-bars');
  var nwCols = [];
  for (var c = 0; c < 14; c++) {
    var col = document.createElement('div');
    col.className = 'nw-col';
    var dots = [];
    for (var r = 0; r < 7; r++) {
      var d = document.createElement('span');
      d.className = 'nw-dot';
      col.appendChild(d);
      dots.push(d);
    }
    nwBarsEl.appendChild(col);
    nwCols.push(dots);
  }

  function renderWidget() {
    var tr = TRACKS[nw.idx];
    $('nw-title').textContent = tr.title;
    $('nw-artist').textContent = tr.artist;
    var lIdx = Math.min(tr.lyrics.length - 1, Math.floor((nw.progress / 100) * tr.lyrics.length));
    $('nw-lyric-text').textContent = tr.lyrics[lIdx];
    $('nw-progress-fill').style.width = nw.progress + '%';
    $('nw-disc').classList.toggle('spinning', nw.playing);
    $('nw-play').textContent = nw.playing ? '❚❚' : '▶';
    $('nw-card').classList.toggle('eco', nw.eco);
    $('nw-eco-btn').textContent = 'ULTRA ECO: ' + (nw.eco ? 'ON' : 'OFF');
    $('nw-eco-btn').classList.toggle('active-mint', nw.eco);
    $('nw-mode-label').innerHTML = '<i class="swatch" style="background:' + (nw.eco ? '#8A909E' : '#FF4D00') + '"></i>' + (nw.eco ? 'ULTRA ECO // AMOLED 0.4% / HR' : 'MEDIASESSION // 4×2 WIDGET');
    $('nw-battery').textContent = nw.eco ? '68% · +18h' : '68% · 1.2%/HR';
    $('nw-draw-val').textContent = nw.eco ? '0.4% / hr' : '1.2% / hr';
    $('nw-draw-sub').textContent = nw.eco ? 'Refresh throttled · Pure #000 pixels' : '60 FPS visualizer · Dynamic accents';
  }
  renderWidget();

  function tickWidgetBars() {
    if (!nw.playing) return;
    nw.progress = nw.progress >= 100 ? 0 : nw.progress + (nw.eco ? 2.4 : 1.4);
    var now = Date.now() * 0.004;
    for (var i = 0; i < 14; i++) {
      var lvl = Math.max(1, Math.min(7, Math.round(2 + Math.abs(Math.sin(now + i * 0.7)) * 5)));
      for (var j = 0; j < 7; j++) {
        nwCols[i][j].className = 'nw-dot' + (j < lvl ? (j >= 5 ? ' peak' : ' on') : '');
      }
    }
    renderWidget();
  }
  var nwTimer = setInterval(tickWidgetBars, 160);

  $('nw-eco-btn').addEventListener('click', function () {
    nw.eco = !nw.eco;
    sfx.toggle(nw.eco);
    clearInterval(nwTimer);
    nwTimer = setInterval(tickWidgetBars, nw.eco ? 380 : 160);
    renderWidget();
  });
  $('nw-play').addEventListener('click', function () { nw.playing = !nw.playing; sfx.click(); renderWidget(); });
  $('nw-prev').addEventListener('click', function () { nw.idx = (nw.idx - 1 + TRACKS.length) % TRACKS.length; nw.progress = 0; sfx.tick(); renderWidget(); });
  $('nw-next').addEventListener('click', function () { nw.idx = (nw.idx + 1) % TRACKS.length; nw.progress = 0; sfx.tick(); renderWidget(); });

  /* ----------------------------------------------------------------
     8. LAB-04: SUJAN.OS Interactive Terminal + Matrix Rain
     ---------------------------------------------------------------- */
  var TERM_CMDS = ['help', 'whoami', 'neofetch', 'ls', 'projects', 'open', 'skills', 'contact', 'theme', 'sfx', 'matrix', 'overclock', 'clear'];
  var termHistory = [];
  var termHistIdx = -1;
  var termOut = $('term-output');

  var promptRow = document.createElement('div');
  promptRow.className = 'term-prompt';
  promptRow.innerHTML = '<span>sujan@sujan219:~$</span><input id="term-input" type="text" placeholder="type a command..." autocomplete="off" spellcheck="false" />';
  termOut.appendChild(promptRow);
  var termInput = $('term-input');

  function termPrint(text, cls) {
    var div = document.createElement('div');
    div.className = 'term-line' + (cls ? ' ' + cls : '');
    div.textContent = text;
    termOut.insertBefore(div, promptRow);
    termOut.scrollTop = termOut.scrollHeight;
  }

  termPrint('SUJAN.OS v2.6 — Pure HTML/CSS/JS Developer Shell (sujan219.com.np)', 'accent');
  termPrint('Type "help" for commands, or try "neofetch", "projects", "matrix".');

  var matrixTimer = null;
  function runMatrix() {
    var canvas = $('matrix-canvas');
    var ctx = canvas.getContext('2d');
    canvas.classList.remove('hidden');
    var cols = Math.floor(canvas.width / 14);
    var drops = [];
    for (var i = 0; i < cols; i++) drops.push(Math.random() * 10);
    var chars = '01SUJANOSWASAPISTM32KOTLIN';
    clearInterval(matrixTimer);
    matrixTimer = setInterval(function () {
      ctx.fillStyle = 'rgba(9,10,12,0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00E599';
      ctx.font = '12px "JetBrains Mono", monospace';
      for (var j = 0; j < drops.length; j++) {
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], j * 14, drops[j] * 14);
        if (drops[j] * 14 > canvas.height && Math.random() > 0.96) drops[j] = 0;
        else drops[j]++;
      }
    }, 55);
    setTimeout(function () {
      clearInterval(matrixTimer);
      canvas.classList.add('hidden');
    }, 3600);
  }

  function runCommand(raw) {
    var trimmed = raw.trim();
    if (!trimmed) return;
    sfx.tick();
    termHistory.unshift(trimmed);
    termHistIdx = -1;
    termPrint('sujan@sujan219:~$ ' + trimmed, 'cmd');

    var parts = trimmed.split(/\s+/);
    var cmd = parts[0].toLowerCase();
    var arg = parts.slice(1).join(' ').toLowerCase();

    if (cmd === 'clear') {
      termOut.querySelectorAll('.term-line').forEach(function (el) { el.remove(); });
      return;
    }
    if (cmd === 'help') {
      termPrint('Available commands:', 'mint');
      termPrint('  whoami | neofetch | projects | open <id> | skills');
      termPrint('  contact | theme | sfx | matrix | overclock | clear');
      return;
    }
    if (cmd === 'whoami') {
      termPrint(PROFILE.name + ' (' + PROFILE.handle + ')', 'accent');
      termPrint(PROFILE.headline);
      termPrint('Location: ' + PROFILE.location + ' | Domain: ' + PROFILE.domain);
      return;
    }
    if (cmd === 'neofetch') {
      termPrint('   ▄▀▀▀▀▀▄     sujan@sujan219.com.np', 'mint');
      termPrint('   ▀▄▄▄▄▄▀     ─────────────────────────────', 'mint');
      termPrint('   ▄▄▄▄▄█      OS: SUJAN.OS v2.6 (Pure HTML/CSS/JS)');
      termPrint('   ▀▀▀▀▀▀      Projects: 13 shipped (8 public GitHub repos)');
      termPrint('               Layers: Systems · Android · Full-Stack · HW');
      termPrint('               Stack: C# · Kotlin · Python · JS · C');
      termPrint('               Dependencies: ZERO (no frameworks!)');
      return;
    }
    if (cmd === 'ls' || cmd === 'projects') {
      PROJECTS.forEach(function (p) {
        termPrint('  [' + p.code + '] ' + p.id.padEnd(22) + ' ' + p.name + ' (' + p.year + ')', p.featured ? 'accent' : '');
      });
      termPrint('Tip: run "open multiheadphone" or "open airmouse" to inspect.', 'mint');
      return;
    }
    if (cmd === 'open') {
      var found = PROJECTS.find(function (p) {
        return p.id === arg || p.code.toLowerCase() === arg || (arg && p.name.toLowerCase().indexOf(arg) !== -1);
      });
      if (!found || !arg) {
        termPrint('Usage: open <project-id>. Try "projects" to see all IDs.');
      } else {
        termPrint('Opening dossier for ' + found.name + ' (' + found.code + ')...', 'mint');
        openModal(found.id);
      }
      return;
    }
    if (cmd === 'skills') {
      ['systems', 'mobile', 'web', 'hardware'].forEach(function (layer) {
        var names = SKILL_NODES.filter(function (s) { return s.layer === layer; }).map(function (s) { return s.name; }).join(', ');
        termPrint('  ' + layer.toUpperCase().padEnd(10) + ' → ' + names);
      });
      return;
    }
    if (cmd === 'contact') {
      termPrint('Email  : ' + PROFILE.email, 'mint');
      termPrint('GitHub : ' + PROFILE.github);
      termPrint('Site   : https://' + PROFILE.domain);
      termPrint('Zone   : ' + PROFILE.location + ' (UTC+5:45)');
      return;
    }
    if (cmd === 'theme') { toggleTheme(); termPrint('Theme polarity flipped.', 'mint'); return; }
    if (cmd === 'sfx') { toggleSfx(); termPrint('Tactile Web Audio SFX toggled.', 'mint'); return; }
    if (cmd === 'matrix') { runMatrix(); termPrint('Entering the signal matrix (3.6s)...', 'mint'); return; }
    if (cmd === 'overclock') { toggleOverclock(); termPrint('Telemetry overclock mode toggled!', 'accent'); return; }
    termPrint('Command not found: "' + cmd + '". Type "help" for available commands.');
  }

  termInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      runCommand(termInput.value);
      termInput.value = '';
    } else if (e.key === 'Tab') {
      e.preventDefault();
      var m = TERM_CMDS.find(function (c) { return c.indexOf(termInput.value.toLowerCase()) === 0; });
      if (m) termInput.value = m;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!termHistory.length) return;
      termHistIdx = Math.min(termHistory.length - 1, termHistIdx + 1);
      termInput.value = termHistory[termHistIdx];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (termHistIdx <= 0) { termHistIdx = -1; termInput.value = ''; }
      else { termHistIdx--; termInput.value = termHistory[termHistIdx]; }
    }
  });

  document.querySelectorAll('.chip-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { runCommand(btn.dataset.cmd); });
  });

  /* ----------------------------------------------------------------
     9. Project Archive (Filter, Search, Grid / Timeline) & Dossier Modal
     ---------------------------------------------------------------- */
  function schematicSvg(type, code) {
    var inner = (SCHEMATICS[type] || SCHEMATICS.pcb)();
    return (
      '<div class="schematic-wrap dot-surface">' +
        '<span class="schematic-tag">● ' + escapeHtml(code) + ' VERIFIED</span>' +
        '<svg viewBox="0 0 360 180" style="width:100%;max-height:165px" fill="none">' + inner + '</svg>' +
      '</div>'
    );
  }

  function renderProjects() {
    var q = state.projQuery.trim().toLowerCase();
    var list = PROJECTS.filter(function (p) {
      if (state.projCat !== 'all' && p.category !== state.projCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().indexOf(q) !== -1 ||
        p.tagline.toLowerCase().indexOf(q) !== -1 ||
        p.code.toLowerCase().indexOf(q) !== -1 ||
        p.stack.some(function (s) { return s.toLowerCase().indexOf(q) !== -1; })
      );
    });

    if (!list.length) {
      $('projects-grid').innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:48px;border:1px dashed var(--border-strong);border-radius:16px" class="mono-muted">No projects match &ldquo;' + escapeHtml(state.projQuery) + '&rdquo;.</div>';
      return;
    }

    $('projects-grid').innerHTML = list
      .map(function (p) {
        var media = p.images && p.images.length
          ? '<img src="' + escapeHtml(p.images[0].src) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" />'
          : schematicSvg(p.visualType, p.code);
        var chips = p.stack.slice(0, 4).map(function (t) { return '<span class="stack-chip">' + escapeHtml(t) + '</span>'; }).join('');
        var extra = p.stack.length > 4 ? '<span class="stack-chip">+' + (p.stack.length - 4) + '</span>' : '';
        var demo = p.demoTab ? '<button type="button" class="mini-btn demo" data-demo="' + p.demoTab + '">Live Demo</button>' : '';
        var repo = p.githubUrl
          ? '<a href="' + escapeHtml(p.githubUrl) + '" target="_blank" rel="noreferrer" class="mini-btn" data-stop="1">Repo</a>'
          : '<span class="mono-dim">Local Build</span>';

        return (
          '<article class="proj-card" data-open="' + p.id + '">' +
            '<div class="proj-media">' +
              media +
              '<div class="proj-badges"><span class="code-badge">' + escapeHtml(p.code) + '</span>' + (p.featured ? '<span class="feat-badge">Featured</span>' : '') + '</div>' +
            '</div>' +
            '<div class="proj-body">' +
              '<div class="proj-meta"><span>' + escapeHtml(p.categoryLabel) + '</span><span>' + escapeHtml(p.status) + '</span></div>' +
              '<h3 class="proj-name">' + escapeHtml(p.name) + '</h3>' +
              '<p class="proj-tagline">' + escapeHtml(p.tagline) + '</p>' +
              '<div class="proj-stack">' + chips + extra + '</div>' +
              '<div class="proj-foot"><div class="proj-links">' + demo + repo + '</div><span class="mono-muted">Dossier ↗</span></div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    $('projects-grid').querySelectorAll('[data-open]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-stop]')) return;
        var demoBtn = e.target.closest('[data-demo]');
        if (demoBtn) { sfx.click(); scrollToLab(demoBtn.dataset.demo); return; }
        sfx.click();
        openModal(card.dataset.open);
      });
    });
  }

  function renderTimeline() {
    $('projects-timeline').innerHTML = TIMELINE
      .map(function (item) {
        var tags = item.tags.map(function (t) { return '<span class="stack-chip">' + escapeHtml(t) + '</span>'; }).join('');
        return (
          '<div class="tl-item">' +
            '<div class="tl-head"><span class="tl-period">' + escapeHtml(item.period) + '</span><span class="mono-mint">' + escapeHtml(item.subtitle) + '</span></div>' +
            '<h3 class="tl-title">' + escapeHtml(item.title) + '</h3>' +
            '<p class="tl-desc">' + escapeHtml(item.description) + '</p>' +
            '<div class="proj-stack" style="margin-top:0">' + tags + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  renderProjects();
  renderTimeline();

  document.querySelectorAll('.filter-pill').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfx.tick();
      state.projCat = btn.dataset.cat;
      document.querySelectorAll('.filter-pill').forEach(function (b) { b.classList.toggle('active', b === btn); });
      renderProjects();
    });
  });

  $('project-search').addEventListener('input', function (e) {
    state.projQuery = e.target.value;
    renderProjects();
  });

  document.querySelectorAll('.view-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      sfx.tick();
      state.projView = btn.dataset.view;
      document.querySelectorAll('.view-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
      var isGrid = state.projView === 'grid';
      $('projects-controls').classList.toggle('hidden', !isGrid);
      $('projects-grid').classList.toggle('hidden', !isGrid);
      $('projects-timeline').classList.toggle('hidden', isGrid);
    });
  });

  // Modal Dossier
  function renderModal() {
    var p = PROJECTS.find(function (x) { return x.id === state.modalProjectId; });
    if (!p) return;
    $('modal-code').textContent = p.code;
    $('modal-sub').textContent = p.categoryLabel + ' // ' + p.status;

    var mediaHtml;
    if (p.images && p.images.length) {
      var img = p.images[state.modalImgIdx] || p.images[0];
      var dots = p.images.length > 1
        ? '<div class="gallery-dots">' + p.images.map(function (_, i) {
            return '<button type="button" class="gallery-dot' + (i === state.modalImgIdx ? ' active' : '') + '" data-img="' + i + '" aria-label="Screenshot ' + (i + 1) + '"></button>';
          }).join('') + '</div>'
        : '';
      mediaHtml = '<div class="modal-media"><img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '" /><div class="modal-caption"><span>' + escapeHtml(img.caption) + '</span>' + dots + '</div></div>';
    } else {
      mediaHtml = '<div class="modal-media" style="height:220px">' + schematicSvg(p.visualType, p.code) + '</div>';
    }

    var metricsHtml = p.metrics.map(function (m) {
      return '<div class="metric-card"><div class="metric-val mint" style="font-size:15px">' + escapeHtml(m.value) + '</div><div class="metric-lbl">' + escapeHtml(m.label) + '</div></div>';
    }).join('');
    var highlightsHtml = p.highlights.map(function (h) { return '<li>' + escapeHtml(h) + '</li>'; }).join('');
    var stackHtml = p.stack.map(function (s) { return '<span class="stack-chip">' + escapeHtml(s) + '</span>'; }).join('');
    var actions = '';
    if (p.demoTab) actions += '<button type="button" id="modal-demo-btn" class="btn-primary small">Try Live Demo</button>';
    if (p.githubUrl) actions += '<a href="' + escapeHtml(p.githubUrl) + '" target="_blank" rel="noreferrer" class="btn-secondary small">Source Code ↗</a>';
    else actions += '<span class="btn-ghost small">Local / Private Build</span>';

    $('modal-body').innerHTML =
      mediaHtml +
      '<div class="modal-top-row">' +
        '<div><h2 id="modal-title" class="modal-title">' + escapeHtml(p.name) + '</h2><p class="proj-tagline">' + escapeHtml(p.tagline) + '</p></div>' +
        '<div class="lab-actions">' + actions + '</div>' +
      '</div>' +
      '<div class="modal-metrics">' + metricsHtml + '</div>' +
      '<div class="modal-deep">' +
        '<div class="deep-card"><h4 class="accent">Problem Solved</h4><p>' + escapeHtml(p.problem) + '</p></div>' +
        '<div class="deep-card"><h4 style="color:var(--cyan)">Architecture</h4><p>' + escapeHtml(p.architecture) + '</p></div>' +
      '</div>' +
      '<div style="margin-top:18px"><div class="mono-dim">Key Engineering Highlights</div><ul class="highlights-grid">' + highlightsHtml + '</ul></div>' +
      '<div class="proj-stack">' + stackHtml + '</div>';

    $('modal-body').querySelectorAll('[data-img]').forEach(function (dot) {
      dot.addEventListener('click', function () {
        sfx.tick();
        state.modalImgIdx = Number(dot.dataset.img);
        renderModal();
      });
    });
    var dBtn = $('modal-demo-btn');
    if (dBtn) {
      dBtn.addEventListener('click', function () {
        sfx.click();
        closeModal();
        scrollToLab(p.demoTab);
      });
    }
  }

  function openModal(id) {
    state.modalProjectId = id;
    state.modalImgIdx = 0;
    renderModal();
    $('project-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    state.modalProjectId = null;
    $('project-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function stepModal(dir) {
    var idx = PROJECTS.findIndex(function (p) { return p.id === state.modalProjectId; });
    if (idx === -1) return;
    state.modalProjectId = PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length].id;
    state.modalImgIdx = 0;
    sfx.tick();
    renderModal();
  }

  $('modal-close').addEventListener('click', function () { sfx.click(); closeModal(); });
  $('modal-prev').addEventListener('click', function () { stepModal(-1); });
  $('modal-next').addEventListener('click', function () { stepModal(1); });
  $('project-modal').addEventListener('click', function (e) { if (e.target === $('project-modal')) closeModal(); });

  /* ----------------------------------------------------------------
     10. Interactive Skills Circuit
     ---------------------------------------------------------------- */
  var LAYERS = [
    { id: 'systems', title: 'Systems & Native', code: 'L01' },
    { id: 'mobile', title: 'Android & Mobile', code: 'L02' },
    { id: 'web', title: 'Full-Stack Web', code: 'L03' },
    { id: 'hardware', title: 'AI, Vision & HW', code: 'L04' },
  ];

  function renderSkills() {
    $('skills-grid').innerHTML = LAYERS
      .map(function (layer) {
        var nodes = SKILL_NODES.filter(function (s) { return s.layer === layer.id; });
        var nodesHtml = nodes
          .map(function (n) {
            return (
              '<button type="button" class="skill-node' + (n.id === state.selectedSkillId ? ' active' : '') + '" data-skill="' + n.id + '">' +
                '<div class="node-top"><span class="node-dot"></span><span class="node-lvl">' + escapeHtml(n.level) + '</span></div>' +
                '<div class="node-name">' + escapeHtml(n.name) + '</div>' +
                '<div class="node-count">' + n.projectIds.length + ' build' + (n.projectIds.length > 1 ? 's' : '') + '</div>' +
              '</button>'
            );
          })
          .join('');
        return '<div class="skill-layer"><div class="layer-head"><span><strong class="accent">' + layer.code + '</strong> ' + escapeHtml(layer.title) + '</span><span>' + nodes.length + ' NODES</span></div><div class="layer-nodes">' + nodesHtml + '</div></div>';
      })
      .join('');

    $('skills-grid').querySelectorAll('[data-skill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sfx.tick();
        state.selectedSkillId = btn.dataset.skill;
        renderSkills();
      });
    });

    var active = SKILL_NODES.find(function (s) { return s.id === state.selectedSkillId; }) || SKILL_NODES[0];
    var proofs = PROJECTS.filter(function (p) { return active.projectIds.indexOf(p.id) !== -1; });
    $('skills-inspector').innerHTML =
      '<div class="deck-header"><span class="mono-mint">TRACE INSPECTOR // ACTIVE</span><span class="code-badge" style="background:var(--accent-soft)">' + escapeHtml(active.level) + '</span></div>' +
      '<h3 class="inspector-title">' + escapeHtml(active.name) + '</h3>' +
      '<p class="inspector-summary">' + escapeHtml(active.summary) + '</p>' +
      '<div class="mono-dim">Verified Builds (' + proofs.length + ')</div>' +
      '<div class="proof-list">' +
        proofs.map(function (p) {
          return '<button type="button" class="proof-item" data-proof="' + p.id + '"><div><div class="proof-name"><span class="mint">●</span> ' + escapeHtml(p.name) + '</div><div class="mono-dim" style="margin-top:2px">' + escapeHtml(p.code) + ' · ' + escapeHtml(p.status) + '</div></div><span class="mono-muted">↗</span></button>';
        }).join('') +
      '</div>';

    $('skills-inspector').querySelectorAll('[data-proof]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sfx.click();
        openModal(btn.dataset.proof);
      });
    });
  }
  renderSkills();

  /* ----------------------------------------------------------------
     11. Contact Signal (Copy Email + mailto Composer)
     ---------------------------------------------------------------- */
  $('btn-copy-email').addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(PROFILE.email).catch(function () {});
    sfx.toggle(true);
    $('btn-copy-email').textContent = '✓ Copied';
    setTimeout(function () { $('btn-copy-email').textContent = 'Copy'; }, 2200);
  });

  $('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    sfx.click();
    var name = $('cf-name').value.trim() || 'Portfolio Visitor';
    var subject = $('cf-subject').value.trim() || 'Hello Sujan';
    var msg = $('cf-message').value.trim();
    var body = 'Hi Sujan,\n\n' + msg + '\n\n— ' + name;
    if (navigator.clipboard) navigator.clipboard.writeText('To: ' + PROFILE.email + '\nSubject: ' + subject + '\n\n' + body).catch(function () {});
    $('cf-notice').classList.remove('hidden');
    window.location.href = 'mailto:' + PROFILE.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setTimeout(function () { $('cf-notice').classList.add('hidden'); }, 4500);
  });

  /* ----------------------------------------------------------------
     12. Command Palette (Ctrl+K / Cmd+K)
     ---------------------------------------------------------------- */
  function buildPaletteItems() {
    var items = [
      { group: 'Interactive Lab', label: 'MultiHeadphone Sync Simulator', hint: 'LAB-01', action: function () { scrollToLab('audio'); } },
      { group: 'Interactive Lab', label: 'AirMouse Multi-Display Overlay', hint: 'LAB-02', action: function () { scrollToLab('airmouse'); } },
      { group: 'Interactive Lab', label: 'Nothing Dot-Matrix Music Widget', hint: 'LAB-03', action: function () { scrollToLab('widget'); } },
      { group: 'Interactive Lab', label: 'SUJAN.OS Interactive Terminal', hint: 'LAB-04', action: function () { scrollToLab('terminal'); } },
      { group: 'System', label: 'Toggle Theme (Obsidian / Daylight)', hint: 'THEME', action: toggleTheme },
      { group: 'System', label: 'Toggle Tactile Sound Effects', hint: 'SFX', action: toggleSfx },
      { group: 'System', label: 'Copy Email (' + PROFILE.email + ')', hint: 'COPY', action: function () { if (navigator.clipboard) navigator.clipboard.writeText(PROFILE.email).catch(function () {}); } },
      { group: 'Easter Egg', label: 'Toggle Overclock Telemetry Mode', hint: 'BOOST', action: toggleOverclock },
    ];
    PROJECTS.forEach(function (p) {
      items.push({ group: 'Projects (13)', label: p.name, hint: p.code, action: function () { openModal(p.id); } });
    });
    return items;
  }

  var paletteFiltered = [];
  function renderPalette() {
    var q = $('palette-input').value.trim().toLowerCase();
    paletteFiltered = buildPaletteItems().filter(function (i) {
      if (!q) return true;
      return i.label.toLowerCase().indexOf(q) !== -1 || i.group.toLowerCase().indexOf(q) !== -1 || i.hint.toLowerCase().indexOf(q) !== -1;
    });
    if (state.paletteIdx >= paletteFiltered.length) state.paletteIdx = 0;

    if (!paletteFiltered.length) {
      $('palette-list').innerHTML = '<div style="text-align:center;padding:28px" class="mono-muted">No matching commands or projects.</div>';
      return;
    }

    $('palette-list').innerHTML = paletteFiltered
      .map(function (i, idx) {
        return (
          '<button type="button" class="palette-item' + (idx === state.paletteIdx ? ' active' : '') + '" data-pidx="' + idx + '">' +
            '<div><div>' + escapeHtml(i.label) + '</div><div class="palette-group">' + escapeHtml(i.group) + '</div></div>' +
            '<span class="palette-hint">' + escapeHtml(i.hint) + ' →</span>' +
          '</button>'
        );
      })
      .join('');

    $('palette-list').querySelectorAll('[data-pidx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = paletteFiltered[Number(btn.dataset.pidx)];
        if (item) { sfx.click(); closePalette(); item.action(); }
      });
    });
  }

  function openPalette() {
    state.paletteOpen = true;
    state.paletteIdx = 0;
    $('palette-input').value = '';
    $('cmd-palette').classList.remove('hidden');
    renderPalette();
    setTimeout(function () { $('palette-input').focus(); }, 20);
  }

  function closePalette() {
    state.paletteOpen = false;
    $('cmd-palette').classList.add('hidden');
  }

  $('btn-palette').addEventListener('click', function () { sfx.click(); openPalette(); });
  $('btn-footer-palette').addEventListener('click', function () { sfx.click(); openPalette(); });
  $('cmd-palette').addEventListener('click', function (e) { if (e.target === $('cmd-palette')) closePalette(); });
  $('palette-input').addEventListener('input', function () { state.paletteIdx = 0; renderPalette(); });

  window.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.paletteOpen) closePalette(); else openPalette();
      return;
    }
    if (state.paletteOpen) {
      if (e.key === 'Escape') closePalette();
      else if (e.key === 'ArrowDown') { e.preventDefault(); state.paletteIdx = Math.min(paletteFiltered.length - 1, state.paletteIdx + 1); renderPalette(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); state.paletteIdx = Math.max(0, state.paletteIdx - 1); renderPalette(); }
      else if (e.key === 'Enter' && paletteFiltered[state.paletteIdx]) {
        e.preventDefault();
        sfx.click();
        var item = paletteFiltered[state.paletteIdx];
        closePalette();
        item.action();
      }
      return;
    }
    if (state.modalProjectId) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') stepModal(-1);
      else if (e.key === 'ArrowRight') stepModal(1);
    }
  });
})();
