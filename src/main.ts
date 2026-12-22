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
  const toggleBtn = document.getElementById("reel-toggle");
  const toggleLabel = document.getElementById("reel-toggle-label");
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

  const setScene = (idx: number) => {
    current = (idx + beats.length) % beats.length;
    stage.dataset.active = String(current);
    if (counter) counter.textContent = `0${current + 1} / 0${beats.length}`;
    if (badge) badge.textContent = badges[current] ?? badges[0];

    bgs.forEach((bg, i) => {
      const active = i === current;
      bg.classList.toggle("is-active", active);
      if (bg instanceof HTMLVideoElement) {
        if (bg.id === "story-video-2") bg.playbackRate = 0.55;
        if (active && !reduced && !document.hidden) {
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
    if (toggleBtn) toggleBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    if (toggleLabel) toggleLabel.textContent = paused ? "Play preview" : "Pause preview";
  };

  beats.forEach((beat, idx) => {
    beat.addEventListener("click", () => {
      setScene(idx);
      schedule();
    });
  });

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

  toggleBtn?.addEventListener("click", () => {
    paused = !paused;
    updatePauseUi();
    syncVideos();
    schedule();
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

function initSyncDemo() {
  const trigger = document.getElementById("sync-trigger");
  const label = document.getElementById("sync-btn-label");
  const track = document.getElementById("sync-track");
  const okTitle = document.getElementById("sync-ok-title");
  const okSub = document.getElementById("sync-ok-sub");
  if (!trigger || !label || !track || !okTitle || !okSub) return;

  trigger.addEventListener("click", () => {
    const synced = track.dataset.state !== "synced";
    track.dataset.state = synced ? "synced" : "quote";
    trigger.classList.toggle("is-synced", synced);
    label.textContent = synced ? "Synced — replay" : "Simulate client “OK”";
    okTitle.textContent = synced ? "Client said “OK” — synced!" : "Waiting for client “OK”";
    okSub.textContent = synced
      ? "Quote, route, and next steps are instantly aligned in one click"
      : "One click updates everything across the workspace";
  });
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

initTheme();
initHeroVideo();
initScrollProgress();
initStoryReel();
initSyncDemo();
initScrollReveal();
initCopyEmail();
initContactForm();
