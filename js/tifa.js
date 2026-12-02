/* =========================================================
   Jeah · Seventh Heaven — embers, reveals, and an original
   generated background track ("Midgar Nocturne").
   No libraries, no external requests.
   ========================================================= */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     Embers — lightweight canvas, pre-rendered glow sprites
     --------------------------------------------------------- */
  (function embers() {
    var canvas = document.getElementById("embers");
    if (!canvas || reduceMotion) return;

    var g = canvas.getContext("2d", { alpha: true });
    if (!g) return;

    var dpr = 1;
    var width = 0;
    var height = 0;
    var particles = [];
    var sprites = [];
    var raf = 0;
    var last = 0;
    var running = false;

    var COLORS = [
      "242,181,107", // amber
      "224,72,63", // tifa red
      "111,224,192" // mako
    ];

    function makeSprite(rgb) {
      var size = 64;
      var sprite = document.createElement("canvas");
      sprite.width = sprite.height = size;
      var c = sprite.getContext("2d");
      var grad = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, "rgba(" + rgb + ",1)");
      grad.addColorStop(0.32, "rgba(" + rgb + ",0.5)");
      grad.addColorStop(1, "rgba(" + rgb + ",0)");
      c.fillStyle = grad;
      c.fillRect(0, 0, size, size);
      return sprite;
    }

    function spawn(randomY) {
      var colorIndex = Math.random() < 0.72 ? 0 : Math.random() < 0.75 ? 1 : 2;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 24 + Math.random() * 40,
        size: 0.5 + Math.random() * 2.1,
        vy: 8 + Math.random() * 20,
        vx: (Math.random() - 0.5) * 6,
        sway: 8 + Math.random() * 26,
        swaySpeed: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.42,
        flicker: 0.6 + Math.random() * 1.6,
        sprite: sprites[colorIndex]
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      var target = Math.max(24, Math.min(70, Math.round((width * height) / 24000)));
      while (particles.length < target) particles.push(spawn(true));
      if (particles.length > target) particles.length = target;
    }

    function draw(now) {
      raf = 0;
      if (!running) return;
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      g.clearRect(0, 0, width, height);
      g.globalCompositeOperation = "lighter";

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y -= p.vy * dt;
        p.x += (p.vx + Math.sin(now * 0.001 * p.swaySpeed + p.phase) * p.sway) * dt;

        if (p.y < -30) {
          particles[i] = spawn(false);
          continue;
        }
        if (p.x < -30) p.x = width + 30;
        else if (p.x > width + 30) p.x = -30;

        var flicker = 0.72 + 0.28 * Math.sin(now * 0.001 * p.flicker + p.phase);
        var s = p.size * 11;
        g.globalAlpha = p.alpha * flicker;
        g.drawImage(p.sprite, p.x - s / 2, p.y - s / 2, s, s);
      }

      g.globalAlpha = 1;
      raf = window.requestAnimationFrame(draw);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      if (!raf) raf = window.requestAnimationFrame(draw);
    }

    function stop() {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    for (var c = 0; c < COLORS.length; c++) sprites.push(makeSprite(COLORS[c]));

    var resizeTimer = 0;
    window.addEventListener(
      "resize",
      function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 180);
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });

    resize();
    start();
  })();

  /* ---------------------------------------------------------
     Scroll: progress bar, header state, reveal on scroll
     --------------------------------------------------------- */
  (function scrollFx() {
    var bar = document.querySelector(".progress");
    var topbar = document.querySelector(".topbar");
    var doc = document.documentElement;
    var ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || doc.scrollTop;
        var max = doc.scrollHeight - doc.clientHeight;
        if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
        if (topbar) topbar.classList.toggle("is-scrolled", y > 12);
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var nodes = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add("is-visible");
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add("is-visible");
            io.unobserve(entries[j].target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    for (var k = 0; k < nodes.length; k++) io.observe(nodes[k]);
  })();

  /* ---------------------------------------------------------
     WeChat contact — copy the ID, then try to open the app
     --------------------------------------------------------- */
  (function wechat() {
    var btn = document.getElementById("wechat");
    if (!btn) return;

    var id = btn.getAttribute("data-id") || "";
    var hint = document.getElementById("contact-hint");
    var defaultHint = hint ? hint.textContent : "";
    var resetTimer = 0;

    function legacyCopy() {
      try {
        var field = document.createElement("textarea");
        field.value = id;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "-1000px";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        var ok = document.execCommand("copy");
        field.remove();
        return ok;
      } catch (e) {
        return false;
      }
    }

    function copy() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(id).then(
          function () {
            return true;
          },
          function () {
            return legacyCopy();
          }
        );
      }
      return Promise.resolve(legacyCopy());
    }

    function openWeChat() {
      var frame = document.createElement("iframe");
      frame.style.display = "none";
      frame.setAttribute("aria-hidden", "true");
      frame.src = "weixin://";
      document.body.appendChild(frame);
      window.setTimeout(function () {
        frame.remove();
      }, 1600);
    }

    btn.addEventListener("click", function () {
      copy().then(function (ok) {
        if (!hint) return;
        hint.textContent = ok
          ? "微信号已复制，正在打开微信…"
          : "复制失败，请手动复制：" + id;
        hint.classList.toggle("is-error", !ok);
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          hint.textContent = defaultHint;
          hint.classList.remove("is-error");
        }, 3600);
      });
      openWeChat();
    });
  })();

  /* ---------------------------------------------------------
     Background music — "Midgar Nocturne", written for this page
     and synthesised with the Web Audio API. No audio files.
     --------------------------------------------------------- */
  (function music() {
    var btn = document.getElementById("music");
    if (!btn) return;

    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      btn.hidden = true;
      return;
    }

    var stateLabel = btn.querySelector(".music__state");
    var ctx = null;
    var master = null;
    var send = null;
    var timer = null;
    var suspendTimer = null;
    var nextTime = 0;
    var step = 0;
    var playing = false;
    var armed = false;

    var BPM = 60;
    var EIGHTH = 60 / BPM / 2; // 0.5s
    var BEATS_PER_BAR = 8;

    // Dm – Bb – F – C, two bars each. MIDI note numbers.
    var BARS = [
      { bass: 38, pad: [50, 57, 62, 65], notes: [62, 65, 69, 74, 69, 65, 62, 57] },
      { bass: 38, pad: [50, 57, 62, 65], notes: [74, null, 69, 65, null, 62, 65, 69] },
      { bass: 34, pad: [46, 53, 58, 62], notes: [58, 62, 65, 70, 65, 62, 58, 53] },
      { bass: 34, pad: [46, 53, 58, 62], notes: [70, null, 65, 62, null, 58, 62, 65] },
      { bass: 41, pad: [41, 48, 53, 57], notes: [53, 57, 60, 65, 69, 65, 60, 57] },
      { bass: 41, pad: [41, 48, 53, 57], notes: [77, null, 72, 69, null, 65, 69, 72] },
      { bass: 36, pad: [48, 55, 60, 64], notes: [60, 64, 67, 72, 67, 64, 60, 55] },
      { bass: 36, pad: [48, 55, 60, 64], notes: [76, null, 72, 67, null, 64, 67, 72] }
    ];

    function hz(midi) {
      return 440 * Math.pow(2, (midi - 69) / 12);
    }

    function makeImpulse(seconds, decay) {
      var rate = ctx.sampleRate;
      var length = Math.floor(rate * seconds);
      var buffer = ctx.createBuffer(2, length, rate);
      for (var ch = 0; ch < 2; ch++) {
        var data = buffer.getChannelData(ch);
        for (var i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
        }
      }
      return buffer;
    }

    function init() {
      ctx = new AudioCtx();

      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20;
      comp.knee.value = 24;
      comp.ratio.value = 2.5;
      comp.attack.value = 0.01;
      comp.release.value = 0.35;

      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(comp);
      comp.connect(ctx.destination);

      var convolver = ctx.createConvolver();
      convolver.buffer = makeImpulse(3.4, 2.8);
      var wet = ctx.createGain();
      wet.gain.value = 0.34;
      send = ctx.createGain();
      send.gain.value = 0.55;
      send.connect(convolver);
      convolver.connect(wet);
      wet.connect(master);
    }

    function output(node, pan) {
      if (pan !== undefined && ctx.createStereoPanner) {
        var panner = ctx.createStereoPanner();
        panner.pan.value = pan;
        node.connect(panner);
        panner.connect(master);
        panner.connect(send);
      } else {
        node.connect(master);
        node.connect(send);
      }
    }

    // Soft music-box bell
    function bell(time, midi, velocity, pan) {
      var freq = hz(midi);
      var amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, time);
      amp.gain.exponentialRampToValueAtTime(velocity, time + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, time + 2.5);

      var filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 4200;
      filter.Q.value = 0.6;

      var o1 = ctx.createOscillator();
      o1.type = "sine";
      o1.frequency.value = freq;
      o1.detune.value = (Math.random() - 0.5) * 6;

      var o2 = ctx.createOscillator();
      o2.type = "sine";
      o2.frequency.value = freq * 2;

      var o3 = ctx.createOscillator();
      o3.type = "sine";
      o3.frequency.value = freq * 3.01;

      var g2 = ctx.createGain();
      g2.gain.value = 0.14;
      var g3 = ctx.createGain();
      g3.gain.value = 0.04;

      o1.connect(filter);
      o2.connect(g2);
      g2.connect(filter);
      o3.connect(g3);
      g3.connect(filter);
      filter.connect(amp);
      output(amp, pan);

      o1.start(time);
      o2.start(time);
      o3.start(time);
      var end = time + 2.6;
      o1.stop(end);
      o2.stop(end);
      o3.stop(end);
    }

    // Warm, slowly breathing pad
    function pad(time, notes, duration) {
      notes.forEach(function (midi, index) {
        [0, 5].forEach(function (detune) {
          var osc = ctx.createOscillator();
          osc.type = "triangle";
          osc.frequency.value = hz(midi);
          osc.detune.value = detune * (index % 2 ? -1 : 1);

          var filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 820;

          var amp = ctx.createGain();
          amp.gain.setValueAtTime(0.0001, time);
          amp.gain.linearRampToValueAtTime(0.009, time + 1.8);
          amp.gain.setValueAtTime(0.009, time + duration - 1.6);
          amp.gain.linearRampToValueAtTime(0.0001, time + duration);

          osc.connect(filter);
          filter.connect(amp);
          amp.connect(master);
          amp.connect(send);

          osc.start(time);
          osc.stop(time + duration + 0.1);
        });
      });
    }

    function bass(time, midi, duration) {
      var osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = hz(midi);

      var amp = ctx.createGain();
      amp.gain.setValueAtTime(0.0001, time);
      amp.gain.linearRampToValueAtTime(0.085, time + 0.08);
      amp.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(amp);
      amp.connect(master);
      amp.connect(send);
      osc.start(time);
      osc.stop(time + duration + 0.05);
    }

    function scheduleStep(index, time) {
      var barIndex = Math.floor(index / BEATS_PER_BAR) % BARS.length;
      var beat = index % BEATS_PER_BAR;
      var bar = BARS[barIndex];

      if (beat === 0) {
        bass(time, bar.bass, EIGHTH * 7.5);
        if (barIndex % 2 === 0) pad(time, bar.pad, EIGHTH * 16);
      }

      var note = bar.notes[beat];
      if (note !== null) {
        var velocity = beat === 0 ? 0.1 : beat === 4 ? 0.075 : 0.05;
        velocity *= 0.85 + Math.random() * 0.3;
        bell(
          time + Math.random() * 0.012,
          note,
          velocity,
          Math.sin(index * 0.7) * 0.32
        );
      }
    }

    function scheduler() {
      if (!playing || !ctx) return;
      if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
      while (nextTime < ctx.currentTime + 0.25) {
        scheduleStep(step, nextTime);
        nextTime += EIGHTH;
        step++;
      }
    }

    function fadeTo(value, seconds) {
      if (!master) return;
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(value, now + seconds);
    }

    function updateUi() {
      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        (playing ? "暂停" : "播放") + "背景音乐 Midgar Nocturne"
      );
      if (stateLabel) stateLabel.textContent = playing ? "BGM · 正在播放" : "BGM · 点击播放";
    }

    function remember(on) {
      try {
        window.localStorage.setItem("jeah:bgm", on ? "on" : "off");
      } catch (e) {
        /* private mode — ignore */
      }
    }

    // iOS mutes Web Audio while the Ring/Silent switch is on unless the page
    // declares a "playback" audio session (Safari 16.4+; iOS 16.4+).
    function setAudioSession(active) {
      if (!navigator.audioSession) return;
      try {
        navigator.audioSession.type = active ? "playback" : "ambient";
      } catch (e) {
        /* older Safari — ignore */
      }
    }

    function play() {
      if (!ctx) init();
      setAudioSession(true);
      if (ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      window.clearTimeout(suspendTimer);
      playing = true;
      nextTime = ctx.currentTime + 0.12;
      if (!timer) timer = window.setInterval(scheduler, 40);
      scheduler();
      fadeTo(0.8, 0.9);
      updateUi();
    }

    function pause() {
      playing = false;
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (ctx && master) fadeTo(0.0001, 0.45);
      updateUi();
      window.clearTimeout(suspendTimer);
      suspendTimer = window.setTimeout(function () {
        if (!playing && ctx && ctx.state === "running") ctx.suspend().catch(function () {});
        if (!playing) setAudioSession(false);
      }, 2400);
    }

    function disarm() {
      if (!armed) return;
      armed = false;
      document.removeEventListener("pointerup", onFirstGesture, true);
      document.removeEventListener("touchend", onFirstGesture, true);
      document.removeEventListener("keydown", onFirstGesture, true);
    }

    function arm() {
      if (armed) return;
      armed = true;
      document.addEventListener("pointerup", onFirstGesture, true);
      document.addEventListener("touchend", onFirstGesture, true);
      document.addEventListener("keydown", onFirstGesture, true);
    }

    function onFirstGesture(event) {
      if (btn.contains(event.target)) return;
      disarm();
      play();
      remember(true);
    }

    btn.addEventListener("click", function () {
      disarm();
      if (playing) {
        pause();
        remember(false);
      } else {
        play();
        remember(true);
      }
    });

    // Safari never allows unprompted audio. Start on the first real
    // interaction instead, unless the visitor explicitly turned it off.
    var preference = null;
    try {
      preference = window.localStorage.getItem("jeah:bgm");
    } catch (e) {
      /* ignore */
    }
    if (preference !== "off") arm();

    // Don't let a throttled background tab starve the scheduler.
    var resumeAfterHidden = false;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && playing) {
        resumeAfterHidden = true;
        pause();
      } else if (!document.hidden && resumeAfterHidden) {
        resumeAfterHidden = false;
        play();
      }
    });

    // WebKit can lose the playback audio session after its GPU process
    // restarts. Re-assert it (cycle ambient -> playback) on pageshow,
    // including restores from the back/forward cache.
    window.addEventListener("pageshow", function () {
      if (!playing) return;
      setAudioSession(false);
      setAudioSession(true);
    });

    updateUi();
  })();
})();
