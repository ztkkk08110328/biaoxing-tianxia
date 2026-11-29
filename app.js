(function () {
  "use strict";

  const STORAGE_KEYS = {
    USER: "btx_user_v1",
    PROGRESS_V3: "btx_progress_v3",
    LOGS: "btx_logs_v1",
    API_CONFIG: "btx_api_config_v1",
    SOUND_ENABLED: "btx_sound_enabled_v1"
  };

  const RESEARCHER_AUTH = {
    SALT_B64: "T5P0wA2tyPPkxHjMfB8ObQ==",
    ITERATIONS: 120000,
    HASH_HEX: "949545ba370d05249fdf1c799eb869c34ed0a86e6643ec342cee7fa9f35cf213",
    SESSION_KEY: "btx_researcher_unlocked_v1",
    LOCKOUT_KEY: "btx_researcher_auth_lock_v1"
  };

  /**
   * Procedural ancient-Chinese pentatonic audio synthesizer using Web Audio API.
   * Zero external files or licensing constraints; AudioContext is created lazily on user gesture.
   */
  const SoundFX = (() => {
    let enabled = true;
    let audioCtx = null;

    function loadPreference() {
      try {
        enabled = localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED) !== "0";
      } catch (_err) {
        enabled = true;
      }
    }

    function syncButtonUi() {
      const btn = document.getElementById("btnToggleSound");
      if (!btn) return;
      btn.textContent = enabled ? "🔊 音效開" : "🔇 靜音";
      btn.setAttribute("aria-pressed", enabled ? "true" : "false");
      btn.classList.toggle("is-muted", !enabled);
    }

    function setEnabled(next) {
      enabled = Boolean(next);
      try {
        localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, enabled ? "1" : "0");
      } catch (_err) {
        // Ignore storage write errors
      }
      syncButtonUi();
      if (enabled) {
        play("tap");
      }
    }

    function toggle() {
      setEnabled(!enabled);
    }

    function getContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function scheduleTone(ctx, master, opts) {
      const { freq, endFreq, type = "triangle", startOffset = 0, duration = 0.2, peakGain = 0.2 } = opts;
      const start = ctx.currentTime + startOffset;
      const end = start + duration;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), end);
      }
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(peakGain, start + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(env);
      env.connect(master);
      osc.start(start);
      osc.stop(end + 0.015);
    }

    function scheduleNoise(ctx, master, { freq = 650, startOffset = 0, duration = 0.045, peakGain = 0.07 }) {
      const frameCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
      const buffer = ctx.createBuffer(1, frameCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < frameCount; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = freq;
      filter.Q.value = 1.6;
      const env = ctx.createGain();
      const start = ctx.currentTime + startOffset;
      env.gain.setValueAtTime(peakGain, start);
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      src.connect(filter);
      filter.connect(env);
      env.connect(master);
      src.start(start);
    }

    function play(kind) {
      if (!enabled) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const master = ctx.createGain();
        master.gain.value = 0.35;
        master.connect(ctx.destination);

        if (kind === "tap") {
          scheduleTone(ctx, master, { freq: 720, endFreq: 540, type: "triangle", duration: 0.055, peakGain: 0.16 });
        } else if (kind === "seal") {
          scheduleTone(ctx, master, { freq: 165, endFreq: 78, type: "sine", duration: 0.14, peakGain: 0.28 });
          scheduleNoise(ctx, master, { freq: 650, duration: 0.045, peakGain: 0.08 });
        } else if (kind === "correct") {
          [
            { freq: 523.25, offset: 0 },
            { freq: 783.99, offset: 0.09 }
          ].forEach(({ freq, offset }) => {
            scheduleTone(ctx, master, { freq, type: "triangle", startOffset: offset, duration: 0.36, peakGain: 0.22 });
            scheduleTone(ctx, master, { freq: freq * 2, type: "sine", startOffset: offset, duration: 0.22, peakGain: 0.07 });
          });
        } else if (kind === "wrong") {
          scheduleTone(ctx, master, { freq: 220, endFreq: 196, type: "triangle", startOffset: 0, duration: 0.14, peakGain: 0.18 });
          scheduleTone(ctx, master, { freq: 165, endFreq: 140, type: "sine", startOffset: 0.11, duration: 0.18, peakGain: 0.2 });
        } else if (kind === "fanfare") {
          const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
          notes.forEach((freq, idx) => {
            scheduleTone(ctx, master, { freq, type: "triangle", startOffset: idx * 0.072, duration: 0.42, peakGain: 0.2 });
            scheduleTone(ctx, master, { freq: freq * 2, type: "sine", startOffset: idx * 0.072, duration: 0.25, peakGain: 0.055 });
          });
          scheduleTone(ctx, master, { freq: 2093, type: "sine", startOffset: 0.36, duration: 0.72, peakGain: 0.09 });
        }
      } catch (_err) {
        // Ignore audio errors on restricted environments
      }
    }

    return {
      loadPreference,
      syncButtonUi,
      setEnabled,
      toggle,
      play
    };
  })();

  const CATEGORY_SEAL_MAP = {
    "銅": "seal-copper",
    "玉": "seal-jade",
    "瓷": "seal-porcelain",
    "書": "seal-calligraphy",
    "畫": "seal-painting",
    "工": "seal-craft",
    "帳": "seal-archive",
    "生": "seal-bio",
    "科": "seal-sci",
    "數": "seal-math"
  };

  const FALLBACK_TRACK_IDS = ["sequence", "hierarchy", "table", "chart", "science"];

  function getNoviceTracks() {
    return (window.PLATFORM_DATA && window.PLATFORM_DATA.noviceTracks) || [];
  }

  function getTrackDef(trackId) {
    return getNoviceTracks().find((t) => t.id === trackId) || getNoviceTracks()[0] || null;
  }

  function getTrackItems(trackId) {
    const map = (window.PLATFORM_DATA && window.PLATFORM_DATA.noviceTrackItems) || {};
    return Array.isArray(map[trackId]) ? map[trackId] : [];
  }

  function getMandatoryTracks() {
    const tracks = getNoviceTracks();
    const mandatory = tracks.filter((t) => t.mandatory !== false && !t.isBonus);
    return mandatory.length > 0 ? mandatory : tracks.slice(0, 4);
  }

  function createDefaultTrackState() {
    return {
      currentIndex: 0,
      score: 0,
      completed: false,
      rounds: {}
    };
  }

  function createDefaultNoviceState() {
    const tracks = {};
    const ids = getNoviceTracks().map((t) => t.id);
    (ids.length > 0 ? ids : FALLBACK_TRACK_IDS).forEach((id) => {
      tracks[id] = createDefaultTrackState();
    });
    return {
      activeTrackId: "sequence",
      tracks,
      mandatoryCompleted: false
    };
  }

  const state = {
    checkedIn: false,
    user: { className: "", seatNo: "", name: "" },
    activeStage: "checkin", // "checkin" | "novice" | "mission"
    condition: "experimental", // "experimental" | "control"
    novice: createDefaultNoviceState(),
    missionUnlocked: false,
    activeMissionId: "P1",
    palaceState: {},
    apiConfig: { provider: "none", apiKey: "" },
    logs: [],
    hoveredArtifactId: null,
    noviceToast: { type: "", message: "" }
  };

  /* ==================== Persistence & Logging ==================== */
  function loadPersistedState() {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser && typeof parsedUser === "object") {
          state.user = {
            className: String(parsedUser.className || ""),
            seatNo: String(parsedUser.seatNo || ""),
            name: String(parsedUser.name || "")
          };
        }
      }

      const savedProgress = localStorage.getItem(STORAGE_KEYS.PROGRESS_V3);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && typeof parsed === "object") {
          state.checkedIn = Boolean(parsed.checkedIn);
          state.activeStage = ["checkin", "novice", "mission"].includes(parsed.activeStage)
            ? parsed.activeStage
            : state.checkedIn
              ? "novice"
              : "checkin";
          state.condition = parsed.condition === "control" ? "control" : "experimental";

          const defaultNovice = createDefaultNoviceState();
          const parsedNovice = parsed.novice && typeof parsed.novice === "object" ? parsed.novice : {};
          const mergedTracks = {};
          Object.keys(defaultNovice.tracks).forEach((trackId) => {
            const savedTrack =
              parsedNovice.tracks && typeof parsedNovice.tracks[trackId] === "object"
                ? parsedNovice.tracks[trackId]
                : {};
            mergedTracks[trackId] = {
              ...createDefaultTrackState(),
              ...savedTrack,
              rounds: savedTrack && typeof savedTrack.rounds === "object" && savedTrack.rounds ? savedTrack.rounds : {}
            };
          });

          const validTrackId = Object.prototype.hasOwnProperty.call(mergedTracks, parsedNovice.activeTrackId)
            ? parsedNovice.activeTrackId
            : "sequence";

          state.novice = {
            activeTrackId: validTrackId,
            tracks: mergedTracks,
            mandatoryCompleted: Boolean(parsedNovice.mandatoryCompleted)
          };

          if (checkMandatoryTracksCompleted()) {
            state.novice.mandatoryCompleted = true;
          }

          state.missionUnlocked = Boolean(parsed.missionUnlocked || state.novice.mandatoryCompleted);
          state.activeMissionId = parsed.activeMissionId || "P1";
          state.palaceState = parsed.palaceState || {};
        }
      }

      // Guard stage lock state on load
      if (!state.checkedIn) {
        state.activeStage = "checkin";
      } else if (state.activeStage === "mission" && !isMissionStageUnlocked()) {
        state.activeStage = "novice";
      }

      const savedLogs = localStorage.getItem(STORAGE_KEYS.LOGS);
      if (savedLogs) {
        const parsedLogs = JSON.parse(savedLogs);
        if (Array.isArray(parsedLogs)) state.logs = parsedLogs;
      }

      // API key is scoped to the current tab session only (purging any legacy localStorage entry)
      try {
        localStorage.removeItem(STORAGE_KEYS.API_CONFIG);
      } catch (_err) {
        // Ignore storage cleanup errors
      }
      const savedApi = sessionStorage.getItem(STORAGE_KEYS.API_CONFIG);
      if (savedApi) {
        const parsedApi = JSON.parse(savedApi);
        if (parsedApi && typeof parsedApi === "object") {
          state.apiConfig = {
            provider: parsedApi.provider || "none",
            apiKey: parsedApi.apiKey || ""
          };
        }
      }
    } catch (err) {
      console.warn("讀取本機暫存狀態失敗，將使用預設狀態:", err);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.PROGRESS_V3,
        JSON.stringify({
          checkedIn: state.checkedIn,
          activeStage: state.activeStage,
          novice: state.novice,
          missionUnlocked: state.missionUnlocked,
          activeMissionId: state.activeMissionId,
          palaceState: state.palaceState,
          condition: state.condition
        })
      );
    } catch (err) {
      console.warn("無法寫入進度至 localStorage:", err);
    }
  }

  function saveLogs() {
    try {
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(state.logs));
    } catch (err) {
      console.warn("無法寫入事件紀錄至 localStorage:", err);
    }
  }

  function logEvent(volume, itemId, actionCode, detail, isCorrect = "", meta = {}) {
    const entry = {
      timestamp: new Date().toISOString(),
      className: state.user.className || "-",
      seatNo: state.user.seatNo || "-",
      studentName: state.user.name || "未報到",
      condition: state.condition,
      volume,
      trackId: meta && meta.trackId ? String(meta.trackId) : "",
      scaffoldType: meta && meta.scaffoldType ? String(meta.scaffoldType) : "",
      itemId,
      actionCode,
      detail,
      isCorrect: isCorrect === "" ? "" : isCorrect ? "1" : "0"
    };
    state.logs.push(entry);
    saveLogs();

    const researcherDialog = document.getElementById("researcherDialog");
    if (researcherDialog && researcherDialog.open) {
      renderLogTable();
    }
  }

  /* ==================== Shared Helpers & Image Fallback ==================== */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeSvgHtml(rawSvg) {
    if (!rawSvg || typeof rawSvg !== "string") return "";
    const tpl = document.createElement("template");
    tpl.innerHTML = rawSvg.trim();
    tpl.content
      .querySelectorAll("script, foreignObject, iframe, object, embed, style, use, animate, animateTransform, animateMotion, set")
      .forEach((el) => el.remove());
    tpl.content.querySelectorAll("*").forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        const name = attr.name.toLowerCase();
        const normalizedVal = attr.value.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
        if (
          name.startsWith("on") ||
          name === "href" ||
          name === "xlink:href" ||
          name === "src" ||
          name === "style" ||
          normalizedVal.startsWith("javascript:") ||
          normalizedVal.startsWith("vbscript:") ||
          normalizedVal.startsWith("data:")
        ) {
          el.removeAttribute(attr.name);
        }
      });
    });
    const svgEl = tpl.content.querySelector("svg");
    return svgEl ? svgEl.outerHTML : "";
  }

  function renderArtifactMediaHtml(imagePath, artId, altText) {
    const safeSrc = escapeHtml(imagePath || "");
    const safeId = escapeHtml(artId || "");
    const safeAlt = escapeHtml(altText || "故宮文物照片");
    return `<img src="${safeSrc}" alt="${safeAlt}" class="artifact-photo" data-fallback-id="${safeId}" loading="lazy" />`;
  }

  function renderDualImagesHtml(dualImages) {
    return `
      <div class="dual-photo-grid">
        ${dualImages
          .slice(0, 2)
          .map(
            (imgObj) => `
              <figure class="dual-photo-item">
                ${renderArtifactMediaHtml(imgObj.image, imgObj.artifactId, imgObj.name)}
                <figcaption class="dual-photo-caption">${escapeHtml(imgObj.name)}</figcaption>
              </figure>
            `
          )
          .join("")}
      </div>
    `;
  }

  function replaceImageWithSvgFallback(imgEl) {
    if (!imgEl || !imgEl.isConnected) return;
    const rawSrc = imgEl.getAttribute("src");
    if (rawSrc) {
      console.warn("[Biaoxing] 圖片載入失敗，已切換備用向量圖示:", rawSrc);
    }
    const artId = imgEl.dataset.fallbackId;
    const visuals = window.PLATFORM_DATA.artifactVisuals || {};
    const svgHtml = visuals[artId];
    if (svgHtml) {
      const tpl = document.createElement("template");
      tpl.innerHTML = svgHtml.trim();
      const svgEl = tpl.content.firstElementChild;
      if (svgEl) {
        svgEl.style.maxWidth = "100%";
        svgEl.style.maxHeight = "100%";
        imgEl.replaceWith(svgEl);
        return;
      }
    }
    const placeholder = document.createElement("span");
    placeholder.textContent = imgEl.alt || "文物圖示";
    placeholder.style.fontSize = "13px";
    placeholder.style.color = "var(--ink-muted)";
    imgEl.replaceWith(placeholder);
  }

  function attachImageFallbacks(container) {
    if (!container) return;
    container.querySelectorAll("img[data-fallback-id]").forEach((img) => {
      if (img.dataset.fallbackBound === "1") return;
      img.dataset.fallbackBound = "1";
      img.addEventListener("error", () => replaceImageWithSvgFallback(img), { once: true });
      if (!img.getAttribute("src")) {
        replaceImageWithSvgFallback(img);
      }
    });
  }

  function getNoviceTrackState(trackId) {
    if (!state.novice.tracks || typeof state.novice.tracks !== "object") {
      state.novice.tracks = {};
    }
    if (!state.novice.tracks[trackId]) {
      state.novice.tracks[trackId] = createDefaultTrackState();
    }
    if (!state.novice.tracks[trackId].rounds || typeof state.novice.tracks[trackId].rounds !== "object") {
      state.novice.tracks[trackId].rounds = {};
    }
    return state.novice.tracks[trackId];
  }

  function getNoviceRoundState(trackId, roundId) {
    const trackState = getNoviceTrackState(trackId);
    if (!trackState.rounds[roundId]) {
      trackState.rounds[roundId] = {
        selections: {},
        dimResults: {},
        attempts: 0,
        passed: false,
        scored: false,
        wrongDims: []
      };
    }
    return trackState.rounds[roundId];
  }

  function getTrackPassedCount(trackId) {
    const items = getTrackItems(trackId);
    return items.filter((item) => getNoviceRoundState(trackId, item.roundId).passed).length;
  }

  function getMandatoryCounts() {
    const mandatoryTracks = getMandatoryTracks();
    let done = 0;
    let total = 0;
    mandatoryTracks.forEach((t) => {
      const items = getTrackItems(t.id);
      total += items.length;
      done += items.filter((item) => getNoviceRoundState(t.id, item.roundId).passed).length;
    });
    return { done, total };
  }

  function checkMandatoryTracksCompleted() {
    const mandatoryTracks = getMandatoryTracks();
    if (mandatoryTracks.length === 0) return false;
    return mandatoryTracks.every((t) => {
      const items = getTrackItems(t.id);
      return items.length > 0 && items.every((item) => getNoviceRoundState(t.id, item.roundId).passed);
    });
  }

  function getCurrentNoviceItem() {
    const trackId = state.novice.activeTrackId || "sequence";
    const items = getTrackItems(trackId);
    if (items.length === 0) return null;
    const trackState = getNoviceTrackState(trackId);
    const idx = Math.max(0, Math.min(trackState.currentIndex, items.length - 1));
    trackState.currentIndex = idx;
    return { trackId, trackState, items, idx, item: items[idx] };
  }

  function isMissionStageUnlocked() {
    return Boolean(state.novice.mandatoryCompleted || state.missionUnlocked);
  }

  function getSchemaInfo(schemaId) {
    return window.PLATFORM_DATA.schemas.find((s) => s.id === schemaId) || window.PLATFORM_DATA.schemas[0];
  }

  function getPalaceItemState(missionId) {
    if (!state.palaceState[missionId]) {
      const mission = window.PLATFORM_DATA.palaceMissions.find((m) => m.id === missionId);
      state.palaceState[missionId] = {
        selectedSchema: null,
        schemaVerified: false,
        constructionValues: {},
        constructionAttempted: false,
        constructionVerified: false,
        chatHistory: [
          {
            role: "ai",
            text: mission.teachableAgent.misconception,
            resolved: false
          }
        ],
        agentResolved: false,
        controlReadStatic: false,
        completed: false,
        lastRubricResult: null
      };
    }
    return state.palaceState[missionId];
  }

  function ensureDemoUserIfBlank() {
    if (!state.user.className || !state.user.seatNo || !state.user.name) {
      state.user = {
        className: state.user.className || "701",
        seatNo: state.user.seatNo || "01",
        name: state.user.name || "測試鏢師"
      };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.user));
    }
  }

  /* ==================== Deterministic + Optional Live LLM Rubric Evaluator ==================== */
  function evaluateWithDeterministicRubric(text, rubric) {
    const cleanText = text.trim();
    const hasSubjective = (rubric.forbiddenSubjective || []).some((word) => cleanText.includes(word));
    const hasStructure = (rubric.structureWords || []).some((word) => cleanText.includes(word));
    const evidenceMatches = (rubric.evidenceWords || []).filter((word) => cleanText.includes(word));
    const hasEvidenceText = evidenceMatches.length >= 2 || (cleanText.length >= 22 && evidenceMatches.length >= 1);

    const dims = {
      structurePass: hasStructure,
      evidencePass: hasEvidenceText,
      objectivePass: !hasSubjective && cleanText.length >= 8
    };

    return {
      allPass: dims.structurePass && dims.evidencePass && dims.objectivePass,
      dims,
      hasSubjective
    };
  }

  async function evaluateExplanation(text, mission) {
    const rubric = mission.teachableAgent.rubric;
    const detResult = evaluateWithDeterministicRubric(text, rubric);

    if (state.apiConfig.provider !== "none" && state.apiConfig.apiKey.trim()) {
      try {
        const promptText = buildTeachableAgentPrompt(text, mission, detResult);
        const aiJson = await callExternalLlm(promptText);
        if (aiJson && typeof aiJson.pass === "boolean" && aiJson.reply) {
          return {
            allPass: aiJson.pass,
            dims: {
              structurePass: aiJson.structurePass !== undefined ? aiJson.structurePass : detResult.dims.structurePass,
              evidencePass: aiJson.evidencePass !== undefined ? aiJson.evidencePass : detResult.dims.evidencePass,
              objectivePass: aiJson.objectivePass !== undefined ? aiJson.objectivePass : detResult.dims.objectivePass
            },
            reply: aiJson.reply,
            source: "live-api"
          };
        }
      } catch (err) {
        console.warn("外部 API 呼叫失敗，自動降級為內建規準引擎:", err);
      }
    }

    const agentMeta = mission.teachableAgent;
    let reply = "";
    if (detResult.hasSubjective) {
      reply = agentMeta.followUpSubjective;
    } else if (!detResult.allPass) {
      reply = agentMeta.followUpNeedEvidence;
    } else {
      reply = agentMeta.successReply;
    }

    return {
      allPass: detResult.allPass,
      dims: detResult.dims,
      reply,
      source: "deterministic-rubric"
    };
  }

  function buildTeachableAgentPrompt(studentText, mission, detResult) {
    const misconception = mission.teachableAgent.misconception;
    const rubric = mission.teachableAgent.rubric;
    return [
      "你正在扮演教育研究平台中的「AI 菜鳥小鏢師—阿福」（可教導代理人 Teachable Agent）。",
      "你的任務是等待國中生（總鏢頭）糾正你的錯誤推論，絕不可直接代寫或自己搶先說出答案，除非學生已清楚指出結構錯誤與客觀數據證據。",
      `你原先的錯誤迷思是：「${misconception}」`,
      `學生必須涵蓋的結構詞參考：${(rubric.structureWords || []).join("、")}`,
      `學生必須涵蓋的具體證據詞參考：${(rubric.evidenceWords || []).join("、")}`,
      `學生的回覆：「${studentText}」`,
      `系統初步檢查參考：structurePass=${detResult.dims.structurePass}, evidencePass=${detResult.dims.evidencePass}, objectivePass=${detResult.dims.objectivePass}`,
      "請只輸出嚴格 JSON 格式，欄位如下：",
      '{"pass": boolean, "structurePass": boolean, "evidencePass": boolean, "objectivePass": boolean, "reply": "以阿福口吻回覆50-90字繁體中文"}'
    ].join("\n");
  }

  async function callExternalLlm(promptText) {
    const { provider, apiKey } = state.apiConfig;
    if (provider === "openai") {
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey.trim()}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.3,
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: promptText }]
        })
      });
      if (!resp.ok) throw new Error(`OpenAI HTTP ${resp.status}`);
      const data = await resp.json();
      return JSON.parse(data.choices[0].message.content);
    }

    if (provider === "gemini") {
      const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
      const resp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey.trim()
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.3 }
        })
      });
      if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
      const data = await resp.json();
      const rawText = data.candidates[0].content.parts[0].text;
      return JSON.parse(rawText);
    }
    return null;
  }

  /* ==================== Top Bar & Stage Navigation ==================== */
  function renderTopBar() {
    const pillEl = document.getElementById("userStatusPill");
    pillEl.textContent = state.checkedIn
      ? `${state.user.className}班 ${state.user.seatNo}號 ${state.user.name}`
      : "尚未報到";

    const restartTopBtn = document.getElementById("btnOpenRestartDialog");
    if (restartTopBtn) {
      restartTopBtn.classList.toggle("hidden", !state.checkedIn);
    }

    const mandatoryCounts = getMandatoryCounts();
    document.getElementById("stageBadgeNovice").textContent = `${mandatoryCounts.done}/${mandatoryCounts.total}`;

    const missions = window.PLATFORM_DATA.palaceMissions || [];
    const missionDoneCount = missions.filter((m) => getPalaceItemState(m.id).completed).length;
    document.getElementById("stageBadgeMission").textContent = `${missionDoneCount}/${missions.length}`;

    const noviceUnlocked = state.checkedIn;
    const missionUnlocked = state.checkedIn && isMissionStageUnlocked();
    const allMissionsDone = missions.length > 0 && missionDoneCount === missions.length;

    const steps = [
      {
        id: "stageStepCheckin",
        stage: "checkin",
        unlocked: true,
        done: state.checkedIn
      },
      {
        id: "stageStepNovice",
        stage: "novice",
        unlocked: noviceUnlocked,
        done: state.novice.mandatoryCompleted
      },
      {
        id: "stageStepMission",
        stage: "mission",
        unlocked: missionUnlocked,
        done: allMissionsDone
      }
    ];

    steps.forEach((s) => {
      const btn = document.getElementById(s.id);
      const isActive = state.activeStage === s.stage;
      btn.disabled = !s.unlocked;
      btn.classList.toggle("is-locked", !s.unlocked);
      btn.classList.toggle("active", isActive);
      btn.classList.toggle("done", s.done);
      if (isActive) {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    document.getElementById("viewCheckin").classList.toggle("hidden", state.activeStage !== "checkin");
    document.getElementById("viewNovice").classList.toggle("hidden", state.activeStage !== "novice");
    document.getElementById("viewMission").classList.toggle("hidden", state.activeStage !== "mission");
  }

  function switchStage(stageName) {
    if (stageName === "novice" && !state.checkedIn) return;
    if (stageName === "mission" && (!state.checkedIn || !isMissionStageUnlocked())) return;
    state.activeStage = stageName;
    saveProgress();
    logEvent("SYSTEM", stageName.toUpperCase(), "SWITCH_STAGE", `切換至階段：${stageName}`);
    renderAll();
  }

  function renderAll() {
    renderTopBar();
    renderConditionControls();
    if (state.activeStage === "checkin") renderCheckinView();
    if (state.activeStage === "novice") renderNoviceView();
    if (state.activeStage === "mission") renderMissionView();
  }

  /* ==================== Stage ①: Check-in ==================== */
  function validateCheckinField(inputEl, showErrors) {
    if (!inputEl) return false;
    const isValid = inputEl.value.trim().length > 0;
    const errId = inputEl.dataset.error || "";
    const baseHintId = inputEl.id.replace(/^input/, "hintInput");

    if (showErrors || inputEl.dataset.touched === "1") {
      inputEl.setAttribute("aria-invalid", isValid ? "false" : "true");
      inputEl.classList.toggle("user-invalid-fallback", !isValid);
      inputEl.classList.toggle("user-valid-fallback", isValid);
      if (errId) {
        inputEl.setAttribute("aria-describedby", isValid ? baseHintId : `${baseHintId} ${errId}`);
      }
    } else {
      inputEl.setAttribute("aria-invalid", "false");
      inputEl.classList.remove("user-invalid-fallback", "user-valid-fallback");
      inputEl.setAttribute("aria-describedby", baseHintId);
    }
    return isValid;
  }

  function renderCheckinView() {
    const fields = [
      { id: "inputClass", val: state.user.className },
      { id: "inputSeat", val: state.user.seatNo },
      { id: "inputName", val: state.user.name }
    ];
    fields.forEach(({ id, val }) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (document.activeElement !== el && val && !el.value) {
        el.value = val;
      }
      if (!el.dataset.touched) {
        validateCheckinField(el, false);
      }
    });
  }

  /* ==================== Stage ②: Novice Practice Hall (5 Tracks × 4 Scaffolds) ==================== */
  function renderNoviceToast() {
    const toastEl = document.getElementById("noviceToast");
    const { type, message } = state.noviceToast;
    toastEl.className = "novice-toast" + (type ? ` ${type}` : "");
    toastEl.textContent = message || "";
  }

  function getDimResultClass(rState, dimIdx) {
    const dimResult = rState.dimResults ? rState.dimResults[dimIdx] : undefined;
    if (dimResult === true) return " is-correct";
    if (dimResult === false) return " is-wrong";
    return "";
  }

  function renderDimOptionsHtml(dim, dimIdx, rState) {
    const selectedVal = rState.selections[dimIdx] || "";
    const dimResult = rState.dimResults ? rState.dimResults[dimIdx] : undefined;
    const optionsHtml = (dim.options || [])
      .map((opt) => {
        const isSelected = selectedVal === opt;
        let labelCls = "option-check-label";
        if (isSelected) {
          if (dimResult === true) labelCls += " is-correct";
          else if (dimResult === false) labelCls += " is-wrong";
          else labelCls += " is-selected";
        }
        return `
          <label class="${labelCls}">
            <input type="radio" name="novice_dim_${dimIdx}" value="${escapeHtml(opt)}" ${isSelected ? "checked" : ""} />
            <span>${escapeHtml(opt)}</span>
          </label>
        `;
      })
      .join("");
    return `<div class="dim-options">${optionsHtml}</div>`;
  }

  function renderNoviceScaffoldHtml(item, rState) {
    const scaffoldType = item.scaffoldType || "hierarchy";
    const dims = item.dimensions || [];

    if (scaffoldType === "sequence") {
      return {
        hint: "請依左側情報卡的時序或工序線索，依序完成「步驟 ① ➔ ② ➔ ③」勾選：",
        html: `
          <div class="sequence-scaffold">
            ${dims
              .map((dim, dimIdx) => {
                const resCls = getDimResultClass(rState, dimIdx);
                const cardHtml = `
                  <div class="seq-step-card dim-row${resCls}" data-dim-row="${dimIdx}">
                    <div class="seq-step-title">${escapeHtml(dim.dimName)}</div>
                    ${renderDimOptionsHtml(dim, dimIdx, rState)}
                  </div>
                `;
                return dimIdx < dims.length - 1
                  ? `${cardHtml}<div class="seq-arrow" aria-hidden="true">➔</div>`
                  : cardHtml;
              })
              .join("")}
          </div>
        `
      };
    }

    if (scaffoldType === "table") {
      const cfg = item.tableConfig || { colHeaders: ["對象一", "對象二"], rows: [] };
      const colHeaders = cfg.colHeaders || [];
      const rows = cfg.rows || [];
      return {
        hint: "請依左側情報卡或雙圖線索，補齊比較表格中的挖空欄位：",
        html: `
          <div class="table-scaffold">
            <table class="novice-compare-table">
              <thead>
                <tr>
                  <th scope="col">比較維度</th>
                  ${colHeaders.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (row) => `
                      <tr>
                        <th scope="row">${escapeHtml(row.rowLabel)}</th>
                        ${(row.cells || [])
                          .map((cell, cIdx) => {
                            const colLabel = colHeaders[cIdx] || "";
                            if (typeof cell.dimIndex === "number" && dims[cell.dimIndex]) {
                              const dimIdx = cell.dimIndex;
                              const resCls = getDimResultClass(rState, dimIdx);
                              return `
                                <td class="table-blank-cell dim-row${resCls}" data-dim-row="${dimIdx}" data-col-label="${escapeHtml(colLabel)}">
                                  ${renderDimOptionsHtml(dims[dimIdx], dimIdx, rState)}
                                </td>
                              `;
                            }
                            return `<td class="table-anchor-cell" data-col-label="${escapeHtml(colLabel)}">${escapeHtml(cell.value || "")}</td>`;
                          })
                          .join("")}
                      </tr>
                    `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
      };
    }

    if (scaffoldType === "chart") {
      return {
        hint: "請依左側統計／示意圖表，完成三步讀圖階梯判讀：",
        html: `
          <div class="chart-scaffold">
            ${dims
              .map((dim, dimIdx) => {
                const resCls = getDimResultClass(rState, dimIdx);
                return `
                  <div class="chart-step-card dim-row${resCls}" data-dim-row="${dimIdx}">
                    <div class="chart-step-title">${escapeHtml(dim.dimName)}</div>
                    ${renderDimOptionsHtml(dim, dimIdx, rState)}
                  </div>
                `;
              })
              .join("")}
          </div>
        `
      };
    }

    // Default: hierarchy
    return {
      hint: "請依左側情報卡說明，完成右側階層概念分支勾選：",
      html: `
        <div class="tree-diagram">
          <div class="tree-root-wrap">
            <div class="tree-root-node">${escapeHtml(item.rootLabel || "文物")}</div>
          </div>
          <div class="tree-dimensions">
            ${dims
              .map((dim, dimIdx) => {
                const resCls = getDimResultClass(rState, dimIdx);
                return `
                  <div class="dim-row${resCls}" data-dim-row="${dimIdx}">
                    <div class="concept-node">${escapeHtml(dim.dimName)}</div>
                    ${renderDimOptionsHtml(dim, dimIdx, rState)}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
    };
  }

  function renderNoviceTrackTabs() {
    const tabsEl = document.getElementById("noviceTrackTabs");
    if (!tabsEl) return;

    const tracks = getNoviceTracks();
    const activeTrackId = state.novice.activeTrackId || "sequence";
    const focusedTrackId =
      document.activeElement && tabsEl.contains(document.activeElement)
        ? document.activeElement.dataset.trackId
        : null;

    tabsEl.innerHTML = tracks
      .map((track) => {
        const items = getTrackItems(track.id);
        const total = items.length || track.count || 10;
        const passed = getTrackPassedCount(track.id);
        const isActive = track.id === activeTrackId;
        const isDone = items.length > 0 && passed === items.length;
        const cls = ["track-tab", isActive ? "is-active" : "", isDone ? "is-done" : ""]
          .filter(Boolean)
          .join(" ");

        return `
          <button
            type="button"
            class="${cls}"
            role="tab"
            id="trackTab_${escapeHtml(track.id)}"
            aria-selected="${isActive ? "true" : "false"}"
            tabindex="${isActive ? "0" : "-1"}"
            data-track-id="${escapeHtml(track.id)}"
          >
            <span class="track-tag${track.isBonus ? " is-bonus" : ""}">${escapeHtml(track.badgePrefix)}</span>
            <span class="track-tab-name">${escapeHtml(track.label)}</span>
            <span class="track-tab-count">${passed}/${total}</span>
          </button>
        `;
      })
      .join("");

    const tabButtons = Array.from(tabsEl.querySelectorAll('[role="tab"]'));
    tabButtons.forEach((btn, tabIdx) => {
      btn.addEventListener("click", () => {
        const nextTrackId = btn.dataset.trackId;
        if (!nextTrackId || nextTrackId === state.novice.activeTrackId) return;
        SoundFX.play("tap");
        const nextTrack = getTrackDef(nextTrackId);
        state.novice.activeTrackId = nextTrackId;
        state.noviceToast = { type: "", message: "" };
        logEvent(
          "STAGE2_NOVICE",
          nextTrackId.toUpperCase(),
          "SWITCH_TRACK",
          `切換至「${nextTrack ? nextTrack.label : nextTrackId}」`,
          "",
          { trackId: nextTrackId }
        );
        saveProgress();
        renderNoviceView();
        const newTab = document.getElementById(`trackTab_${nextTrackId}`);
        if (newTab) newTab.focus();
      });

      btn.addEventListener("keydown", (ev) => {
        let targetIdx = null;
        if (ev.key === "ArrowRight") {
          targetIdx = (tabIdx + 1) % tabButtons.length;
        } else if (ev.key === "ArrowLeft") {
          targetIdx = (tabIdx - 1 + tabButtons.length) % tabButtons.length;
        } else if (ev.key === "Home") {
          targetIdx = 0;
        } else if (ev.key === "End") {
          targetIdx = tabButtons.length - 1;
        }
        if (targetIdx !== null) {
          ev.preventDefault();
          tabButtons.forEach((t, i) => t.setAttribute("tabindex", i === targetIdx ? "0" : "-1"));
          tabButtons[targetIdx].focus();
        }
      });
    });

    if (focusedTrackId) {
      const targetTab = document.getElementById(`trackTab_${focusedTrackId}`);
      if (targetTab) targetTab.focus();
    }
  }

  function renderNoviceView() {
    renderNoviceTrackTabs();

    const current = getCurrentNoviceItem();
    if (!current) return;
    const { trackId, trackState, items, idx, item } = current;
    const trackDef = getTrackDef(trackId);
    const rState = getNoviceRoundState(trackId, item.roundId);

    // HUD
    if (trackDef) {
      document.getElementById("noviceTrackTitle").textContent =
        `${trackDef.badgePrefix}・${trackDef.label}：${trackDef.subtitle}`;
    }
    document.getElementById("noviceRoundBadge").textContent = `回合：${idx + 1} / ${items.length}`;
    document.getElementById("noviceScoreBadge").textContent = `本館得分：${trackState.score} 分`;

    const dotsEl = document.getElementById("noviceProgressDots");
    dotsEl.innerHTML = items
      .map((it, i) => {
        const rs = getNoviceRoundState(trackId, it.roundId);
        const cls = ["progress-dot"];
        if (i === idx) cls.push("current");
        else if (rs.passed) cls.push("correct");
        else if (rs.wrongDims && rs.wrongDims.length > 0) cls.push("wrong");
        return `<button type="button" class="${cls.join(" ")}" data-novice-dot="${i}" title="第 ${i + 1} 題：${escapeHtml(it.name)}" style="padding:0; cursor:pointer;">${rs.passed ? "✓" : i + 1}</button>`;
      })
      .join("");

    dotsEl.querySelectorAll("[data-novice-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        SoundFX.play("tap");
        trackState.currentIndex = Number(dot.dataset.noviceDot);
        state.noviceToast = { type: "", message: "" };
        saveProgress();
        renderNoviceView();
      });
    });

    renderNoviceToast();

    // Left Boardgame Card Pane
    const cardPane = document.getElementById("noviceCardPane");
    const sealEl = cardPane.querySelector(".card-cat-seal");
    sealEl.className = `card-cat-seal ${CATEGORY_SEAL_MAP[item.category] || "seal-copper"}`;
    sealEl.textContent = item.category;
    sealEl.setAttribute("aria-label", `類別：${item.category}`);

    cardPane.querySelector(".card-title").textContent = item.name;
    cardPane.querySelector(".card-subtitle").textContent = item.subtitle;

    const mediaSlot = document.getElementById("noviceMediaSlot");
    mediaSlot.className = "card-photo-frame";
    mediaSlot.setAttribute("tabindex", "0");
    mediaSlot.setAttribute("role", "button");

    if (Array.isArray(item.dualImages) && item.dualImages.length >= 2) {
      mediaSlot.classList.add("is-dual");
      mediaSlot.setAttribute("aria-label", `放大對照檢視 ${item.name}`);
      mediaSlot.innerHTML =
        renderDualImagesHtml(item.dualImages) +
        '<span class="card-zoom-pill">🔍 放大對照</span>';
      attachImageFallbacks(mediaSlot);
    } else if (item.chartSvg) {
      mediaSlot.classList.add("is-svg-chart");
      mediaSlot.setAttribute("aria-label", `放大檢視圖表 ${item.chartTitle || item.name}`);
      const titleHtml = item.chartTitle
        ? `<p class="chart-svg-title">${escapeHtml(item.chartTitle)}</p>`
        : "";
      mediaSlot.innerHTML =
        titleHtml +
        sanitizeSvgHtml(item.chartSvg) +
        '<span class="card-zoom-pill">🔍 放大檢視圖表</span>';
    } else {
      mediaSlot.setAttribute("aria-label", `放大鑑賞 ${item.name}`);
      mediaSlot.innerHTML =
        renderArtifactMediaHtml(item.image, item.artifactId, item.name) +
        '<span class="card-zoom-pill">🔍 放大鑑賞</span>';
      attachImageFallbacks(mediaSlot);
    }

    const wrongDims = Array.isArray(rState.wrongDims) ? rState.wrongDims : [];
    const descBox = cardPane.querySelector(".card-desc-box");
    descBox.innerHTML = (item.clueSegments || [])
      .map((seg) => {
        const isHighlighted =
          seg.dimIndex !== null && seg.dimIndex !== undefined && wrongDims.includes(seg.dimIndex);
        const dimAttr =
          seg.dimIndex !== null && seg.dimIndex !== undefined ? String(seg.dimIndex) : "";
        return `<span class="clue-span${isHighlighted ? " clue-highlight" : ""}" data-clue-dim="${dimAttr}">${escapeHtml(seg.text)}</span>`;
      })
      .join("");

    // Right Scaffold Pane
    const scaffoldData = renderNoviceScaffoldHtml(item, rState);
    const promptHintEl = document.getElementById("novicePromptHint");
    if (promptHintEl) promptHintEl.textContent = scaffoldData.hint;

    const scaffoldBodyEl = document.getElementById("noviceScaffoldBody");
    scaffoldBodyEl.innerHTML = scaffoldData.html;

    scaffoldBodyEl.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        SoundFX.play("tap");
        const dimIdx = Number(radio.name.replace("novice_dim_", ""));
        rState.selections[dimIdx] = radio.value;
        if (rState.dimResults) {
          delete rState.dimResults[dimIdx];
        }
        saveProgress();
        // Update row and option classes locally so left-side clue highlight remains visible until confirm
        const rowEl = scaffoldBodyEl.querySelector(`[data-dim-row="${dimIdx}"]`);
        if (rowEl) {
          rowEl.classList.remove("is-wrong", "is-correct");
          rowEl.querySelectorAll(".option-check-label").forEach((lbl) => {
            const input = lbl.querySelector("input");
            lbl.classList.remove("is-wrong", "is-correct", "is-selected");
            if (input && input.checked) {
              lbl.classList.add("is-selected");
            }
          });
        }
      });
    });

    // Completion Banner (shown when all 4 mandatory tracks are completed)
    const bannerEl = document.getElementById("noviceCompleteBanner");
    bannerEl.classList.toggle("hidden", !state.novice.mandatoryCompleted);
    if (state.novice.mandatoryCompleted) {
      const mandatoryTracks = getMandatoryTracks();
      const mandatoryScore = mandatoryTracks.reduce((sum, t) => sum + getNoviceTrackState(t.id).score, 0);
      const mandatoryMax = mandatoryTracks.reduce((sum, t) => sum + getTrackItems(t.id).length * 10, 0);
      const scienceItems = getTrackItems("science");
      const sciencePassed = getTrackPassedCount("science");
      const bonusNote =
        scienceItems.length > 0
          ? `（選修科普挑戰館已過關 ${sciencePassed}/${scienceItems.length} 題，可隨時繼續挑戰加分！）`
          : "";
      bannerEl.querySelector(".novice-complete-summary").textContent =
        `你已完成四大必修圖表練功館共 ${mandatoryMax / 10} 題挑戰（必修總分 ${mandatoryScore} / ${mandatoryMax} 分）${bonusNote}，準備好接下正式走鏢委託了嗎？`;
    }
  }

  function handleNoviceConfirm() {
    const current = getCurrentNoviceItem();
    if (!current) return;
    const { trackId, trackState, items, idx, item } = current;
    const trackDef = getTrackDef(trackId);
    const rState = getNoviceRoundState(trackId, item.roundId);

    const missingDims = [];
    (item.dimensions || []).forEach((dim, dimIdx) => {
      if (!rState.selections[dimIdx]) {
        missingDims.push(dim.dimName);
      }
    });

    if (missingDims.length > 0) {
      SoundFX.play("wrong");
      state.noviceToast = {
        type: "is-info",
        message: `請先完成全部項目的勾選再按確定（尚未勾選：${missingDims.join("、")}）。`
      };
      renderNoviceToast();
      return;
    }

    rState.attempts += 1;
    const dimResults = {};
    const wrongDims = [];
    const selectionSummary = [];

    (item.dimensions || []).forEach((dim, dimIdx) => {
      const chosen = rState.selections[dimIdx];
      const ok = chosen === dim.correct;
      dimResults[dimIdx] = ok;
      if (!ok) wrongDims.push(dimIdx);
      selectionSummary.push(`${dim.dimName}=${chosen}(${ok ? "✓" : "✕"})`);
    });

    rState.dimResults = dimResults;
    rState.wrongDims = wrongDims;
    const allCorrect = wrongDims.length === 0;

    logEvent(
      "STAGE2_NOVICE",
      item.roundId,
      "NOVICE_CHECK_ROUND",
      `第${rState.attempts}次確認「${item.name}」：${selectionSummary.join("；")}`,
      allCorrect,
      { trackId, scaffoldType: item.scaffoldType }
    );

    if (allCorrect) {
      rState.passed = true;
      let earnedPoints = false;
      if (!rState.scored) {
        rState.scored = true;
        trackState.score += 10;
        earnedPoints = true;
      }

      const allTrackPassed = items.every((it) => getNoviceRoundState(trackId, it.roundId).passed);
      if (allTrackPassed) {
        SoundFX.play("fanfare");
        if (!trackState.completed) {
          trackState.completed = true;
          logEvent(
            "STAGE2_NOVICE",
            trackId.toUpperCase(),
            "NOVICE_TRACK_COMPLETE",
            `完成「${trackDef ? trackDef.label : trackId}」${items.length} 題，本館得分 ${trackState.score} 分`,
            true,
            { trackId, scaffoldType: item.scaffoldType }
          );
        }

        const allMandatoryDone = checkMandatoryTracksCompleted();
        const wasMandatoryDone = state.novice.mandatoryCompleted;
        if (allMandatoryDone) {
          state.novice.mandatoryCompleted = true;
          state.missionUnlocked = true;
          if (!wasMandatoryDone) {
            const mandatoryCounts = getMandatoryCounts();
            logEvent(
              "STAGE2_NOVICE",
              "ALL_MANDATORY",
              "NOVICE_ALL_MANDATORY_COMPLETE",
              `完成四大必修館共 ${mandatoryCounts.total} 題，解鎖階段 ③ 正式走鏢試煉`,
              true,
              { trackId, scaffoldType: item.scaffoldType }
            );
            state.noviceToast = {
              type: "is-correct",
              message: `✓ 第 ${idx + 1} 題「${item.name}」全對${earnedPoints ? " +10 分" : ""}！恭喜完成四大必修館全部 ${mandatoryCounts.total} 題，已解鎖「③ 正式走鏢試煉」！您可前往走鏢或繼續挑戰「⭐ 科普挑戰館」。`
            };
          } else {
            state.noviceToast = {
              type: "is-correct",
              message: `✓ 第 ${idx + 1} 題「${item.name}」全對${earnedPoints ? " +10 分" : ""}！「${trackDef ? trackDef.label : trackId}」${items.length}/${items.length} 題已全數過關！`
            };
          }
        } else {
          state.noviceToast = {
            type: "is-correct",
            message: `✓ 第 ${idx + 1} 題「${item.name}」全對${earnedPoints ? " +10 分" : ""}！恭喜「${trackDef ? trackDef.label : trackId}」${items.length} 題全過關！請切換上方其他必修館繼續練功。`
          };
        }
      } else {
        SoundFX.play("correct");
        let nextIdx = items.findIndex((it, i) => i > idx && !getNoviceRoundState(trackId, it.roundId).passed);
        if (nextIdx === -1) {
          nextIdx = items.findIndex((it) => !getNoviceRoundState(trackId, it.roundId).passed);
        }
        if (nextIdx === -1) {
          nextIdx = Math.min(idx + 1, items.length - 1);
        }
        trackState.currentIndex = nextIdx;
        state.noviceToast = {
          type: "is-correct",
          message: `✓ 第 ${idx + 1} 題「${item.name}」全對${earnedPoints ? " +10 分" : ""}！已進入第 ${nextIdx + 1} 題。`
        };
      }
    } else {
      SoundFX.play("wrong");
      const wrongNames = wrongDims.map((dIdx) => item.dimensions[dIdx].dimName).join("、");
      state.noviceToast = {
        type: "is-wrong",
        message: `✕ 「${wrongNames}」與情報卡記載不符，請依左側高亮線索訂正後再按確定！`
      };
    }

    saveProgress();
    renderTopBar();
    renderNoviceView();
  }

  /* ==================== Stage ③: Formal Escort Mission (P1–P4) ==================== */
  function renderMissionView() {
    const missions = window.PLATFORM_DATA.palaceMissions || [];
    const mission = missions.find((m) => m.id === state.activeMissionId) || missions[0];
    if (!mission) return;
    const mState = getPalaceItemState(mission.id);

    const pillsEl = document.getElementById("missionPills");
    pillsEl.innerHTML = missions
      .map((m) => {
        const ms = getPalaceItemState(m.id);
        const cls = ["mission-pill", m.id === mission.id ? "active" : "", ms.completed ? "completed" : ""]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-mission-id="${m.id}">${ms.completed ? "✓ " : ""}${escapeHtml(m.title)}</button>`;
      })
      .join("");

    pillsEl.querySelectorAll("[data-mission-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeMissionId = btn.dataset.missionId;
        state.hoveredArtifactId = null;
        logEvent("VOL1_PALACE", state.activeMissionId, "SELECT_MISSION", `切換至 ${state.activeMissionId}`);
        saveProgress();
        renderMissionView();
      });
    });

    const doneCount = missions.filter((m) => getPalaceItemState(m.id).completed).length;
    document.getElementById("missionProgressText").textContent = `已完成 ${doneCount} / ${missions.length} 項委託`;

    renderMissionLeftPane(mission);
    renderMissionRightPane(mission, mState, missions, doneCount);
  }

  function renderMissionLeftPane(mission) {
    const leftPane = document.getElementById("missionLeftPane");
    leftPane.innerHTML = `
      <div class="pane-header">
        <h2>左欄：走鏢委託與文物圖卡</h2>
        <span style="font-size:12px; color:var(--ink-muted);">點擊文物照片可高清鑑賞</span>
      </div>

      <div class="mission-brief-box">
        <span class="hero-tag">鏢師：${escapeHtml(mission.hero)} ・ 威望值 ${mission.威望}</span>
        <div style="font-size:14px; font-weight:600; color:var(--ink-primary);">${escapeHtml(mission.brief)}</div>
      </div>

      <div class="mission-artifact-list">
        ${mission.artifacts
          .map((art) => {
            const isHighlighted = state.hoveredArtifactId === art.id;
            const sealClass = CATEGORY_SEAL_MAP[art.category] || "seal-copper";
            return `
              <article class="mission-artifact-card ${isHighlighted ? "signal-highlight" : ""}" data-artifact-card="${escapeHtml(art.id)}">
                <div class="mission-artifact-thumb" data-zoom-artifact="${escapeHtml(art.id)}" tabindex="0" role="button" aria-label="放大鑑賞 ${escapeHtml(art.name)}">
                  ${renderArtifactMediaHtml(art.image, art.id, art.name)}
                  <span class="artifact-thumb-hint">放大</span>
                </div>
                <div>
                  <div class="mission-artifact-meta">
                    <span class="card-cat-seal ${sealClass}" aria-label="${escapeHtml(art.categoryLabel || art.category)}" style="width:28px; height:28px; font-size:14px;">${escapeHtml(art.category)}</span>
                    <h3 class="mission-artifact-title">${escapeHtml(art.name)}</h3>
                    <span style="font-size:12px; color:var(--ink-muted);">・${escapeHtml(art.subtitle)}</span>
                  </div>
                  <p class="mission-artifact-text">${escapeHtml(art.text)}</p>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    attachImageFallbacks(leftPane);

    leftPane.querySelectorAll("[data-zoom-artifact]").forEach((el) => {
      const openZoom = () => {
        const artId = el.dataset.zoomArtifact;
        const art = mission.artifacts.find((a) => a.id === artId);
        if (!art) return;
        logEvent("VOL1_PALACE", mission.id, "EYE_ZOOM_ARTIFACT", `高清鑑賞：${art.name}`);
        openArtifactZoomDialog(art);
      };
      el.addEventListener("click", openZoom);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openZoom();
        }
      });
    });
  }

  function renderMissionRightPane(mission, mState, missions, doneCount) {
    const rightPane = document.getElementById("missionRightPane");
    const schemas = window.PLATFORM_DATA.schemas || [];
    const targetSchemaInfo = getSchemaInfo(mission.targetSchema);

    let stepAHtml = "";
    let stepBHtml = "";
    let stepCHtml = "";

    if (!mState.schemaVerified) {
      // Progressive Disclosure Stage 1: ONLY Step A
      let schemaFeedbackHtml = "";
      if (mState.selectedSchema) {
        schemaFeedbackHtml = `<div class="feedback-strip feedback-err">✕ 這個結構不太適合本任務喔！提示：再看看委託說明中的結構信號詞（例如：${escapeHtml(targetSchemaInfo.signalWords)}）。</div>`;
      }
      stepAHtml = `
        <div class="step-card">
          <div class="step-card-header">
            <h3>步驟 A：選擇圖表結構</h3>
            <span class="step-pill">進行中</span>
          </div>
          <p style="margin:0 0 10px; font-size:13.5px; color:var(--ink-secondary);">
            本趟走鏢應該選用哪一種《鏢行天下》圖表結構來整理文物？
          </p>
          <div class="schema-choice-grid">
            ${schemas
              .map((sc) => {
                const isSelected = mState.selectedSchema === sc.id;
                const isWrong = isSelected && !mState.schemaVerified;
                return `
                  <button type="button" class="schema-choice-btn ${isWrong ? "wrong" : ""}" data-choose-schema="${escapeHtml(sc.id)}">
                    <strong>${escapeHtml(sc.code)}（${escapeHtml(sc.hero)}）</strong>
                    <span>${escapeHtml(sc.signalWords)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
          ${schemaFeedbackHtml}
        </div>
      `;
    } else if (!mState.constructionVerified) {
      // Progressive Disclosure Stage 2: Step A collapsed summary + Step B expanded (NO Step C)
      stepAHtml = `
        <div class="step-collapsed-summary">
          <span>✓ 步驟 A 已確認圖表結構：${escapeHtml(targetSchemaInfo.code)}（${escapeHtml(targetSchemaInfo.hero)}）</span>
        </div>
      `;
      stepBHtml = renderStepBCard(mission, mState);
    } else {
      // Progressive Disclosure Stage 3: Step A collapsed summary + Step B <details> (closed by default) + Step C expanded
      stepAHtml = `
        <div class="step-collapsed-summary">
          <span>✓ 步驟 A 已確認圖表結構：${escapeHtml(targetSchemaInfo.code)}（${escapeHtml(targetSchemaInfo.hero)}）</span>
        </div>
      `;
      stepBHtml = `
        <details class="step-summary-details">
          <summary>✓ 步驟 B 已完成「${escapeHtml(targetSchemaInfo.code)}」跨文物圖表建構（點擊可展開回顧）</summary>
          <div class="step-summary-details-body">
            ${renderConstructionPreviewHtml(mission, mState, true)}
          </div>
        </details>
      `;
      stepCHtml = renderStepCCard(mission, mState, missions, doneCount);
    }

    rightPane.innerHTML = `
      <div class="pane-header">
        <h2>右欄：任務拆解與檢核</h2>
        <span style="font-size:12px; font-weight:700; color:${mState.completed ? "var(--jade-green)" : "var(--ink-muted)"};">
          ${mState.completed ? "✓ 本趟走鏢已完成" : "分步進行中"}
        </span>
      </div>
      ${stepAHtml}
      ${stepBHtml}
      ${stepCHtml}
    `;

    // Bind Step A
    rightPane.querySelectorAll("[data-choose-schema]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.chooseSchema;
        mState.selectedSchema = chosen;
        mState.schemaVerified = chosen === mission.targetSchema;
        SoundFX.play(mState.schemaVerified ? "correct" : "wrong");
        logEvent("VOL1_PALACE", mission.id, "HEART_SELECT_SCHEMA", `選擇結構：${chosen}`, mState.schemaVerified);
        saveProgress();
        renderMissionView();
      });
    });

    // Bind Step B (or review hover signals inside <details>)
    bindConstructionEvents(rightPane, mission, mState);

    // Bind Step C
    if (mState.schemaVerified && mState.constructionVerified) {
      if (state.condition === "experimental") {
        bindPalaceAgentEvents(rightPane, mission, mState);
      } else {
        bindPalaceControlEvents(rightPane, mission, mState);
      }
      const btnNext = rightPane.querySelector("#btnNextMission");
      if (btnNext) {
        btnNext.addEventListener("click", () => {
          SoundFX.play("tap");
          state.activeMissionId = btnNext.dataset.nextMission;
          state.hoveredArtifactId = null;
          logEvent("VOL1_PALACE", state.activeMissionId, "SELECT_MISSION", `前往下一趟走鏢：${state.activeMissionId}`);
          saveProgress();
          renderMissionView();
        });
      }
      const btnRestartMissionAll = rightPane.querySelector("#btnRestartFromMissionComplete");
      if (btnRestartMissionAll) {
        btnRestartMissionAll.addEventListener("click", () => openStudentRestartDialog("full"));
      }
    }
  }

  function renderConstructionPreviewHtml(mission, mState, readonly) {
    const c = mission.construction;
    const disabledAttr = readonly ? "disabled" : "";
    if (c.type === "sequence") {
      return `
        <div style="font-size:13px; margin:8px 0 10px;">${escapeHtml(c.prompt)}</div>
        <div class="sequence-slots">
          ${c.slots
            .map((slot, i) => {
              const artVal = mState.constructionValues[`art_${i}`] || "";
              const tagVal = mState.constructionValues[`tag_${i}`] || "";
              return `
                <div class="slot-card ${artVal && tagVal ? "filled" : ""}" data-hover-artifact="${escapeHtml(artVal)}">
                  <div style="font-size:12px; font-weight:700; color:var(--porcelain-blue);">${escapeHtml(slot.slotLabel)}</div>
                  <select data-construct-key="art_${i}" ${disabledAttr}>
                    <option value="">-- 選擇文物 --</option>
                    ${c.artifactOptions
                      .map((opt) => `<option value="${escapeHtml(opt.value)}" ${artVal === opt.value ? "selected" : ""}>${escapeHtml(opt.label)}</option>`)
                      .join("")}
                  </select>
                  <select data-construct-key="tag_${i}" ${disabledAttr}>
                    <option value="">-- 對應朝代 --</option>
                    ${c.tagOptions
                      .map((t) => `<option value="${escapeHtml(t)}" ${tagVal === t ? "selected" : ""}>${escapeHtml(t)}</option>`)
                      .join("")}
                  </select>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    if (c.type === "hierarchy") {
      return `
        <div class="hierarchy-tree" style="margin-top:8px;">
          <div class="hierarchy-root">${escapeHtml(c.rootLabel)}</div>
          <div class="hierarchy-branches">
            ${c.branches
              .map((br, i) => {
                const val = mState.constructionValues[`br_${i}`] || "";
                return `
                  <div class="slot-card ${val ? "filled" : ""}" data-hover-artifact="${escapeHtml(val)}">
                    <div style="font-size:12.5px; font-weight:700; color:var(--porcelain-blue);">${escapeHtml(br.branchLabel)}</div>
                    <select data-construct-key="br_${i}" ${disabledAttr}>
                      <option value="">-- 歸入代表文物 --</option>
                      ${c.artifactOptions
                        .map((opt) => `<option value="${escapeHtml(opt.value)}" ${val === opt.value ? "selected" : ""}>${escapeHtml(opt.label)}</option>`)
                        .join("")}
                    </select>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    if (c.type === "table") {
      return `
        <table class="construct-table" style="margin-top:8px;">
          <thead>
            <tr>
              <th>比較維度</th>
              ${c.columns.map((col, idx) => `<th data-hover-artifact="${escapeHtml(mission.artifacts[idx].id)}">${escapeHtml(col)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${c.rows
              .map(
                (row, rIdx) => `
                  <tr>
                    <td><strong>${escapeHtml(row.dim)}</strong></td>
                    ${row.cells
                      .map((cell, cIdx) => {
                        const key = `tbl_${rIdx}_${cIdx}`;
                        const val = mState.constructionValues[key] || "";
                        return `
                          <td data-hover-artifact="${escapeHtml(mission.artifacts[cIdx].id)}">
                            <select class="builder-select" style="margin-top:0;" data-construct-key="${key}" ${disabledAttr}>
                              <option value="">請選擇</option>
                              ${cell.options
                                .map((o) => `<option value="${escapeHtml(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                                .join("")}
                            </select>
                          </td>
                        `;
                      })
                      .join("")}
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      `;
    }

    if (c.type === "chart") {
      return `
        <div style="margin:8px 0 10px; border:1px solid var(--border-color); border-radius:6px; overflow:hidden;">
          ${c.chartSvg}
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
          ${c.fields
            .map((fld, idx) => {
              const key = `cht_${idx}`;
              const val = mState.constructionValues[key] || "";
              return `
                <div class="slot-card ${val ? "filled" : ""}">
                  <div style="font-size:12px; font-weight:700;">${escapeHtml(fld.label)}</div>
                  <select data-construct-key="${key}" ${disabledAttr}>
                    <option value="">請判讀</option>
                    ${fld.options
                      .map((o) => `<option value="${escapeHtml(o)}" ${val === o ? "selected" : ""}>${escapeHtml(o)}</option>`)
                      .join("")}
                  </select>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }
    return "";
  }

  function renderStepBCard(mission, mState) {
    const innerHtml = renderConstructionPreviewHtml(mission, mState, false);
    const statusMsg =
      mState.constructionAttempted && !mState.constructionVerified
        ? `<div class="feedback-strip feedback-err">✕ 圖表內有部分對應不正確，請再核對左欄文物卡片的說明（滑鼠移過表格／格位可與左欄連動）。</div>`
        : "";

    return `
      <div class="step-card">
        <div class="step-card-header">
          <h3>步驟 B：組裝跨文物圖表</h3>
          <span class="step-pill">進行中</span>
        </div>
        <div class="builder-box">
          ${innerHtml}
          <div style="margin-top:12px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn-primary" id="btnVerifyConstruction">驗證圖表建構</button>
            <span style="font-size:12px; color:var(--ink-muted);">滑鼠移過格子可與左欄文物視覺連動</span>
          </div>
          ${statusMsg}
        </div>
      </div>
    `;
  }

  function bindConstructionEvents(rightPane, mission, mState) {
    rightPane.querySelectorAll("[data-construct-key]").forEach((sel) => {
      sel.addEventListener("change", () => {
        mState.constructionValues[sel.dataset.constructKey] = sel.value;
        const card = sel.closest(".slot-card");
        if (card) {
          if (mission.construction.type === "sequence") {
            const idx = sel.dataset.constructKey.split("_")[1];
            const bothFilled =
              Boolean(mState.constructionValues[`art_${idx}`]) &&
              Boolean(mState.constructionValues[`tag_${idx}`]);
            card.classList.toggle("filled", bothFilled);
            card.dataset.hoverArtifact = mState.constructionValues[`art_${idx}`] || "";
          } else {
            card.classList.toggle("filled", Boolean(sel.value));
            if (sel.dataset.constructKey.startsWith("br_")) {
              card.dataset.hoverArtifact = sel.value || "";
            }
          }
        }
        saveProgress();
      });
    });

    rightPane.querySelectorAll("[data-hover-artifact]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const artId = el.dataset.hoverArtifact;
        if (!artId) return;
        state.hoveredArtifactId = artId;
        document.querySelectorAll(`[data-artifact-card="${artId}"]`).forEach((c) => c.classList.add("signal-highlight"));
      });
      el.addEventListener("mouseleave", () => {
        state.hoveredArtifactId = null;
        document.querySelectorAll(".mission-artifact-card.signal-highlight").forEach((c) => c.classList.remove("signal-highlight"));
      });
    });

    const btnVerify = rightPane.querySelector("#btnVerifyConstruction");
    if (btnVerify) {
      btnVerify.addEventListener("click", () => {
        const c = mission.construction;
        let ok = true;
        if (c.type === "sequence") {
          ok = c.slots.every(
            (s, i) =>
              mState.constructionValues[`art_${i}`] === s.expectedArtifact &&
              mState.constructionValues[`tag_${i}`] === s.expectedTag
          );
        } else if (c.type === "hierarchy") {
          ok = c.branches.every((b, i) => mState.constructionValues[`br_${i}`] === b.expectedArtifact);
        } else if (c.type === "table") {
          ok = c.rows.every((r, rIdx) =>
            r.cells.every((cell, cIdx) => mState.constructionValues[`tbl_${rIdx}_${cIdx}`] === cell.expected)
          );
        } else if (c.type === "chart") {
          ok = c.fields.every((f, idx) => mState.constructionValues[`cht_${idx}`] === f.expected);
        }

        mState.constructionAttempted = true;
        mState.constructionVerified = ok;
        SoundFX.play(ok ? "correct" : "wrong");
        logEvent("VOL1_PALACE", mission.id, "HEART_VERIFY_DIAGRAM", "驗證圖表建構", ok);
        saveProgress();
        renderMissionView();
      });
    }
  }

  function renderRubricBadges(dims) {
    if (!dims) return "";
    return `
      <div class="rubric-badges">
        <span class="rubric-badge ${dims.structurePass ? "pass" : "fail"}">
          ${dims.structurePass ? "✓" : "✕"} 規準1：結構/維度詞
        </span>
        <span class="rubric-badge ${dims.evidencePass ? "pass" : "fail"}">
          ${dims.evidencePass ? "✓" : "✕"} 規準2：圖文數據證據對齊
        </span>
        <span class="rubric-badge ${dims.objectivePass ? "pass" : "fail"}">
          ${dims.objectivePass ? "✓" : "✕"} 規準3：客觀說明語氣（無抒情詞）
        </span>
      </div>
    `;
  }

  function renderMissionNextStepHtml(mission, mState, missions, doneCount) {
    if (!mState.completed) return "";

    const allDone = missions.length > 0 && doneCount === missions.length;
    if (allDone) {
      return `
        <div class="feedback-strip feedback-ok" style="margin-top:12px;">
          <strong>🎉 第一階段 4 趟走鏢全部完成！</strong>
          <div style="margin-top:4px;">你已成功運用順序、階層、表格與統計四種圖表結構完成全部故宮走鏢試煉，表現非常出色！</div>
          <div style="margin-top:10px; display:flex; justify-content:flex-end;">
            <button type="button" class="btn-outline-sm" id="btnRestartFromMissionComplete">↻ 重新挑戰全部試煉</button>
          </div>
        </div>
      `;
    }

    const currentIdx = missions.findIndex((m) => m.id === mission.id);
    let nextMission = missions.find((m, i) => i > currentIdx && !getPalaceItemState(m.id).completed);
    if (!nextMission) {
      nextMission = missions.find((m) => !getPalaceItemState(m.id).completed);
    }
    if (!nextMission) return "";

    return `
      <div style="margin-top:12px; display:flex; justify-content:flex-end;">
        <button type="button" class="btn-seal" id="btnNextMission" data-next-mission="${escapeHtml(nextMission.id)}">
          前往下一趟走鏢（${escapeHtml(nextMission.title)}）➔
        </button>
      </div>
    `;
  }

  function renderStepCCard(mission, mState, missions, doneCount) {
    const nextHtml = renderMissionNextStepHtml(mission, mState, missions, doneCount);

    if (state.condition === "experimental") {
      const rubricHtml = renderRubricBadges(mState.lastRubricResult);
      return `
        <div class="step-card">
          <div class="step-card-header">
            <h3>步驟 C：指正菜鳥小鏢師阿福</h3>
            <span class="step-pill">${mState.agentResolved ? "已完成" : "進行中"}</span>
          </div>
          <div class="agent-panel" style="margin-top:0;">
            <div class="agent-header">
              <div class="agent-identity">
                <div class="agent-avatar">阿福</div>
                <div>
                  <strong style="font-size:14px;">AI 菜鳥小鏢師—阿福</strong>
                  <div style="font-size:11.5px; color:var(--ink-secondary);">請找出阿福的邏輯矛盾，並用圖表結構與客觀證據教會他！</div>
                </div>
              </div>
            </div>

            <div class="chat-stream" id="palaceChatStream">
              ${mState.chatHistory
                .map(
                  (msg) => `
                  <div class="chat-bubble ${msg.role === "ai" ? "ai" : "student"} ${msg.resolved ? "resolved" : ""}">
                    <strong>${msg.role === "ai" ? "阿福：" : "你（總鏢頭）："}</strong>${escapeHtml(msg.text)}
                  </div>
                `
                )
                .join("")}
            </div>

            ${rubricHtml}

            ${
              !mState.agentResolved
                ? `
                <div class="starter-chips" style="margin-top:8px;">
                  <span style="font-size:11.5px; color:var(--ink-muted); align-self:center;">結構句型提示：</span>
                  <button type="button" class="starter-chip" data-starter="依據圖表結構與先後／分類標準來看，">依據圖表結構來看…</button>
                  <button type="button" class="starter-chip" data-starter="從文物卡片與數據可知，">從數據與事實可知…</button>
                  <button type="button" class="starter-chip" data-starter="相較之下，你的說法混淆了">相較之下，你混淆了…</button>
                </div>
                <div style="display:flex; gap:8px;">
                  <textarea id="palaceAgentInput" class="form-control" rows="2" placeholder="請用客觀說明語氣，指出阿福看錯了什麼結構或數據證據…"></textarea>
                  <button type="button" class="btn-seal" id="btnSendPalaceAgent" style="flex-shrink:0;">教導阿福</button>
                </div>
              `
                : `<div class="feedback-strip feedback-ok">🎉 太棒了！你已成功教導阿福修正迷思並完成本趟走鏢！</div>`
            }
            ${nextHtml}
          </div>
        </div>
      `;
    }

    return `
      <div class="step-card">
        <div class="step-card-header">
          <h3>步驟 C：規則詳解確認</h3>
          <span class="step-pill">${mState.completed ? "已完成" : "進行中"}</span>
        </div>
        <div class="static-panel" style="margin-top:0;">
          <div style="font-size:14px; font-weight:700; color:var(--jade-green); margin-bottom:6px;">
            標準規則詳解
          </div>
          <p style="font-size:13.5px; margin:0 0 12px; color:var(--ink-primary);">
            ${escapeHtml(mission.staticExplanation)}
          </p>
          ${
            !mState.completed
              ? `<button type="button" class="btn-jade" id="btnPalaceControlDone">我已閱讀解析，完成本趟走鏢</button>`
              : `<div class="feedback-strip feedback-ok">✓ 已完成本趟走鏢任務。</div>`
          }
          ${nextHtml}
        </div>
      </div>
    `;
  }

  function bindPalaceAgentEvents(rightPane, mission, mState) {
    const chatStream = rightPane.querySelector("#palaceChatStream");
    if (chatStream) {
      chatStream.scrollTop = chatStream.scrollHeight;
    }

    const inputEl = rightPane.querySelector("#palaceAgentInput");
    rightPane.querySelectorAll("[data-starter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (inputEl) {
          inputEl.value = (inputEl.value ? inputEl.value + " " : "") + btn.dataset.starter;
          inputEl.focus();
        }
      });
    });

    const btnSend = rightPane.querySelector("#btnSendPalaceAgent");
    if (btnSend && inputEl) {
      btnSend.addEventListener("click", async () => {
        const studentText = inputEl.value.trim();
        if (!studentText) return;
        btnSend.disabled = true;
        btnSend.textContent = "思考中…";

        mState.chatHistory.push({ role: "student", text: studentText });
        const evalRes = await evaluateExplanation(studentText, mission);
        mState.lastRubricResult = evalRes.dims;
        mState.chatHistory.push({ role: "ai", text: evalRes.reply, resolved: evalRes.allPass });
        if (evalRes.allPass) {
          mState.agentResolved = true;
          mState.completed = true;
        }
        SoundFX.play(evalRes.allPass ? "fanfare" : "wrong");

        logEvent(
          "VOL1_PALACE",
          mission.id,
          "TEACH_AGENT_EXPLAIN",
          `[${evalRes.source}] 學生解釋：「${studentText}」`,
          evalRes.allPass
        );
        saveProgress();
        renderTopBar();
        renderMissionView();
      });
    }
  }

  function bindPalaceControlEvents(rightPane, mission, mState) {
    const btn = rightPane.querySelector("#btnPalaceControlDone");
    if (btn) {
      btn.addEventListener("click", () => {
        mState.controlReadStatic = true;
        mState.completed = true;
        SoundFX.play("fanfare");
        logEvent("VOL1_PALACE", mission.id, "CONTROL_COMPLETE_STATIC", "對照組確認閱讀靜態解析", true);
        saveProgress();
        renderTopBar();
        renderMissionView();
      });
    }
  }

  /* ==================== Native Dialogs & Researcher Console ==================== */
  function setupDialogLightDismiss(dialogEl) {
    if (!dialogEl) return;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialogEl.addEventListener("click", (ev) => {
        if (ev.target !== dialogEl) return;
        const rect = dialogEl.getBoundingClientRect();
        const clickedOutside =
          ev.clientX < rect.left ||
          ev.clientX > rect.right ||
          ev.clientY < rect.top ||
          ev.clientY > rect.bottom;
        if (clickedOutside) {
          dialogEl.close();
        }
      });
    }
  }

  function openArtifactZoomDialog(art) {
    const dialog = document.getElementById("artifactZoomDialog");
    if (!dialog) return;
    SoundFX.play("seal");

    const artId = art.id || art.artifactId;
    const catalog = (window.PLATFORM_DATA.artifactsCatalog || {})[artId] || {};
    const titleEl = document.getElementById("zoomDialogTitle");
    const mediaEl = document.getElementById("zoomDialogMedia");
    const noteEl = document.getElementById("zoomDialogNote");

    const catText = art.category || catalog.category || "";
    const subText = art.subtitle || catalog.subtitle || "";
    const titleMeta = [catText, subText].filter(Boolean).join("・");
    titleEl.textContent = titleMeta ? `${art.name}（${titleMeta}）` : art.name;

    mediaEl.className = "zoom-dialog-media";
    if (Array.isArray(art.dualImages) && art.dualImages.length >= 2) {
      mediaEl.classList.add("is-dual");
      mediaEl.innerHTML = renderDualImagesHtml(art.dualImages);
      attachImageFallbacks(mediaEl);
    } else if (art.chartSvg) {
      mediaEl.classList.add("is-svg-chart");
      const titleHtml = art.chartTitle
        ? `<p class="chart-svg-title">${escapeHtml(art.chartTitle)}</p>`
        : "";
      mediaEl.innerHTML = titleHtml + sanitizeSvgHtml(art.chartSvg);
    } else {
      mediaEl.innerHTML = renderArtifactMediaHtml(art.image || catalog.image, artId, art.name);
      attachImageFallbacks(mediaEl);
    }

    const clueText = Array.isArray(art.clueSegments)
      ? art.clueSegments.map((seg) => seg.text).join("")
      : "";
    const bodyText =
      art.text ||
      (art.dualImages || art.chartSvg ? clueText : "") ||
      catalog.historicalFacts ||
      clueText ||
      "";
    noteEl.innerHTML = bodyText
      ? `<p style="margin:0;">${escapeHtml(bodyText)}</p>`
      : "";

    dialog.showModal();
  }

  function renderConditionControls() {
    const btnExp = document.getElementById("btnExpMode");
    const btnCtrl = document.getElementById("btnCtrlMode");
    const statusText = document.getElementById("conditionStatusText");
    if (!btnExp || !btnCtrl || !statusText) return;

    btnExp.className = "cond-btn" + (state.condition === "experimental" ? " active-exp" : "");
    btnCtrl.className = "cond-btn" + (state.condition === "control" ? " active-ctrl" : "");
    statusText.textContent =
      state.condition === "experimental"
        ? "目前組別：實驗組 (AI阿福)"
        : "目前組別：對照組 (靜態詳解)";
  }

  function renderLogTable() {
    const badge = document.getElementById("logCountBadge");
    const tbody = document.getElementById("logTableBody");
    if (!badge || !tbody) return;

    badge.textContent = `${state.logs.length} 筆事件`;
    const recent = [...state.logs].reverse().slice(0, 60);
    if (recent.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--ink-muted);">尚無學生微行為紀錄</td></tr>`;
      return;
    }

    tbody.innerHTML = recent
      .map((r) => {
        const scopeLabel = r.trackId || r.volume;
        return `
          <tr>
            <td>${escapeHtml(String(r.timestamp || "").slice(11, 19))}</td>
            <td>${escapeHtml(r.className)}-${escapeHtml(r.seatNo)}</td>
            <td>${r.condition === "experimental" ? "實驗組" : "對照組"}</td>
            <td>${escapeHtml(scopeLabel)} / ${escapeHtml(r.itemId)}</td>
            <td><code>${escapeHtml(r.actionCode)}</code></td>
            <td>${escapeHtml(r.detail)}${r.isCorrect !== "" ? (r.isCorrect === "1" ? " [✓]" : " [✕]") : ""}</td>
          </tr>
        `;
      })
      .join("");
  }

  function exportLogsToCsv() {
    const headers = [
      "Timestamp",
      "Class",
      "SeatNo",
      "StudentName",
      "Condition",
      "Volume",
      "TrackId",
      "ScaffoldType",
      "ItemId",
      "ActionCode",
      "Detail",
      "IsCorrect"
    ];
    const escapeCsv = (val) => {
      const str = String(val ?? "");
      // Neutralize spreadsheet formula triggers (=, +, -, @, tab, CR) before CSV quoting
      const neutralized = /^[\t\r ]*[=+\-@]|^[\t\r]/.test(str) ? `'${str}` : str;
      return `"${neutralized.replace(/"/g, '""')}"`;
    };
    const rows = state.logs.map((r) =>
      [
        r.timestamp,
        r.className,
        r.seatNo,
        r.studentName,
        r.condition,
        r.volume,
        r.trackId || "",
        r.scaffoldType || "",
        r.itemId,
        r.actionCode,
        r.detail,
        r.isCorrect
      ]
        .map(escapeCsv)
        .join(",")
    );
    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `biaoxing_experiment_logs_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  let authLockTimerId = null;

  function isResearcherUnlocked() {
    try {
      return sessionStorage.getItem(RESEARCHER_AUTH.SESSION_KEY) === "1";
    } catch (_err) {
      return false;
    }
  }

  function getAuthLockState() {
    try {
      const raw = localStorage.getItem(RESEARCHER_AUTH.LOCKOUT_KEY);
      if (!raw) return { failCount: 0, lockUntil: 0 };
      const parsed = JSON.parse(raw);
      return {
        failCount: Number.isFinite(Number(parsed.failCount)) ? Math.max(0, Number(parsed.failCount)) : 0,
        lockUntil: Number.isFinite(Number(parsed.lockUntil)) ? Math.max(0, Number(parsed.lockUntil)) : 0
      };
    } catch (_err) {
      return { failCount: 0, lockUntil: 0 };
    }
  }

  function saveAuthLockState(lockState) {
    try {
      localStorage.setItem(RESEARCHER_AUTH.LOCKOUT_KEY, JSON.stringify(lockState));
    } catch (_err) {
      // Ignore storage write errors
    }
  }

  function clearAuthLockState() {
    try {
      localStorage.removeItem(RESEARCHER_AUTH.LOCKOUT_KEY);
    } catch (_err) {
      // Ignore storage cleanup errors
    }
  }

  function formatLockRemaining(ms) {
    const totalSec = Math.max(1, Math.ceil(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return mins > 0 ? `${mins} 分 ${secs} 秒` : `${secs} 秒`;
  }

  function timingSafeEqualHex(a, b) {
    if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length || a.length === 0) {
      return false;
    }
    let diff = 0;
    for (let i = 0; i < a.length; i += 1) {
      diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
  }

  async function deriveResearcherPassHashHex(password) {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const binSalt = atob(RESEARCHER_AUTH.SALT_B64);
    const salt = new Uint8Array(binSalt.length);
    for (let i = 0; i < binSalt.length; i += 1) {
      salt[i] = binSalt.charCodeAt(i);
    }
    const bits = await window.crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt,
        iterations: RESEARCHER_AUTH.ITERATIONS,
        hash: "SHA-256"
      },
      keyMaterial,
      256
    );
    return Array.from(new Uint8Array(bits))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  function stopAuthLockTimer() {
    if (authLockTimerId !== null) {
      clearInterval(authLockTimerId);
      authLockTimerId = null;
    }
  }

  function setAuthError(message) {
    const errEl = document.getElementById("researcherAuthError");
    if (!errEl) return;
    if (!message) {
      errEl.textContent = "";
      errEl.classList.add("hidden");
      return;
    }
    errEl.textContent = message;
    errEl.classList.remove("hidden");
  }

  function refreshAuthLockUi() {
    const passInput = document.getElementById("inputResearcherPass");
    const submitBtn = document.getElementById("btnSubmitResearcherAuth");
    const lockState = getAuthLockState();
    const remainingMs = lockState.lockUntil - Date.now();

    if (remainingMs > 0) {
      if (passInput) passInput.disabled = true;
      if (submitBtn) submitBtn.disabled = true;
      setAuthError(`密碼錯誤次數過多，為防止暴力嘗試，請於 ${formatLockRemaining(remainingMs)} 後再試。`);
      if (authLockTimerId === null) {
        authLockTimerId = setInterval(() => {
          const left = getAuthLockState().lockUntil - Date.now();
          if (left <= 0) {
            stopAuthLockTimer();
            if (passInput) passInput.disabled = false;
            if (submitBtn) submitBtn.disabled = false;
            setAuthError("");
            if (passInput) passInput.focus();
          } else {
            setAuthError(`密碼錯誤次數過多，為防止暴力嘗試，請於 ${formatLockRemaining(left)} 後再試。`);
          }
        }, 1000);
      }
      return true;
    }

    stopAuthLockTimer();
    if (passInput) passInput.disabled = false;
    if (submitBtn) submitBtn.disabled = false;
    return false;
  }

  function showResearcherDialogContent() {
    const dialog = document.getElementById("researcherDialog");
    if (!dialog) return;
    document.getElementById("selectApiProvider").value = state.apiConfig.provider || "none";
    document.getElementById("inputApiKey").value = state.apiConfig.apiKey || "";
    renderConditionControls();
    renderLogTable();
    dialog.showModal();
  }

  function openStudentRestartDialog(mode) {
    const dialog = document.getElementById("studentRestartDialog");
    const trackPanel = document.getElementById("restartTrackModePanel");
    const fullPanel = document.getElementById("restartFullModePanel");
    const trackLabelEl = document.getElementById("restartTrackNameLabel");
    if (!dialog || !trackPanel || !fullPanel) return;

    SoundFX.play("tap");
    const isTrackMode = mode === "track";
    trackPanel.classList.toggle("hidden", !isTrackMode);
    fullPanel.classList.toggle("hidden", isTrackMode);

    if (isTrackMode && trackLabelEl) {
      const activeTrack = getTrackDef(state.novice.activeTrackId || "sequence");
      trackLabelEl.textContent = activeTrack ? activeTrack.label : "本館";
    }

    dialog.showModal();
  }

  function handleRestartCurrentTrack() {
    const trackId = state.novice.activeTrackId || "sequence";
    const trackDef = getTrackDef(trackId);
    const trackLabel = trackDef ? trackDef.label : trackId;

    if (!state.novice.tracks || typeof state.novice.tracks !== "object") {
      state.novice.tracks = {};
    }
    state.novice.tracks[trackId] = createDefaultTrackState();
    state.novice.mandatoryCompleted = checkMandatoryTracksCompleted();
    state.noviceToast = {
      type: "is-info",
      message: `已重置「${trackLabel}」，可以從第 1 題重新挑戰！`
    };

    logEvent(
      "STAGE2_NOVICE",
      trackId.toUpperCase(),
      "STUDENT_RESTART_TRACK",
      `學生重練本館：${trackLabel}（保留既有學習歷程紀錄）`,
      "",
      { trackId }
    );
    SoundFX.play("seal");
    saveProgress();
    const dialog = document.getElementById("studentRestartDialog");
    if (dialog && dialog.open) dialog.close();
    renderAll();
  }

  function handleRestartAll(switchUser) {
    const prevUserDesc = state.checkedIn
      ? `${state.user.className}班 ${state.user.seatNo}號 ${state.user.name}`
      : "未報到";
    logEvent(
      "SYSTEM",
      "RESTART",
      switchUser ? "STUDENT_SWITCH_USER" : "STUDENT_RESTART_ALL",
      switchUser
        ? `換人作答／重新報到（前一位：${prevUserDesc}；保留學習歷程紀錄）`
        : `保留身分重新挑戰全部關卡（${prevUserDesc}；保留學習歷程紀錄）`
    );

    state.novice = createDefaultNoviceState();
    state.missionUnlocked = false;
    state.activeMissionId = "P1";
    state.palaceState = {};
    state.hoveredArtifactId = null;

    if (switchUser) {
      state.checkedIn = false;
      state.user = { className: "", seatNo: "", name: "" };
      state.activeStage = "checkin";
      state.noviceToast = { type: "", message: "" };
      try {
        localStorage.removeItem(STORAGE_KEYS.USER);
      } catch (_err) {
        // Ignore storage cleanup errors
      }
      ["inputClass", "inputSeat", "inputName"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = "";
        delete el.dataset.touched;
        el.setAttribute("aria-invalid", "false");
        const errEl = document.getElementById(el.dataset.error || "");
        if (errEl) errEl.style.display = "none";
      });
    } else {
      state.activeStage = "novice";
      state.noviceToast = {
        type: "is-info",
        message: "已重置全部練習與走鏢試煉進度，可以從頭開始挑戰！"
      };
    }

    SoundFX.play("seal");
    saveProgress();
    const dialog = document.getElementById("studentRestartDialog");
    if (dialog && dialog.open) dialog.close();
    renderAll();
  }

  function openResearcherDialog() {
    if (isResearcherUnlocked()) {
      showResearcherDialogContent();
      return;
    }
    const authDialog = document.getElementById("researcherAuthDialog");
    const passInput = document.getElementById("inputResearcherPass");
    if (!authDialog) return;
    if (passInput) passInput.value = "";
    setAuthError("");
    const locked = refreshAuthLockUi();
    authDialog.showModal();
    if (!locked && passInput) {
      passInput.focus();
    }
  }

  /* ==================== Global Event Binding ==================== */
  function bindGlobalEvents() {
    // Top 3-stage navigation
    document.getElementById("stageStepCheckin").addEventListener("click", () => switchStage("checkin"));
    document.getElementById("stageStepNovice").addEventListener("click", () => switchStage("novice"));
    document.getElementById("stageStepMission").addEventListener("click", () => switchStage("mission"));

    // Stage ① Check-in form validation & submit
    const checkinForm = document.getElementById("checkinForm");
    checkinForm.noValidate = true;

    const checkinFields = ["inputClass", "inputSeat", "inputName"].map((id) => document.getElementById(id));
    checkinFields.forEach((fieldEl) => {
      fieldEl.addEventListener("blur", () => {
        fieldEl.dataset.touched = "1";
        validateCheckinField(fieldEl, true);
      });
      fieldEl.addEventListener("input", () => {
        if (fieldEl.dataset.touched === "1" || fieldEl.getAttribute("aria-invalid") === "true") {
          validateCheckinField(fieldEl, true);
        }
      });
    });

    checkinForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      let firstInvalid = null;
      checkinFields.forEach((fieldEl) => {
        fieldEl.dataset.touched = "1";
        const ok = validateCheckinField(fieldEl, true);
        if (!ok && !firstInvalid) firstInvalid = fieldEl;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const cls = document.getElementById("inputClass").value.trim();
      const seat = document.getElementById("inputSeat").value.trim();
      const name = document.getElementById("inputName").value.trim();

      state.user = { className: cls, seatNo: seat, name };
      state.checkedIn = true;
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.user));

      if (!state.novice.activeTrackId) {
        state.novice.activeTrackId = "sequence";
      }
      state.activeStage = "novice";
      logEvent(
        "STAGE1_CHECKIN",
        "CHECKIN",
        "STUDENT_LOGIN",
        `學生報到：${cls}班 ${seat}號 ${name}`,
        true,
        { trackId: state.novice.activeTrackId }
      );
      SoundFX.play("seal");
      saveProgress();
      renderAll();
    });

    // Stage ② Novice confirm, zoom & mission transition
    document.getElementById("btnNoviceConfirm").addEventListener("click", handleNoviceConfirm);
    const btnRestartTrack = document.getElementById("btnRestartTrack");
    if (btnRestartTrack) {
      btnRestartTrack.addEventListener("click", () => openStudentRestartDialog("track"));
    }

    const noviceMediaSlot = document.getElementById("noviceMediaSlot");
    if (noviceMediaSlot) {
      const triggerNoviceZoom = () => {
        const current = getCurrentNoviceItem();
        if (!current || !current.item) return;
        const { trackId, item } = current;
        logEvent(
          "STAGE2_NOVICE",
          item.roundId,
          "EYE_ZOOM_ARTIFACT",
          `高清鑑賞：${item.name}`,
          "",
          { trackId, scaffoldType: item.scaffoldType }
        );
        openArtifactZoomDialog(item);
      };
      noviceMediaSlot.addEventListener("click", triggerNoviceZoom);
      noviceMediaSlot.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          triggerNoviceZoom();
        }
      });
    }

    document.getElementById("btnGoMissionFromNovice").addEventListener("click", () => {
      switchStage("mission");
    });

    // Dialogs & Light-dismiss fallback
    const zoomDialog = document.getElementById("artifactZoomDialog");
    const studentRestartDialog = document.getElementById("studentRestartDialog");
    const researcherAuthDialog = document.getElementById("researcherAuthDialog");
    const researcherDialog = document.getElementById("researcherDialog");
    setupDialogLightDismiss(zoomDialog);
    setupDialogLightDismiss(studentRestartDialog);
    setupDialogLightDismiss(researcherAuthDialog);
    setupDialogLightDismiss(researcherDialog);

    const btnToggleSound = document.getElementById("btnToggleSound");
    if (btnToggleSound) {
      btnToggleSound.addEventListener("click", () => SoundFX.toggle());
    }
    const btnOpenRestart = document.getElementById("btnOpenRestartDialog");
    if (btnOpenRestart) {
      btnOpenRestart.addEventListener("click", () => openStudentRestartDialog("full"));
    }
    if (studentRestartDialog) {
      const closeRestart = () => studentRestartDialog.close();
      document.getElementById("btnCloseRestartDialog").addEventListener("click", closeRestart);
      document.getElementById("btnCancelRestartTrack").addEventListener("click", closeRestart);
      document.getElementById("btnCancelRestartFull").addEventListener("click", closeRestart);
      document.getElementById("btnConfirmRestartTrack").addEventListener("click", handleRestartCurrentTrack);
      document.getElementById("btnRestartKeepUser").addEventListener("click", () => handleRestartAll(false));
      document.getElementById("btnRestartSwitchUser").addEventListener("click", () => handleRestartAll(true));
    }

    document.getElementById("btnCloseZoomDialog").addEventListener("click", () => zoomDialog.close());
    document.getElementById("btnOpenResearcherDialog").addEventListener("click", openResearcherDialog);
    document.getElementById("btnCloseResearcherDialog").addEventListener("click", () => researcherDialog.close());

    if (researcherAuthDialog) {
      const closeAuthDialog = () => {
        stopAuthLockTimer();
        const passInput = document.getElementById("inputResearcherPass");
        if (passInput) passInput.value = "";
        researcherAuthDialog.close();
      };
      document.getElementById("btnCloseResearcherAuth").addEventListener("click", closeAuthDialog);
      document.getElementById("btnCancelResearcherAuth").addEventListener("click", closeAuthDialog);
      researcherAuthDialog.addEventListener("close", stopAuthLockTimer);

      let isVerifyingPass = false;
      document.getElementById("formResearcherAuth").addEventListener("submit", async (ev) => {
        ev.preventDefault();
        if (isVerifyingPass || refreshAuthLockUi()) return;

        const passInput = document.getElementById("inputResearcherPass");
        const submitBtn = document.getElementById("btnSubmitResearcherAuth");
        const candidate = passInput ? passInput.value : "";

        if (!window.crypto || !window.crypto.subtle) {
          setAuthError("目前瀏覽環境不支援 Web Crypto 加密驗證（請使用 HTTPS 或 localhost 開啟）。");
          return;
        }

        isVerifyingPass = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "驗證中…";
        }

        try {
          const [derivedHex] = await Promise.all([
            deriveResearcherPassHashHex(candidate),
            new Promise((resolve) => setTimeout(resolve, 350))
          ]);

          if (timingSafeEqualHex(derivedHex, RESEARCHER_AUTH.HASH_HEX)) {
            clearAuthLockState();
            sessionStorage.setItem(RESEARCHER_AUTH.SESSION_KEY, "1");
            if (passInput) passInput.value = "";
            setAuthError("");
            stopAuthLockTimer();
            researcherAuthDialog.close();
            showResearcherDialogContent();
            return;
          }

          const prev = getAuthLockState();
          const failCount = prev.failCount + 1;
          let lockMs = 0;
          if (failCount >= 10) lockMs = 15 * 60 * 1000;
          else if (failCount >= 8) lockMs = 5 * 60 * 1000;
          else if (failCount >= 5) lockMs = 60 * 1000;

          saveAuthLockState({
            failCount,
            lockUntil: lockMs > 0 ? Date.now() + lockMs : 0
          });
          if (passInput) passInput.value = "";

          if (!refreshAuthLockUi()) {
            const leftTries = Math.max(1, 5 - failCount);
            setAuthError(`密碼錯誤（還可嘗試 ${leftTries} 次，超過將暫時鎖定）。`);
            if (passInput) passInput.focus();
          }
        } catch (_err) {
          setAuthError("身分驗證過程發生錯誤，請稍後再試。");
        } finally {
          isVerifyingPass = false;
          if (submitBtn) {
            submitBtn.textContent = "驗證並進入";
            const stillLocked = getAuthLockState().lockUntil > Date.now();
            submitBtn.disabled = stillLocked;
          }
        }
      });
    }

    const btnLockResearcher = document.getElementById("btnLockResearcherDialog");
    if (btnLockResearcher) {
      btnLockResearcher.addEventListener("click", () => {
        try {
          sessionStorage.removeItem(RESEARCHER_AUTH.SESSION_KEY);
        } catch (_err) {
          // Ignore storage cleanup errors
        }
        researcherDialog.close();
      });
    }

    // Researcher: Condition toggle
    document.getElementById("btnExpMode").addEventListener("click", () => {
      state.condition = "experimental";
      logEvent("SYSTEM", "MODE", "TOGGLE_CONDITION", "切換至實驗組（含 AI 菜鳥小鏢師）");
      saveProgress();
      renderAll();
    });

    document.getElementById("btnCtrlMode").addEventListener("click", () => {
      state.condition = "control";
      logEvent("SYSTEM", "MODE", "TOGGLE_CONDITION", "切換至對照組（傳統靜態詳解）");
      saveProgress();
      renderAll();
    });

    // Researcher: API Config (sessionStorage only; cleared when tab closes)
    document.getElementById("btnSaveApiConfig").addEventListener("click", () => {
      state.apiConfig = {
        provider: document.getElementById("selectApiProvider").value,
        apiKey: document.getElementById("inputApiKey").value.trim()
      };
      try {
        localStorage.removeItem(STORAGE_KEYS.API_CONFIG);
        sessionStorage.setItem(STORAGE_KEYS.API_CONFIG, JSON.stringify(state.apiConfig));
      } catch (_err) {
        // Ignore storage write errors
      }
      alert("AI 引擎設定已暫存於本次分頁工作階段（關閉分頁即自動清除）。");
    });

    document.getElementById("btnClearApiConfig").addEventListener("click", () => {
      state.apiConfig = { provider: "none", apiKey: "" };
      try {
        sessionStorage.removeItem(STORAGE_KEYS.API_CONFIG);
        localStorage.removeItem(STORAGE_KEYS.API_CONFIG);
      } catch (_err) {
        // Ignore storage cleanup errors
      }
      document.getElementById("selectApiProvider").value = "none";
      document.getElementById("inputApiKey").value = "";
      alert("已清除外部 AI 金鑰，切換回內建三維規準模擬引擎。");
    });

    // Researcher: Quick Jump & Reset
    document.getElementById("btnJumpCheckin").addEventListener("click", () => {
      state.activeStage = "checkin";
      saveProgress();
      researcherDialog.close();
      renderAll();
    });

    const jumpToTrack = (trackId) => {
      ensureDemoUserIfBlank();
      state.checkedIn = true;
      state.novice.activeTrackId = trackId;
      const trackState = getNoviceTrackState(trackId);
      trackState.currentIndex = 0;
      state.noviceToast = { type: "", message: "" };
      state.activeStage = "novice";
      const trackDef = getTrackDef(trackId);
      logEvent(
        "SYSTEM",
        trackId.toUpperCase(),
        "JUMP_TRACK",
        `研究員快速跳至：${trackDef ? trackDef.label : trackId}`,
        "",
        { trackId }
      );
      saveProgress();
      researcherDialog.close();
      renderAll();
    };

    const trackJumpMap = [
      { id: "btnJumpTrackSequence", trackId: "sequence" },
      { id: "btnJumpTrackHierarchy", trackId: "hierarchy" },
      { id: "btnJumpTrackTable", trackId: "table" },
      { id: "btnJumpTrackChart", trackId: "chart" },
      { id: "btnJumpTrackScience", trackId: "science" }
    ];
    trackJumpMap.forEach(({ id, trackId }) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => jumpToTrack(trackId));
      }
    });

    document.getElementById("btnUnlockAllTracks").addEventListener("click", () => {
      ensureDemoUserIfBlank();
      state.checkedIn = true;

      const mandatoryTracks = getMandatoryTracks();
      mandatoryTracks.forEach((t) => {
        const items = getTrackItems(t.id);
        const trackState = getNoviceTrackState(t.id);
        items.forEach((item) => {
          const rs = getNoviceRoundState(t.id, item.roundId);
          rs.passed = true;
          if (!rs.scored) {
            rs.scored = true;
            trackState.score += 10;
          }
          (item.dimensions || []).forEach((dim, dIdx) => {
            rs.selections[dIdx] = dim.correct;
            rs.dimResults[dIdx] = true;
          });
          rs.wrongDims = [];
        });
        trackState.completed = true;
      });

      state.novice.mandatoryCompleted = true;
      state.missionUnlocked = true;
      state.activeStage = "novice";
      state.noviceToast = {
        type: "is-correct",
        message: "✓ 已一鍵完成四大必修館共 40 題（各館 100 分），階段 ③「正式走鏢試煉」已立即解鎖！"
      };
      logEvent(
        "STAGE2_NOVICE",
        "ALL_MANDATORY",
        "NOVICE_ALL_MANDATORY_COMPLETE",
        "研究員一鍵完成四大必修館 40 題並解鎖階段 ③",
        true,
        { trackId: state.novice.activeTrackId }
      );
      saveProgress();
      researcherDialog.close();
      renderAll();
    });

    document.getElementById("btnJumpMission").addEventListener("click", () => {
      ensureDemoUserIfBlank();
      state.checkedIn = true;
      state.missionUnlocked = true;
      state.activeStage = "mission";
      saveProgress();
      researcherDialog.close();
      renderAll();
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (!confirm("確定要清空目前學生的報到狀態、見習練功坊與走鏢試煉進度嗎？（學習歷程 Log 將另外保留，如需清空請點右下角「清空紀錄」）")) {
        return;
      }
      state.checkedIn = false;
      state.activeStage = "checkin";
      state.novice = createDefaultNoviceState();
      state.missionUnlocked = false;
      state.activeMissionId = "P1";
      state.palaceState = {};
      state.hoveredArtifactId = null;
      state.noviceToast = { type: "", message: "" };
      localStorage.removeItem(STORAGE_KEYS.PROGRESS_V3);
      saveProgress();
      researcherDialog.close();
      renderAll();
    });

    // Researcher: Logs & CSV
    document.getElementById("btnExportCsv").addEventListener("click", exportLogsToCsv);
    document.getElementById("btnClearLogs").addEventListener("click", () => {
      if (!confirm("確定清空全部實驗行為 Log 嗎？")) return;
      state.logs = [];
      saveLogs();
      renderLogTable();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    SoundFX.loadPreference();
    SoundFX.syncButtonUi();
    loadPersistedState();
    bindGlobalEvents();
    renderAll();
  });
})();
