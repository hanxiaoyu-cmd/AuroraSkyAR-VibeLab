/**
 * AuroraSky AR — WebGL Volumetric Aurora Sky Engine (with Canvas 2D Fallback)
 * Inspired by Assets/AuroraAR/Shaders/AuroraSkyCinematic.shader & AuroraPresetData.cs
 */
(function (global) {
  "use strict";

  const PRESETS = {
    iceland: {
      id: "iceland",
      index: 0,
      zhName: "冰岛极夜",
      enName: "Iceland Emerald",
      zhSubtitle: "557.7nm 翡翠主光幕 · 粉紫活跃下缘",
      enSubtitle: "557.7nm Emerald Curtain · N₂⁺ Magenta Fringe",
      colorCore: [0.11, 1.0, 0.54],
      colorLower: [1.0, 0.16, 0.64],
      colorUpper: [0.10, 0.36, 0.96],
      hexCore: "#1CFF8A",
      hexLower: "#FF29A3",
      hexUpper: "#1A5CF5",
      intensity: 0.90,
      flowSpeed: 0.46,
      curtainDensity: 1.08,
      raySharpness: 1.38,
      starIntensity: 0.95,
      trackZh: "极夜微光 · Iceland Ambient",
      trackEn: "Iceland Ambient · 557.7nm",
      chordFreqs: [146.83, 220.0, 293.66, 329.63, 440.0] // Dsus2/5
    },
    substorm: {
      id: "substorm",
      index: 1,
      zhName: "极光磁暴",
      enName: "Solar Substorm",
      zhSubtitle: "高速太阳风 · 强竖纹电光跃动",
      enSubtitle: "High-Speed Solar Wind · Electric Ray Filaments",
      colorCore: [0.24, 1.0, 0.44],
      colorLower: [1.0, 0.12, 0.46],
      colorUpper: [0.45, 0.18, 1.0],
      hexCore: "#3DFF70",
      hexLower: "#FF1F75",
      hexUpper: "#732EFF",
      intensity: 1.16,
      flowSpeed: 0.88,
      curtainDensity: 1.30,
      raySharpness: 1.65,
      starIntensity: 0.82,
      trackZh: "太阳风脉冲 · Substorm Synth",
      trackEn: "Substorm Synth · 112 BPM",
      chordFreqs: [164.81, 246.94, 329.63, 392.0, 493.88] // Em7
    },
    arctic: {
      id: "arctic",
      index: 2,
      zhName: "冰川星河",
      enName: "Arctic Violet",
      zhSubtitle: "极地冰蓝青幕 · 深空紫晶丝绸",
      enSubtitle: "Polar Ice-Cyan Veil · Deep Space Amethyst Silk",
      colorCore: [0.10, 0.88, 1.0],
      colorLower: [0.68, 0.28, 1.0],
      colorUpper: [0.18, 0.16, 0.88],
      hexCore: "#1AE0FF",
      hexLower: "#AD47FF",
      hexUpper: "#2E29E0",
      intensity: 0.84,
      flowSpeed: 0.40,
      curtainDensity: 1.00,
      raySharpness: 1.30,
      starIntensity: 1.15,
      trackZh: "冰川星夜 · Arctic Crystal",
      trackEn: "Arctic Crystal · 96 BPM",
      chordFreqs: [130.81, 196.0, 261.63, 311.13, 392.0] // Cm9
    },
    crimson: {
      id: "crimson",
      index: 3,
      zhName: "绯红苍穹",
      enName: "Crimson Corona",
      zhSubtitle: "630.0nm 稀世红冕 · 玫瑰金绿辉",
      enSubtitle: "630.0nm Rare Oxygen Corona · Rose-Emerald Glow",
      colorCore: [1.0, 0.22, 0.34],
      colorLower: [0.16, 1.0, 0.62],
      colorUpper: [0.62, 0.08, 0.26],
      hexCore: "#FF3857",
      hexLower: "#29FF9E",
      hexUpper: "#9E1442",
      intensity: 0.96,
      flowSpeed: 0.56,
      curtainDensity: 1.14,
      raySharpness: 1.48,
      starIntensity: 0.90,
      trackZh: "赤冕低语 · Crimson Corona",
      trackEn: "Crimson Corona · 86 BPM",
      chordFreqs: [174.61, 261.63, 349.23, 440.0, 523.25] // Fmaj7
    }
  };

  const VERTEX_SHADER = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision highp float;
    varying vec2 vUv;

    uniform vec2 uRes;
    uniform float uTime;
    uniform float uPhase;
    uniform vec3 uColorCore;
    uniform vec3 uColorLower;
    uniform vec3 uColorUpper;
    uniform float uIntensity;
    uniform float uDensity;
    uniform float uRaySharp;
    uniform float uStarIntensity;
    uniform vec2 uMouse;
    uniform float uMouseActive;
    uniform vec2 uBurstOrigin;
    uniform float uBurstAge;
    uniform float uBurstPower;
    uniform float uAudioEnergy;
    uniform float uHueShift;

    float hash21(vec2 p) {
      p = fract(p * vec2(234.34, 435.345));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = rot * p * 2.03 + vec2(13.7, 7.3);
        a *= 0.5;
      }
      return v;
    }

    vec3 hueRotate(vec3 col, float angle) {
      float s = sin(angle);
      float c = cos(angle);
      vec3 k = vec3(0.57735);
      return col * c + cross(k, col) * s + k * dot(k, col) * (1.0 - c);
    }

    float ridgeProfile(float x) {
      float m = sin(x * 3.1 + 0.4) * 0.022
              + sin(x * 7.4 - 1.2) * 0.011
              + sin(x * 16.5 + 2.1) * 0.005
              + cos(x * 29.0) * 0.002;
      return 0.125 + m;
    }

    float starLayer(vec2 uv, float scale, float density, float t) {
      vec2 gv = fract(uv * scale) - 0.5;
      vec2 id = floor(uv * scale);
      float rnd = hash21(id);
      if (rnd < density) return 0.0;
      vec2 offset = vec2(fract(rnd * 17.3) - 0.5, fract(rnd * 31.7) - 0.5) * 0.72;
      float d = length(gv - offset);
      float twinkle = 0.55 + 0.45 * sin(t * (1.2 + fract(rnd * 9.1) * 2.4) + rnd * 40.0);
      float size = mix(0.015, 0.045, fract(rnd * 53.1));
      float core = smoothstep(size, 0.0, d);
      float halo = exp(-d * 42.0) * 0.25;
      return (core + halo) * twinkle;
    }

    void main() {
      vec2 uv = vUv;
      float aspect = uRes.x / max(uRes.y, 1.0);
      vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

      // Deep polar night sky gradient
      vec3 skyBottom = vec3(0.024, 0.062, 0.145);
      vec3 skyMid = vec3(0.012, 0.030, 0.082);
      vec3 skyTop = vec3(0.006, 0.012, 0.035);
      vec3 col = mix(skyBottom, skyMid, smoothstep(0.05, 0.48, uv.y));
      col = mix(col, skyTop, smoothstep(0.45, 1.0, uv.y));

      // Diagonal Milky Way dust haze
      float mwAxis = (p.x * 0.62 + (uv.y - 0.48) * 0.95);
      float mwBand = exp(-mwAxis * mwAxis * 5.2);
      float mwTex = fbm(p * 3.8 + vec2(2.1, -1.3));
      col += vec3(0.04, 0.085, 0.19) * mwBand * (0.35 + 0.65 * mwTex) * 0.55;

      // Polar starfield
      float stars = 0.0;
      stars += starLayer(vec2(uv.x * aspect, uv.y), 22.0, 0.93, uTime) * 1.15;
      stars += starLayer(vec2(uv.x * aspect, uv.y) + vec2(5.2, 3.1), 46.0, 0.90, uTime * 0.8) * 0.72;
      stars += starLayer(vec2(uv.x * aspect, uv.y) + vec2(11.4, 7.7), 86.0, 0.88, uTime * 0.5) * 0.42;
      float starMask = smoothstep(0.10, 0.35, uv.y);
      col += vec3(0.84, 0.93, 1.0) * stars * uStarIntensity * starMask;

      // Interaction conducting warp
      vec2 mVec = vec2((uv.x - uMouse.x) * aspect, uv.y - uMouse.y);
      float mDist = length(mVec);
      float mGlow = exp(-mDist * mDist * 8.5) * uMouseActive;
      vec2 mSwirl = mVec * exp(-mDist * 3.2) * uMouseActive * 0.22;

      // Burst ripple wave
      vec2 bVec = vec2((uv.x - uBurstOrigin.x) * aspect, uv.y - uBurstOrigin.y);
      float bDist = length(bVec);
      float bRadius = uBurstAge * 0.78;
      float bRing = exp(-pow((bDist - bRadius) * 8.5, 2.0)) * exp(-uBurstAge * 0.85) * uBurstPower;

      // Volumetric Raymarch Aurora Curtains (16 steps)
      vec3 auroraAccum = vec3(0.0);
      float substormSwell = 1.0 + 0.16 * sin(uTime * 0.28) + 0.08 * sin(uTime * 0.67 + 1.1) + uAudioEnergy * 0.32;
      float localHue = uHueShift + bRing * 1.35 + mGlow * 0.35;

      vec3 cCore = hueRotate(uColorCore, localHue * 0.45);
      vec3 cLower = hueRotate(uColorLower, localHue * 0.55);
      vec3 cUpper = hueRotate(uColorUpper, localHue * 0.35);

      for (int i = 0; i < 16; i++) {
        float fi = float(i) / 15.0;
        float depthScale = mix(0.85, 2.25, fi);
        vec2 rayUv = vec2(p.x * 1.15 * depthScale, (uv.y - 0.15) * mix(1.4, 0.75, fi));
        rayUv -= mSwirl * (1.2 - fi * 0.5);

        float drift = uPhase * (0.34 + fi * 0.18);
        float ribbonA = sin(rayUv.x * 1.65 + drift + fbm(vec2(rayUv.x * 0.75 - drift * 0.35, fi * 2.1)) * 3.1);
        float ribbonB = cos(rayUv.x * 2.70 - drift * 0.72 + fbm(vec2(rayUv.x * 1.1 + 4.2, drift * 0.25)) * 2.4);

        float curtainPath = 0.34 + 0.26 * fi + 0.11 * ribbonA + 0.06 * ribbonB;
        float distToCurtain = abs(uv.y - curtainPath);
        float band = exp(-pow(distToCurtain * mix(11.0, 5.2, fi) / uDensity, 2.0));

        // Vertical ray filaments
        float filPhase = rayUv.x * (5.5 + fi * 4.5) + ribbonA * 1.8 - drift * 0.6;
        float filNoise = fbm(vec2(filPhase, uPhase * 0.4 + fi * 3.7));
        float filaments = pow(clamp(0.45 + 0.65 * sin(filPhase * 2.2 + filNoise * 3.6), 0.0, 1.0), uRaySharp);
        float rayStretch = smoothstep(curtainPath - 0.09, curtainPath + 0.24, uv.y);

        // Spectral altitude blend: lower N2+ fringe -> core 557.7nm -> upper 630nm veil
        float altT = clamp((uv.y - (curtainPath - 0.07)) / 0.28, 0.0, 1.0);
        vec3 specCol = mix(cLower, cCore, smoothstep(0.02, 0.36, altT));
        specCol = mix(specCol, cUpper, smoothstep(0.42, 0.96, altT));

        float weight = band * (0.35 + 0.85 * filaments) * (0.45 + 0.55 * rayStretch);
        weight *= (1.0 - fi * 0.28) * 0.155;
        auroraAccum += specCol * weight;
      }

      // Interactive glow & burst shimmer
      auroraAccum += mix(cCore, cLower, 0.45) * (mGlow * 0.18 + bRing * 0.55);

      float horizonMask = smoothstep(0.11, 0.34, uv.y);
      col += auroraAccum * uIntensity * substormSwell * horizonMask;

      // Subtle atmospheric horizon mist
      float mist = exp(-pow((uv.y - 0.15) * 9.0, 2.0));
      col += mix(cCore, cUpper, 0.6) * mist * 0.085 * uIntensity;

      // Nordic fjord silhouette at bottom
      float ridge1 = ridgeProfile(uv.x * 1.15);
      float ridge2 = ridgeProfile(uv.x * 1.55 + 2.3) - 0.025;
      float m1 = smoothstep(ridge1 + 0.004, ridge1 - 0.003, uv.y);
      float m2 = smoothstep(ridge2 + 0.003, ridge2 - 0.003, uv.y);

      // Faint aurora rim on mountain crest
      float rim = smoothstep(0.016, 0.0, abs(uv.y - ridge1)) * 0.16 * uIntensity;
      col += mix(cCore, vec3(0.35, 0.78, 1.0), 0.5) * rim;
      col = mix(col, vec3(0.016, 0.032, 0.072), m1 * 0.92);
      col = mix(col, vec3(0.008, 0.016, 0.038), m2);

      // Soft cinematic tone-mapping
      col = col / (1.0 + col * 0.42);
      col = pow(max(col, vec3(0.0)), vec3(0.95));

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(out, target, t) {
    out[0] = lerp(out[0], target[0], t);
    out[1] = lerp(out[1], target[1], t);
    out[2] = lerp(out[2], target[2], t);
  }

  function compileShader(gl, type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  }

  class AuroraWebGLEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.presetId = "iceland";
      const p = PRESETS.iceland;
      this.cur = {
        colorCore: p.colorCore.slice(),
        colorLower: p.colorLower.slice(),
        colorUpper: p.colorUpper.slice(),
        intensity: p.intensity,
        flowSpeed: p.flowSpeed,
        curtainDensity: p.curtainDensity,
        raySharpness: p.raySharpness,
        starIntensity: p.starIntensity
      };
      this.intensityMult = 1.0;
      this.flowMult = 1.0;
      this.audioEnergy = 0.0;
      this.phase = 0.0;
      this.hueShift = 0.0;
      this.targetHueShift = 0.0;

      this.mouse = [0.5, 0.55];
      this.targetMouse = [0.5, 0.55];
      this.mouseActive = 0.0;
      this.lastPointerMove = -10;

      this.burstOrigin = [0.5, 0.55];
      this.burstAge = 10.0;
      this.burstPower = 0.0;

      this.lastTime = performance.now() * 0.001;
      this.useWebGL = false;
      this.gl = null;
      this.ctx2d = null;
      this.stars2d = [];

      this._initRenderer();
      this._bindResize();
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);
    }

    _initRenderer() {
      const gl = this.canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" })
        || this.canvas.getContext("experimental-webgl", { alpha: false, antialias: false });

      if (gl) {
        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        if (vs && fs) {
          const prog = gl.createProgram();
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            this.gl = gl;
            this.program = prog;
            this.useWebGL = true;

            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, "aPos");
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

            const names = [
              "uRes", "uTime", "uPhase", "uColorCore", "uColorLower", "uColorUpper",
              "uIntensity", "uDensity", "uRaySharp", "uStarIntensity",
              "uMouse", "uMouseActive", "uBurstOrigin", "uBurstAge", "uBurstPower",
              "uAudioEnergy", "uHueShift"
            ];
            this.u = {};
            names.forEach((n) => { this.u[n] = gl.getUniformLocation(prog, n); });
            return;
          }
        }
      }

      // Canvas 2D graceful fallback
      this.ctx2d = this.canvas.getContext("2d");
      for (let i = 0; i < 110; i++) {
        this.stars2d.push({
          x: Math.random(),
          y: Math.random() * 0.85,
          r: 0.6 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    _bindResize() {
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(320, Math.floor(window.innerWidth * dpr));
        const h = Math.max(240, Math.floor(window.innerHeight * dpr));
        if (this.canvas.width !== w || this.canvas.height !== h) {
          this.canvas.width = w;
          this.canvas.height = h;
          if (this.gl) this.gl.viewport(0, 0, w, h);
        }
      };
      resize();
      window.addEventListener("resize", resize);
    }

    setPreset(id) {
      if (PRESETS[id]) {
        this.presetId = id;
      }
    }

    setIntensityMultiplier(val) {
      this.intensityMult = Math.max(0.2, Math.min(2.0, val));
    }

    setFlowMultiplier(val) {
      this.flowMult = Math.max(0.2, Math.min(2.5, val));
    }

    setAudioEnergy(val) {
      this.audioEnergy = Math.max(0, Math.min(1.5, val));
    }

    setPointer(nx, ny) {
      this.targetMouse[0] = Math.max(0, Math.min(1, nx));
      this.targetMouse[1] = Math.max(0, Math.min(1, 1.0 - ny));
      this.lastPointerMove = performance.now() * 0.001;
    }

    triggerBurst(nx = 0.5, ny = 0.42) {
      this.burstOrigin = [nx, 1.0 - ny];
      this.burstAge = 0.01;
      this.burstPower = 1.0;
      this.targetHueShift = (this.targetHueShift + 0.85) % (Math.PI * 2);
    }

    _loop() {
      const now = performance.now() * 0.001;
      const dt = Math.min(0.05, Math.max(0.001, now - this.lastTime));
      this.lastTime = now;

      const target = PRESETS[this.presetId];
      const k = 1 - Math.exp(-dt * 2.4);
      lerpColor(this.cur.colorCore, target.colorCore, k);
      lerpColor(this.cur.colorLower, target.colorLower, k);
      lerpColor(this.cur.colorUpper, target.colorUpper, k);
      this.cur.intensity = lerp(this.cur.intensity, target.intensity, k);
      this.cur.flowSpeed = lerp(this.cur.flowSpeed, target.flowSpeed, k);
      this.cur.curtainDensity = lerp(this.cur.curtainDensity, target.curtainDensity, k);
      this.cur.raySharpness = lerp(this.cur.raySharpness, target.raySharpness, k);
      this.cur.starIntensity = lerp(this.cur.starIntensity, target.starIntensity, k);

      this.phase += dt * this.cur.flowSpeed * this.flowMult * (1.0 + this.audioEnergy * 0.45);
      this.burstAge += dt * 1.15;
      if (this.burstAge > 3.5) {
        this.targetHueShift = Math.max(0, this.targetHueShift - dt * 0.28);
      }
      this.hueShift = lerp(this.hueShift, this.targetHueShift, 1 - Math.exp(-dt * 3.0));

      this.mouse[0] = lerp(this.mouse[0], this.targetMouse[0], 1 - Math.exp(-dt * 8.0));
      this.mouse[1] = lerp(this.mouse[1], this.targetMouse[1], 1 - Math.exp(-dt * 8.0));
      const pointerRecent = (now - this.lastPointerMove) < 1.8 ? 1.0 : 0.15;
      this.mouseActive = lerp(this.mouseActive, pointerRecent, 1 - Math.exp(-dt * 3.5));

      if (this.useWebGL) {
        this._renderWebGL(now);
      } else if (this.ctx2d) {
        this._render2D(now);
      }

      requestAnimationFrame(this._loop);
    }

    _renderWebGL(now) {
      const gl = this.gl;
      const u = this.u;
      gl.useProgram(this.program);
      gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
      gl.uniform1f(u.uTime, now);
      gl.uniform1f(u.uPhase, this.phase);
      gl.uniform3fv(u.uColorCore, this.cur.colorCore);
      gl.uniform3fv(u.uColorLower, this.cur.colorLower);
      gl.uniform3fv(u.uColorUpper, this.cur.colorUpper);
      gl.uniform1f(u.uIntensity, this.cur.intensity * this.intensityMult);
      gl.uniform1f(u.uDensity, this.cur.curtainDensity);
      gl.uniform1f(u.uRaySharp, this.cur.raySharpness);
      gl.uniform1f(u.uStarIntensity, this.cur.starIntensity);
      gl.uniform2fv(u.uMouse, this.mouse);
      gl.uniform1f(u.uMouseActive, this.mouseActive);
      gl.uniform2fv(u.uBurstOrigin, this.burstOrigin);
      gl.uniform1f(u.uBurstAge, this.burstAge);
      gl.uniform1f(u.uBurstPower, this.burstPower);
      gl.uniform1f(u.uAudioEnergy, this.audioEnergy);
      gl.uniform1f(u.uHueShift, this.hueShift);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    _render2D(now) {
      const ctx = this.ctx2d;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#020510");
      bg.addColorStop(0.55, "#061126");
      bg.addColorStop(1, "#030816");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#E8F4FF";
      for (const s of this.stars2d) {
        ctx.globalAlpha = (0.35 + 0.55 * Math.sin(now * 1.5 + s.phase)) * this.cur.starIntensity;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const toRgb = (arr, a) => `rgba(${Math.round(arr[0]*255)},${Math.round(arr[1]*255)},${Math.round(arr[2]*255)},${a})`;
      const grad = ctx.createLinearGradient(0, h * 0.65, 0, h * 0.1);
      grad.addColorStop(0, toRgb(this.cur.colorLower, 0.35 * this.intensityMult));
      grad.addColorStop(0.45, toRgb(this.cur.colorCore, 0.45 * this.intensityMult));
      grad.addColorStop(1, toRgb(this.cur.colorUpper, 0.0));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.65);
      for (let x = 0; x <= w; x += 24) {
        const nx = x / w;
        const y = h * (0.38 + 0.08 * Math.sin(nx * 5 + this.phase) + 0.04 * Math.cos(nx * 9 - this.phase * 0.7));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * 0.72);
      ctx.lineTo(0, h * 0.72);
      ctx.closePath();
      ctx.fill();
    }
  }

  global.AuroraPresets = PRESETS;
  global.AuroraWebGLEngine = AuroraWebGLEngine;
})(window);
