/**
 * AuroraSky AR · 极光之境 — Interactive Showcase Controller
 * Handles preset theming, spatial glass control dock, gallery lightbox,
 * optional Web Audio Nordic ambient synth + 12-band EQ visualizer, and ZH/EN i18n.
 */
(function () {
  "use strict";

  const I18N = {
    zh: {
      navRealms: "四大星域",
      navGallery: "极境掠影",
      navMagic: "空间交互",
      navAudio: "声光共鸣",
      navTech: "技术管线",
      audioOff: "极光音景 · 静音",
      audioOn: "极光音景 · 聆听中",
      heroBadge: "PICO MR · UNITY 6 · VOLUMETRIC AURORA · v0.7",
      heroTitle: "极 光 之 境",
      heroDesc: "当现实夜幕低垂，以 557.7nm 氧原子翡翠光幕与 630.0nm 稀世红冕唤醒头顶天穹。支持眼动注视、裸手绘光与 512-bin FFT 声光共鸣。",
      heroCtaExplore: "探索四大星域",
      heroCtaBurst: "释放地磁脉冲",
      heroHint: "✨ 轻触或移动光标于夜空之上，即可隔空指挥极光流动与唤醒脉冲涟漪",
      realmsKicker: "THE FOUR REALMS",
      realmsTitle: "四大极光星域 · 实时天穹切换",
      realmsLead: "点击任意星域卡片，实时重塑当前夜空的原子光谱与物理流速参数。",
      galleryKicker: "4K VERIFICATION GALLERY",
      galleryTitle: "极境掠影 · 实机渲染画廊",
      galleryLead: "来自 Unity 6 URP 管线的 4K 离屏验证画面，点击任意画幅进入沉浸灯箱。",
      magicKicker: "SPATIAL CONDUCTING",
      magicTitle: "隔空指挥 · 多模态天穹交响",
      magicLead: "无需复杂菜单，以最符合直觉的目光与手势直接与极光对话。",
      audioKicker: "AUDIO & SKY INTELLIGENCE",
      audioTitle: "声光共鸣 × 三重空间感知",
      audioLead: "512-bin Blackman-Harris FFT 实时谱分析结合头显多传感器融合，让极光随音乐与真实天际共同呼吸。",
      techKicker: "RUNTIME PIPELINE",
      techTitle: "PICO 4K 混合现实工程架构",
      techLead: "为一体机 90Hz 流畅体验打造的自适应光线步进与自动化构建管线。",
      dockTitle: "极光之境",
      dockStateLive: "星穹共鸣中",
      dockBurst: "脉冲",
      dockCollapse: "收起",
      dockExpand: "展开控制台",
      dockBrightness: "亮度",
      dockFlow: "流速"
    },
    en: {
      navRealms: "Four Realms",
      navGallery: "Gallery",
      navMagic: "Spatial Magic",
      navAudio: "Audio & Sky",
      navTech: "Architecture",
      audioOff: "Nordic Sound · Off",
      audioOn: "Nordic Sound · On",
      heroBadge: "PICO MR · UNITY 6 · VOLUMETRIC AURORA · v0.7",
      heroTitle: "AURORASKY AR",
      heroDesc: "Awaken volumetric 557.7nm emerald curtains and rare 630.0nm crimson coronas above your real sky. Powered by eye gaze, bare-hand conducting, and 512-bin FFT audio reactivity.",
      heroCtaExplore: "Explore Four Realms",
      heroCtaBurst: "Trigger Geomagnetic Burst",
      heroHint: "✨ Move your cursor across the polar sky to conduct ribbons, or click to unleash an aurora burst",
      realmsKicker: "THE FOUR REALMS",
      realmsTitle: "Four Auroral Realms · Live Shader Switch",
      realmsLead: "Select any realm card to morph the live WebGL sky spectrum, flow velocity, and glass theme.",
      galleryKicker: "4K VERIFICATION GALLERY",
      galleryTitle: "Rendered 4K Previews",
      galleryLead: "Captured directly from the Unity 6 URP rendering pipeline. Click any frame to inspect.",
      magicKicker: "SPATIAL CONDUCTING",
      magicTitle: "Conduct the Sky with Gaze & Hands",
      magicLead: "Natural multimodal gestures sculpt auroral ovals, vortex twists, and chromatic waves in mid-air.",
      audioKicker: "AUDIO & SKY INTELLIGENCE",
      audioTitle: "512-Bin FFT Resonance × Sky Sensing",
      audioLead: "Real-time Blackman-Harris FFT spectral bands meet multi-sensor outdoor/indoor sky recognition.",
      techKicker: "RUNTIME PIPELINE",
      techTitle: "PICO 4K Mixed Reality Architecture",
      techLead: "Adaptive raymarch stepping and 1.25× supersampling engineered for smooth headset performance.",
      dockTitle: "AuroraSky",
      dockStateLive: "Sky Active",
      dockBurst: "Burst",
      dockCollapse: "Hide",
      dockExpand: "Aurora Dock",
      dockBrightness: "Glow",
      dockFlow: "Flow"
    }
  };

  let currentLang = "zh";
  let currentPresetId = "iceland";
  let engine = null;

  // Optional Nordic Web Audio Synthesizer
  const synth = {
    ctx: null,
    master: null,
    oscs: [],
    gainNodes: [],
    enabled: false,
    lfoPhase: 0,

    toggle() {
      if (!this.enabled) {
        this.start();
      } else {
        this.stop();
      }
      return this.enabled;
    },

    start() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.0001;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 920;
        filter.Q.value = 1.2;

        this.master.connect(filter);
        filter.connect(this.ctx.destination);

        const freqs = window.AuroraPresets[currentPresetId].chordFreqs;
        freqs.forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = f;
          osc.detune.value = (idx - 2) * 4.5;
          g.gain.value = idx === 0 ? 0.24 : 0.12;
          osc.connect(g);
          g.connect(this.master);
          osc.start();
          this.oscs.push(osc);
          this.gainNodes.push(g);
        });
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.16, now, 0.8);
      this.enabled = true;
    },

    stop() {
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(0.0001, now, 0.35);
      }
      this.enabled = false;
    },

    setPreset(presetId) {
      if (!this.ctx || !this.oscs.length) return;
      const freqs = window.AuroraPresets[presetId].chordFreqs;
      const now = this.ctx.currentTime;
      this.oscs.forEach((osc, i) => {
        osc.frequency.setTargetAtTime(freqs[i % freqs.length], now, 0.7);
      });
    },

    playChime() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const freqs = window.AuroraPresets[currentPresetId].chordFreqs;
      const pick = freqs[2 + Math.floor(Math.random() * 3)] * 2;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(pick, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.12, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.9);
    }
  };

  function applyTheme(presetId) {
    const preset = window.AuroraPresets[presetId];
    if (!preset) return;
    currentPresetId = presetId;

    const root = document.documentElement;
    root.style.setProperty("--aurora-core", preset.hexCore);
    root.style.setProperty("--aurora-lower", preset.hexLower);
    root.style.setProperty("--aurora-upper", preset.hexUpper);

    if (engine) {
      engine.setPreset(presetId);
    }
    synth.setPreset(presetId);

    document.querySelectorAll("[data-preset]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-preset") === presetId);
    });

    const trackLabel = document.getElementById("active-track-label");
    if (trackLabel) {
      trackLabel.textContent = currentLang === "zh" ? preset.trackZh : preset.trackEn;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = lang === "zh" ? "EN / 中" : "中 / EN";
    }
    const audioBtn = document.getElementById("audio-toggle");
    if (audioBtn) {
      audioBtn.textContent = synth.enabled ? dict.audioOn : dict.audioOff;
    }
    applyTheme(currentPresetId);
  }

  function initEQVisualizer() {
    const bars = Array.from(document.querySelectorAll(".eq-bar"));
    if (!bars.length) return;
    let t = 0;
    function tick() {
      t += synth.enabled ? 0.085 : 0.035;
      const preset = window.AuroraPresets[currentPresetId];
      const energyBase = synth.enabled ? 0.58 : 0.28;
      let avg = 0;
      bars.forEach((bar, idx) => {
        const wave = 0.5 + 0.5 * Math.sin(t * (1.2 + idx * 0.14) + idx * 0.7);
        const shimmer = 0.5 + 0.5 * Math.cos(t * 2.1 - idx * 0.45);
        const pct = Math.min(96, Math.max(12, (energyBase * wave + 0.26 * shimmer) * 100 * preset.intensity));
        bar.style.height = `${pct.toFixed(1)}%`;
        avg += pct / 100;
      });
      if (engine) {
        const audioLevel = synth.enabled ? (avg / bars.length) * 0.85 : 0.14;
        engine.setAudioEnergy(audioLevel);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initLightbox() {
    const box = document.getElementById("lightbox");
    const boxImg = document.getElementById("lightbox-img");
    const boxCap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!box || !boxImg || !boxCap) return;

    document.querySelectorAll("[data-lightbox-src]").forEach((card) => {
      card.addEventListener("click", () => {
        boxImg.src = card.getAttribute("data-lightbox-src");
        boxCap.textContent = card.getAttribute("data-lightbox-caption") || "";
        box.classList.add("open");
      });
    });

    const close = () => box.classList.remove("open");
    if (closeBtn) closeBtn.addEventListener("click", close);
    box.addEventListener("click", (e) => {
      if (e.target === box) close();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("aurora-canvas");
    if (canvas && window.AuroraWebGLEngine) {
      engine = new window.AuroraWebGLEngine(canvas);
    }

    // Pointer conducting & click-to-burst on open sky
    window.addEventListener("pointermove", (e) => {
      if (!engine) return;
      engine.setPointer(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
    }, { passive: true });

    document.addEventListener("click", (e) => {
      if (!engine) return;
      const interactive = e.target.closest("a, button, input, .glass-panel, .spatial-dock-wrap, .top-nav, .lightbox");
      if (!interactive) {
        engine.triggerBurst(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
        synth.playChime();
      }
    });

    // Preset selectors (both section cards & spatial glass dock)
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-preset"));
      });
    });

    // Burst triggers
    const triggerBurst = () => {
      if (engine) {
        engine.triggerBurst(0.35 + Math.random() * 0.3, 0.34 + Math.random() * 0.2);
      }
      synth.playChime();
    };
    const heroBurst = document.getElementById("hero-burst-btn");
    const dockBurst = document.getElementById("dock-burst-btn");
    if (heroBurst) heroBurst.addEventListener("click", triggerBurst);
    if (dockBurst) dockBurst.addEventListener("click", triggerBurst);

    // Spatial Glass Dock Sliders
    const intensityInput = document.getElementById("dock-intensity");
    const intensityVal = document.getElementById("dock-intensity-val");
    if (intensityInput) {
      intensityInput.addEventListener("input", () => {
        const pct = Number(intensityInput.value);
        if (intensityVal) intensityVal.textContent = `${pct}%`;
        if (engine) engine.setIntensityMultiplier(pct / 100);
      });
    }

    const flowInput = document.getElementById("dock-flow");
    const flowVal = document.getElementById("dock-flow-val");
    if (flowInput) {
      flowInput.addEventListener("input", () => {
        const pct = Number(flowInput.value);
        if (flowVal) flowVal.textContent = `${pct}%`;
        if (engine) engine.setFlowMultiplier(pct / 100);
      });
    }

    // Collapse / Expand Dock
    const dockPanel = document.getElementById("spatial-dock");
    const dockPill = document.getElementById("dock-collapsed-pill");
    const collapseBtn = document.getElementById("dock-collapse-btn");
    if (collapseBtn && dockPanel && dockPill) {
      collapseBtn.addEventListener("click", () => {
        dockPanel.classList.add("collapsed");
        dockPill.classList.add("visible");
      });
      dockPill.addEventListener("click", () => {
        dockPanel.classList.remove("collapsed");
        dockPill.classList.remove("visible");
      });
    }

    // Audio Toggle
    const audioBtn = document.getElementById("audio-toggle");
    if (audioBtn) {
      audioBtn.addEventListener("click", () => {
        const on = synth.toggle();
        audioBtn.classList.toggle("active", on);
        audioBtn.textContent = on ? I18N[currentLang].audioOn : I18N[currentLang].audioOff;
      });
    }

    // Language Toggle
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }

    applyTheme("iceland");
    initEQVisualizer();
    initLightbox();
    initScrollReveal();
  });
})();
