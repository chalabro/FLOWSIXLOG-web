import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./styles.css";

const THEME_KEY = "flowsixlog-web-theme";
const CONTACT_EMAIL = "request@flowsixlog.com";
const SCENE_DURATION_MS = 10000;

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#121821" : "#f3f5f8");
  }
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
}

function initTheme() {
  let saved: Theme = "light";
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === "dark" || v === "light") saved = v;
  } catch {
    /* ignore storage restrictions */
  }
  applyTheme(saved);

  const toggle = document.getElementById("theme-toggle");
  toggle?.addEventListener("click", () => {
    const next: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ignore */
    }
  });
}

function initHeroVideo() {
  const video = document.getElementById("hero-video") as HTMLVideoElement | null;
  if (!video) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    video.pause();
    video.removeAttribute("autoplay");
    return;
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
  });
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function initStoryReel() {
  const stage = document.querySelector<HTMLElement>(".story-stage");
  const beatsWrap = document.querySelector<HTMLElement>(".story-beats");
  const beats = Array.from(document.querySelectorAll<HTMLButtonElement>(".beat-row"));
  const frames = Array.from(document.querySelectorAll<HTMLElement>(".story-frame"));
  const bgs = Array.from(document.querySelectorAll<HTMLElement>(".story-bg"));
  const badge = document.getElementById("story-badge");
  const counter = document.getElementById("story-counter");
  if (!stage || !beatsWrap || !beats.length || !frames.length) return;

  const badges = [
    "MOBILE-FIRST · AFTER HOURS",
    "TEAM WORKSPACE · IN PROGRESS",
    "EXAMPLE SCENARIO · DIRECTORY IN PROGRESS"
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let paused = reduced;
  let timer: number | undefined;

  const updateCounter = () => {
    if (!counter) return;
    counter.textContent = paused
      ? `0${current + 1} / 0${beats.length} · PAUSED`
      : `0${current + 1} / 0${beats.length}`;
  };

  const setScene = (idx: number) => {
    current = (idx + beats.length) % beats.length;
    stage.dataset.active = String(current);
    updateCounter();
    if (badge) badge.textContent = badges[current] ?? badges[0];

    bgs.forEach((bg, i) => {
      const active = i === current;
      bg.classList.toggle("is-active", active);
      if (bg instanceof HTMLVideoElement) {
        if (bg.id === "story-video-2") bg.playbackRate = 0.55;
        if (active && !paused && !reduced && !document.hidden) {
          bg.currentTime = 0;
          void bg.play().catch(() => {});
        } else {
          bg.pause();
        }
      }
    });

    beats.forEach((b, i) => {
      const on = i === current;
      b.classList.remove("is-active");
      // Force reflow so the progress bar restarts cleanly on the active beat
      if (on) {
        void b.offsetWidth;
        b.classList.add("is-active");
      }
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.setAttribute("aria-pressed", on ? (paused ? "true" : "false") : "false");
    });

    frames.forEach((f, i) => {
      const on = i === current;
      f.hidden = !on;
      f.classList.toggle("is-active", on);
    });
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (paused || document.hidden) return;
    timer = window.setTimeout(() => {
      setScene(current + 1);
      schedule();
    }, SCENE_DURATION_MS);
  };

  const updatePauseUi = () => {
    beatsWrap.classList.toggle("is-paused", paused);
    beats.forEach((b, i) => {
      b.setAttribute("aria-pressed", i === current && paused ? "true" : "false");
    });
    updateCounter();
  };

  const syncVideos = () => {
    bgs.forEach((bg, i) => {
      if (!(bg instanceof HTMLVideoElement)) return;
      const shouldPlay = i === current && !paused && !reduced && !document.hidden;
      if (shouldPlay) {
        void bg.play().catch(() => {});
      } else {
        bg.pause();
      }
    });
  };

  beats.forEach((beat, idx) => {
    beat.addEventListener("click", () => {
      if (idx === current) {
        // Clicking the active moment toggles pause / play
        paused = !paused;
        updatePauseUi();
        syncVideos();
        schedule();
      } else {
        // Clicking a different moment switches to it and plays
        paused = false;
        setScene(idx);
        updatePauseUi();
        schedule();
      }
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearTimeout(timer);
    } else {
      schedule();
    }
    syncVideos();
  });

  setScene(0);
  updatePauseUi();
  schedule();
}

function initChwCalculator() {
  const root = document.getElementById("chw-tool");
  const rowsWrap = document.getElementById("chw-rows");
  const addBtn = document.getElementById("chw-add-row");
  const resetBtn = document.getElementById("chw-reset");
  const outChargeable = document.getElementById("chw-out-chargeable");
  const outChargeableAlt = document.getElementById("chw-out-chargeable-alt");
  const outDriver = document.getElementById("chw-out-driver");
  const outGross = document.getElementById("chw-out-gross");
  const outVol = document.getElementById("chw-out-vol");
  const outCbm = document.getElementById("chw-out-cbm");
  if (!root || !rowsWrap || !addBtn || !resetBtn || !outChargeable || !outChargeableAlt || !outDriver || !outGross || !outVol || !outCbm) {
    return;
  }

  const CM_PER_IN = 2.54;
  const KG_PER_LB = 0.45359237;
  const LB_PER_KG = 1 / KG_PER_LB;
  const FT3_PER_M3 = 35.3146667215;

  type Unit = "metric" | "imperial";

  interface RowData {
    id: number;
    pcs: string;
    // Canonical exact values stored in cm / kg so toggling Metric ↔ Imperial never drifts
    lCm: number | null;
    wCm: number | null;
    hCm: number | null;
    wtPcKg: number | null;
  }

  let unit: Unit = "metric";
  let nextId = 2;
  // Standard Euro-pallet example so the calculator is immediately meaningful on arrival
  let rows: RowData[] = [{ id: 1, pcs: "2", lCm: 120, wCm: 80, hCm: 100, wtPcKg: 180 }];

  const fmt = (n: number, d = 2) =>
    n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  const parsePos = (raw: string): number => {
    const cleaned = raw.trim().replace(",", ".");
    const v = Number(cleaned);
    return Number.isFinite(v) && v >= 0 ? v : 0;
  };

  const parseOptPos = (raw: string): number | null => {
    const cleaned = raw.trim().replace(",", ".");
    if (!cleaned) return null;
    const v = Number(cleaned);
    return Number.isFinite(v) && v >= 0 ? v : null;
  };

  const formatFromCanonical = (val: number | null, factor: number, decimals = 1): string => {
    if (val === null) return "";
    return Number((val * factor).toFixed(decimals)).toString();
  };

  const ceilHalfKg = (kg: number) => (kg <= 0 ? 0 : Math.ceil(kg * 2 - 1e-9) / 2);

  const compute = () => {
    let totalGrossKg = 0;
    let totalVolM3 = 0;
    let validRows = 0;

    for (const r of rows) {
      const pcs = Math.floor(parsePos(r.pcs));
      if (pcs <= 0) continue;

      const lCm = r.lCm ?? 0;
      const wCm = r.wCm ?? 0;
      const hCm = r.hCm ?? 0;
      const wtPcKg = r.wtPcKg ?? 0;

      if (lCm > 0 && wCm > 0 && hCm > 0) {
        totalVolM3 += (lCm * wCm * hCm * pcs) / 1_000_000;
        validRows += 1;
      }
      if (wtPcKg > 0) {
        totalGrossKg += wtPcKg * pcs;
        validRows += 1;
      }
    }

    // IATA official air cargo rule: 1:6000 (cm³/6000 = m³ × 1,000,000 / 6,000)
    const totalVolKg = (totalVolM3 * 1_000_000) / 6000;
    const exactChwKg = Math.max(totalGrossKg, totalVolKg);
    const roundedChwKg = ceilHalfKg(exactChwKg);

    const isImp = unit === "imperial";
    const chwPrimary = isImp ? roundedChwKg * LB_PER_KG : roundedChwKg;
    const chwSecondary = isImp ? roundedChwKg : roundedChwKg * LB_PER_KG;
    const exactDisplay = isImp ? exactChwKg * LB_PER_KG : exactChwKg;
    const pUnit = isImp ? "lb" : "kg";
    const sUnit = isImp ? "kg" : "lb";

    outChargeable.textContent = `${fmt(chwPrimary, 1)} ${pUnit}`;
    outChargeableAlt.textContent = `${fmt(chwSecondary, 1)} ${sUnit} · Exact: ${fmt(exactDisplay, 2)} ${pUnit}`;

    outGross.textContent = isImp
      ? `${fmt(totalGrossKg * LB_PER_KG, 2)} lb`
      : `${fmt(totalGrossKg, 2)} kg`;
    outVol.textContent = isImp
      ? `${fmt(totalVolKg * LB_PER_KG, 2)} lb`
      : `${fmt(totalVolKg, 2)} kg`;
    outCbm.textContent = isImp
      ? `${fmt(totalVolM3 * FT3_PER_M3, 2)} ft³ (${fmt(totalVolM3, 3)} m³)`
      : `${fmt(totalVolM3, 3)} m³`;

    if (validRows === 0 || exactChwKg <= 0) {
      outDriver.textContent = "Enter pieces, dimensions, and weight.";
      outDriver.dataset.kind = "idle";
    } else if (totalVolKg > totalGrossKg + 1e-6) {
      outDriver.textContent = "Volumetric weight applies (cargo is bulky relative to weight).";
      outDriver.dataset.kind = "vol";
    } else if (totalGrossKg > totalVolKg + 1e-6) {
      outDriver.textContent = "Gross weight applies (heavier than volumetric weight).";
      outDriver.dataset.kind = "gross";
    } else {
      outDriver.textContent = "Gross and volumetric weights are equal.";
      outDriver.dataset.kind = "gross";
    }
  };

  const renderRows = () => {
    const isImp = unit === "imperial";
    const dimU = isImp ? "in" : "cm";
    const wtU = isImp ? "lb" : "kg";
    const dimFactor = isImp ? 1 / CM_PER_IN : 1;
    const wtFactor = isImp ? LB_PER_KG : 1;

    rowsWrap.innerHTML = rows
      .map((r, i) => {
        const pcsNum = Math.floor(parsePos(r.pcs));
        const wtTtlKg = r.wtPcKg !== null && pcsNum > 0 ? r.wtPcKg * pcsNum : null;
        return `
      <div class="chw-row" data-id="${r.id}">
        <label class="chw-field">
          <span>Pcs</span>
          <input type="text" inputmode="numeric" data-field="pcs" value="${r.pcs}" placeholder="1" aria-label="Row ${i + 1} pieces" />
        </label>
        <label class="chw-field">
          <span>L (${dimU})</span>
          <input type="text" inputmode="decimal" data-field="l" value="${formatFromCanonical(r.lCm, dimFactor, 1)}" placeholder="${isImp ? "48" : "120"}" aria-label="Row ${i + 1} length in ${dimU}" />
        </label>
        <label class="chw-field">
          <span>W (${dimU})</span>
          <input type="text" inputmode="decimal" data-field="w" value="${formatFromCanonical(r.wCm, dimFactor, 1)}" placeholder="${isImp ? "32" : "80"}" aria-label="Row ${i + 1} width in ${dimU}" />
        </label>
        <label class="chw-field">
          <span>H (${dimU})</span>
          <input type="text" inputmode="decimal" data-field="h" value="${formatFromCanonical(r.hCm, dimFactor, 1)}" placeholder="${isImp ? "39" : "100"}" aria-label="Row ${i + 1} height in ${dimU}" />
        </label>
        <label class="chw-field">
          <span>Wt/pc (${wtU})</span>
          <input type="text" inputmode="decimal" data-field="wtpc" value="${formatFromCanonical(r.wtPcKg, wtFactor, 1)}" placeholder="180" aria-label="Row ${i + 1} weight per piece in ${wtU}" />
        </label>
        <label class="chw-field">
          <span>Wt/ttl (${wtU})</span>
          <input type="text" inputmode="decimal" data-field="wtttl" value="${formatFromCanonical(wtTtlKg, wtFactor, 1)}" placeholder="360" aria-label="Row ${i + 1} total weight in ${wtU}" />
        </label>
        <button type="button" class="chw-remove" data-remove="${r.id}" aria-label="Remove row ${i + 1}" ${rows.length <= 1 ? "hidden" : ""}>×</button>
      </div>`;
      })
      .join("");

    rowsWrap.querySelectorAll<HTMLInputElement>("input").forEach(input => {
      input.addEventListener("input", () => {
        const rowEl = input.closest<HTMLElement>(".chw-row");
        const id = Number(rowEl?.dataset.id);
        const field = input.dataset.field;
        const target = rows.find(r => r.id === id);
        if (!target || !field || !rowEl) return;

        const isImpNow = unit === "imperial";
        const wtFactorNow = isImpNow ? LB_PER_KG : 1;

        if (field === "pcs") {
          target.pcs = input.value;
          const pcsNow = Math.floor(parsePos(target.pcs));
          const ttlInput = rowEl.querySelector<HTMLInputElement>('[data-field="wtttl"]');
          if (ttlInput) {
            const ttlKg = target.wtPcKg !== null && pcsNow > 0 ? target.wtPcKg * pcsNow : null;
            ttlInput.value = formatFromCanonical(ttlKg, wtFactorNow, 1);
          }
        } else {
          const parsed = parseOptPos(input.value);
          if (field === "l") target.lCm = parsed === null ? null : isImpNow ? parsed * CM_PER_IN : parsed;
          if (field === "w") target.wCm = parsed === null ? null : isImpNow ? parsed * CM_PER_IN : parsed;
          if (field === "h") target.hCm = parsed === null ? null : isImpNow ? parsed * CM_PER_IN : parsed;
          if (field === "wtpc") {
            target.wtPcKg = parsed === null ? null : isImpNow ? parsed * KG_PER_LB : parsed;
            const pcsNow = Math.floor(parsePos(target.pcs));
            const ttlInput = rowEl.querySelector<HTMLInputElement>('[data-field="wtttl"]');
            if (ttlInput) {
              const ttlKg = target.wtPcKg !== null && pcsNow > 0 ? target.wtPcKg * pcsNow : null;
              ttlInput.value = formatFromCanonical(ttlKg, wtFactorNow, 1);
            }
          }
          if (field === "wtttl") {
            const pcsNow = Math.max(1, Math.floor(parsePos(target.pcs)));
            const ttlKg = parsed === null ? null : isImpNow ? parsed * KG_PER_LB : parsed;
            target.wtPcKg = ttlKg === null ? null : ttlKg / pcsNow;
            const pcInput = rowEl.querySelector<HTMLInputElement>('[data-field="wtpc"]');
            if (pcInput) {
              pcInput.value = formatFromCanonical(target.wtPcKg, wtFactorNow, 1);
            }
          }
        }
        compute();
      });
    });

    rowsWrap.querySelectorAll<HTMLButtonElement>("[data-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (rows.length <= 1) return;
        const id = Number(btn.dataset.remove);
        rows = rows.filter(r => r.id !== id);
        renderRows();
        compute();
      });
    });
  };

  root.querySelectorAll<HTMLButtonElement>("[data-unit]").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.unit as Unit;
      if (next === unit) return;
      unit = next;
      root.querySelectorAll<HTMLButtonElement>("[data-unit]").forEach(b => {
        const active = b.dataset.unit === unit;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderRows();
      compute();
    });
  });

  addBtn.addEventListener("click", () => {
    rows.push({ id: nextId++, pcs: "1", lCm: null, wCm: null, hCm: null, wtPcKg: null });
    renderRows();
    compute();
  });

  resetBtn.addEventListener("click", () => {
    rows = [{ id: nextId++, pcs: "1", lCm: null, wCm: null, hCm: null, wtPcKg: null }];
    renderRows();
    compute();
  });

  const ratioInfoBtn = document.getElementById("chw-ratio-info-btn");
  const ratioInfoPanel = document.getElementById("chw-ratio-info");
  if (ratioInfoBtn && ratioInfoPanel) {
    const toggleInfo = (open: boolean) => {
      ratioInfoBtn.setAttribute("aria-expanded", open ? "true" : "false");
      ratioInfoPanel.hidden = !open;
    };
    ratioInfoBtn.addEventListener("click", () => {
      toggleInfo(ratioInfoBtn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && ratioInfoBtn.getAttribute("aria-expanded") === "true") {
        toggleInfo(false);
        ratioInfoBtn.focus();
      }
    });
  }

  renderRows();
  compute();
}

function initScrollReveal() {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
  if (!nodes.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof IntersectionObserver === "undefined") {
    for (const n of nodes) n.classList.add("is-visible");
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  for (const n of nodes) observer.observe(n);
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email");
  const label = document.getElementById("copy-email-label");
  if (!btn || !label) return;

  let timer: number | undefined;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      label.textContent = "Copied";
      btn.classList.add("is-copied");
    } catch {
      label.textContent = CONTACT_EMAIL;
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      label.textContent = "Copy address";
      btn.classList.remove("is-copied");
    }, 2200);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn") as HTMLButtonElement | null;
  if (!form || !status || !submitBtn) return;

  const loadedAt = Date.now();

  const setStatus = (text: string, kind: "idle" | "good" | "err") => {
    status.textContent = text;
    status.className = `form-status${kind === "good" ? " is-good" : kind === "err" ? " is-err" : ""}`;
  };

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, e-mail, and message.", "err");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid e-mail address.", "err");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    setStatus("", "idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, email, message, website, elapsedMs: Date.now() - loadedAt })
      });

      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) {
        setStatus(
          body.error || `Could not send right now — you can write directly to ${CONTACT_EMAIL}.`,
          "err"
        );
        return;
      }

      form.reset();
      setStatus("Message sent. We will reply from request@flowsixlog.com.", "good");
    } catch {
      setStatus(`Network error — you can write directly to ${CONTACT_EMAIL}.`, "err");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message";
    }
  });
}

function initMobileMenu() {
  const btn = document.getElementById("menu-toggle");
  const nav = document.getElementById("mobile-nav");
  if (!btn || !nav) return;

  const setOpen = (open: boolean) => {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.hidden = !open;
  };

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      btn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 720 && btn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
    }
  });
}

function initPricingIdea() {
  const form = document.getElementById("pricing-idea-form") as HTMLFormElement | null;
  const status = document.getElementById("pi-status");
  const submitBtn = document.getElementById("pi-submit-btn") as HTMLButtonElement | null;
  if (!form || !status || !submitBtn) return;

  const loadedAt = Date.now();

  const setStatus = (text: string, kind: "idle" | "good" | "err") => {
    status.textContent = text;
    status.className = `form-status${kind === "good" ? " is-good" : kind === "err" ? " is-err" : ""}`;
  };

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(form);
    const message = String(data.get("message") ?? "").trim();
    const emailRaw = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    if (!message) {
      setStatus("Please write a short note before sending.", "err");
      return;
    }
    if (emailRaw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) {
      setStatus("Please enter a valid e-mail address (or leave it blank).", "err");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    setStatus("", "idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: emailRaw ? "Pricing idea" : "Anonymous pricing idea",
          company: "Pricing page",
          email: emailRaw || CONTACT_EMAIL,
          message,
          website,
          elapsedMs: Date.now() - loadedAt
        })
      });

      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) {
        setStatus(
          body.error || `Could not send right now — you can write directly to ${CONTACT_EMAIL}.`,
          "err"
        );
        return;
      }

      form.reset();
      setStatus("Thank you — sent straight to us.", "good");
    } catch {
      setStatus(`Network error — you can write directly to ${CONTACT_EMAIL}.`, "err");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send idea";
    }
  });
}

function initStayNotified() {
  const toggle = document.getElementById("notify-toggle");
  const panel = document.getElementById("notify-panel") as HTMLFormElement | null;
  const emailInput = document.getElementById("pn-email") as HTMLInputElement | null;
  const status = document.getElementById("pn-status");
  const submitBtn = document.getElementById("pn-submit-btn") as HTMLButtonElement | null;
  if (!toggle || !panel || !emailInput || !status || !submitBtn) return;

  const loadedAt = Date.now();
  const defaultNote = "One e-mail when plans and access open. No spam.";

  const setStatus = (text: string, kind: "idle" | "good" | "err") => {
    status.textContent = text;
    status.className = `notify-note${kind === "good" ? " is-good" : kind === "err" ? " is-err" : ""}`;
  };

  toggle.addEventListener("click", () => {
    const opening = panel.hidden;
    panel.hidden = !opening;
    toggle.setAttribute("aria-expanded", opening ? "true" : "false");
    if (opening) {
      setStatus(defaultNote, "idle");
      emailInput.focus();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) {
      panel.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });

  panel.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(panel);
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid e-mail address.", "err");
      emailInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    setStatus("", "idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Stay notified",
          company: "Pricing page",
          email,
          message: `Please notify ${email} when FLOWSIXLOG plans and access open.`,
          website,
          elapsedMs: Date.now() - loadedAt
        })
      });

      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) {
        setStatus(
          body.error || `Could not save right now — you can write directly to ${CONTACT_EMAIL}.`,
          "err"
        );
        return;
      }

      panel.reset();
      setStatus("You’re on the list — we’ll e-mail you when plans and access open.", "good");
    } catch {
      setStatus(`Network error — you can write directly to ${CONTACT_EMAIL}.`, "err");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Notify me";
    }
  });
}

function initBetaModal() {
  const openBtn = document.getElementById("beta-open-btn");
  const modal = document.getElementById("beta-modal");
  const form = document.getElementById("beta-form") as HTMLFormElement | null;
  const emailInput = document.getElementById("beta-email") as HTMLInputElement | null;
  const status = document.getElementById("beta-status");
  const submitBtn = document.getElementById("beta-submit-btn") as HTMLButtonElement | null;
  if (!openBtn || !modal || !form || !emailInput || !status || !submitBtn) return;

  const loadedAt = Date.now();
  const defaultNote = "No spam. Just one e-mail when beta access opens.";

  const setStatus = (text: string, kind: "idle" | "good" | "err") => {
    status.textContent = text;
    status.className = `beta-modal-status${kind === "good" ? " is-good" : kind === "err" ? " is-err" : ""}`;
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    openBtn.focus();
  };

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    setStatus(defaultNote, "idle");
    emailInput.focus();
  };

  openBtn.addEventListener("click", openModal);

  modal.querySelectorAll("[data-beta-close]").forEach(el => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid e-mail address.", "err");
      emailInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    setStatus("", "idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Beta signup",
          company: "Home page (Try the beta)",
          email,
          message: `Beta test request from ${email} (target opening: March 1, 2027).`,
          website,
          elapsedMs: Date.now() - loadedAt
        })
      });

      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) {
        setStatus(
          body.error || `Could not save right now. You can write directly to ${CONTACT_EMAIL}.`,
          "err"
        );
        return;
      }

      form.reset();
      setStatus("You are on the beta list. We will e-mail you as soon as access opens.", "good");
    } catch {
      setStatus(`Network error. You can write directly to ${CONTACT_EMAIL}.`, "err");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Join the beta";
    }
  });
}

initTheme();
initMobileMenu();
initHeroVideo();
initScrollProgress();
initStoryReel();
initChwCalculator();
initScrollReveal();
initCopyEmail();
initContactForm();
initPricingIdea();
initStayNotified();
initBetaModal();
