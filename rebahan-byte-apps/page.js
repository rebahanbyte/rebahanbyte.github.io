/* ==========================================================================
   Rebahan Byte Apps — Page Interactions, Carousel, GitHub API & Changelog
   ========================================================================== */

(function () {
  const cfg = window.RB_CONFIG;
  const shared = window.RBShared;
  if (!cfg || !shared) return;

  const repoFull = `${cfg.githubOwner}/${cfg.githubRepo}`;
  const repoUrl = `https://github.com/${repoFull}`;

  let currentLang = "id";
  let currentScreenIdx = 0;
  let carouselTimer = null;
  let progressVal = 0;
  let isPaused = false;
  let loadedReleases = null;
  let showAllReleases = false;

  // 1. Bind static config links (Donate, GitHub, Release fallback)
  function applyConfigDefaults() {
    const setupUrl = `${repoUrl}/releases/latest/download/${cfg.fallback.installerName}`;
    const portableUrl = `${repoUrl}/releases/latest/download/${cfg.fallback.portableName}`;

    setHref("heroDlSetup", setupUrl);
    setHref("heroDlPortable", portableUrl);
    setHref("relDlSetup", setupUrl);
    setHref("relDlPortable", portableUrl);

    setText("navVer", `v${cfg.fallback.version}`);
    setText("relVer", `v${cfg.fallback.version}`);
    setText("relSetupSize", cfg.fallback.installerSize);
    setText("relPortableSize", cfg.fallback.portableSize);
    setText("ghStars", `★ ${cfg.fallback.stars}`);
    setText("pStars", String(cfg.fallback.stars));
    setText("pDl", String(cfg.fallback.downloads));
    setText("pForks", String(cfg.fallback.forks));

    // Optional Donation links & QRIS (only shown once real URLs/QRIS exist in config.js)
    const donateCard = document.getElementById("donateCard");
    const qrisCol = document.getElementById("qrisCol");
    const qrisImg = document.getElementById("qrisImg");
    const qrisLink = document.getElementById("qrisLink");
    const donateLinksRow = document.getElementById("donateLinksRow");
    const donatePrimary = document.getElementById("donatePrimary");
    const donateSecondary = document.getElementById("donateSecondary");
    const supportFallbackRow = document.getElementById("supportFallbackRow");

    const hasQris = Boolean(cfg.donate?.qrisImage);
    const hasPrimary = Boolean(cfg.donate?.primaryUrl);
    const hasSecondary = Boolean(cfg.donate?.secondaryUrl);

    if (qrisCol) qrisCol.hidden = !hasQris;
    if (donateCard) donateCard.classList.toggle("no-qris", !hasQris);
    if (hasQris && qrisImg) {
      qrisImg.src = cfg.donate.qrisImage;
      if (qrisLink) qrisLink.href = cfg.donate.primaryUrl || "#donasi";
      setText("qrisHandle", cfg.donate.displayHandle || "");
    }

    if (donatePrimary) {
      donatePrimary.hidden = !hasPrimary;
      if (hasPrimary) {
        donatePrimary.href = cfg.donate.primaryUrl;
        donatePrimary.textContent = cfg.donate.primaryName || "Donasi";
      }
    }
    if (donateSecondary) {
      donateSecondary.hidden = !hasSecondary;
      if (hasSecondary) {
        donateSecondary.href = cfg.donate.secondaryUrl;
        donateSecondary.textContent = cfg.donate.secondaryName || "Dukung";
      }
    }
    if (donateLinksRow) donateLinksRow.hidden = !(hasPrimary || hasSecondary);
    if (supportFallbackRow) supportFallbackRow.hidden = hasPrimary || hasSecondary;

    // Video setup
    const videoEl = document.getElementById("demoVideo");
    const posterImg = document.getElementById("videoPosterImg");
    const videoWrap = document.getElementById("videoWrap");
    const playBtn = document.getElementById("videoPlayBtn");

    if (posterImg) posterImg.src = cfg.video.posterSrc;

    if (cfg.video.videoSrc && videoEl) {
      videoEl.src = cfg.video.videoSrc;
      videoEl.poster = cfg.video.posterSrc;
      videoEl.hidden = false;
      if (posterImg) posterImg.hidden = true;

      playBtn?.addEventListener("click", () => {
        videoWrap?.classList.add("playing");
        videoEl.play().catch(() => {});
      });
      videoEl.addEventListener("play", () => videoWrap?.classList.add("playing"));
      videoEl.addEventListener("pause", () => videoWrap?.classList.remove("playing"));
      videoEl.addEventListener("ended", () => videoWrap?.classList.remove("playing"));
    } else {
      if (videoEl) videoEl.hidden = true;
      if (posterImg) posterImg.hidden = false;
      playBtn?.addEventListener("click", () => {
        const msg =
          currentLang === "en"
            ? "Video placeholder active. Add demo.mp4 in rebahan-byte-apps/config.js."
            : "Placeholder video aktif. Tambahkan demo.mp4 di rebahan-byte-apps/config.js.";
        shared.showToast(msg);
      });
    }
  }

  // 2. Interactive Screenshot Carousel
  function initShowcase() {
    const pillsWrap = document.getElementById("screenPills");
    const imgEl = document.getElementById("winImg");
    const titleEl = document.getElementById("winTitle");
    const ramEl = document.getElementById("winRam");
    const fillEl = document.getElementById("progressFill");
    const stageEl = document.getElementById("showcaseStage");
    if (!pillsWrap || !imgEl) return;

    function renderPills() {
      pillsWrap.innerHTML = "";
      cfg.screens.forEach((sc, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = currentLang === "en" ? sc.labelEn : sc.labelId;
        btn.classList.toggle("on", idx === currentScreenIdx);
        btn.addEventListener("click", () => {
          selectScreen(idx);
          progressVal = 0;
        });
        pillsWrap.appendChild(btn);
      });
    }

    function selectScreen(idx) {
      currentScreenIdx = idx;
      const sc = cfg.screens[idx];
      if (!sc) return;

      imgEl.classList.add("swapping");
      setTimeout(() => {
        imgEl.src = sc.src;
        imgEl.alt = currentLang === "en" ? sc.altEn : sc.altId;
        imgEl.classList.remove("swapping");
      }, 120);

      if (titleEl) {
        const label = currentLang === "en" ? sc.labelEn : sc.labelId;
        titleEl.textContent = `${cfg.appName} · ${label}`;
      }
      if (ramEl) {
        ramEl.textContent = `RAM ${sc.ram}`;
      }

      pillsWrap.querySelectorAll("button").forEach((b, i) => {
        b.classList.toggle("on", i === idx);
      });
    }

    renderPills();
    selectScreen(0);

    document.querySelectorAll("[data-screen-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = parseInt(card.dataset.screenIdx || "0", 10);
        if (!Number.isNaN(idx)) {
          selectScreen(idx);
          progressVal = 0;
          stageEl?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    stageEl?.addEventListener("mouseenter", () => (isPaused = true));
    stageEl?.addEventListener("mouseleave", () => (isPaused = false));

    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => {
      if (isPaused) return;
      progressVal += 2.5;
      if (fillEl) fillEl.style.width = `${Math.min(100, progressVal)}%`;
      if (progressVal >= 100) {
        progressVal = 0;
        selectScreen((currentScreenIdx + 1) % cfg.screens.length);
      }
    }, 125);

    window.__refreshShowcaseLang = () => {
      renderPills();
      selectScreen(currentScreenIdx);
    };
  }

  // 3. Copy PowerShell SHA256 verification command
  function initCopyCommand() {
    const btn = document.getElementById("copyCmdBtn");
    const cmdText = document.getElementById("shaCmdText");
    if (!btn || !cmdText) return;

    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cmdText.textContent.trim());
        shared.showToast(
          currentLang === "en" ? "Command copied to clipboard." : "Perintah disalin ke clipboard."
        );
      } catch {
        shared.showToast(
          currentLang === "en" ? "Select and copy the command manually." : "Salin perintah secara manual."
        );
      }
    });
  }

  // 4. Live GitHub API Stats + Releases Changelog
  async function syncGitHub() {
    try {
      const [repoRes, relRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${repoFull}`),
        fetch(`https://api.github.com/repos/${repoFull}/releases?per_page=10`),
      ]);

      if (repoRes.ok) {
        const repo = await repoRes.json();
        const stars = repo.stargazers_count ?? cfg.fallback.stars;
        const forks = repo.forks_count ?? cfg.fallback.forks;
        setText("ghStars", `★ ${stars}`);
        setText("pStars", String(stars));
        setText("pForks", String(forks));
      }

      if (relRes.ok) {
        const releases = await relRes.json();
        if (Array.isArray(releases) && releases.length > 0) {
          let totalDownloads = 0;
          releases.forEach((rel) => {
            (rel.assets || []).forEach((a) => {
              totalDownloads += a.download_count || 0;
            });
          });
          setText("pDl", String(totalDownloads));

          const latest = releases[0];
          if (latest.tag_name) {
            setText("navVer", latest.tag_name);
            setText("relVer", latest.tag_name);
          }

          const setupAsset = (latest.assets || []).find((a) => /setup.*\.exe$/i.test(a.name));
          const portableAsset = (latest.assets || []).find(
            (a) => /\.exe$/i.test(a.name) && !/setup/i.test(a.name)
          );

          if (setupAsset) {
            setHref("heroDlSetup", setupAsset.browser_download_url);
            setHref("relDlSetup", setupAsset.browser_download_url);
            const sz = shared.formatBytesMB(setupAsset.size);
            if (sz) setText("relSetupSize", sz);
          }
          if (portableAsset) {
            setHref("heroDlPortable", portableAsset.browser_download_url);
            setHref("relDlPortable", portableAsset.browser_download_url);
            const sz = shared.formatBytesMB(portableAsset.size);
            if (sz) setText("relPortableSize", sz);
          }

          loadedReleases = releases.map((rel, i) => ({
            version: rel.tag_name || rel.name || "Release",
            date: (rel.published_at || "").slice(0, 10),
            latest: i === 0,
            body: rel.body || "",
          }));
          renderChangelog();
          return;
        }
      }
    } catch {
      // Offline or rate-limited: fallback stays active silently
    }

    renderChangelog();
  }

  function renderChangelog() {
    const container = document.getElementById("clList");
    const moreBtn = document.getElementById("clMore");
    if (!container) return;

    const list = loadedReleases && loadedReleases.length ? loadedReleases : cfg.fallbackChangelog;
    const visible = showAllReleases ? list : list.slice(0, 3);

    container.innerHTML = "";
    visible.forEach((item, idx) => {
      const details = document.createElement("details");
      details.className = "cl-item";
      if (idx === 0) details.open = true;

      const summary = document.createElement("summary");
      const latestBadge = item.latest
        ? `<span class="cl-latest">${currentLang === "en" ? "Latest" : "Terbaru"}</span>`
        : "";
      summary.innerHTML = `<span class="cl-ver">${escapeHtml(item.version)}</span><span class="cl-date">${escapeHtml(item.date || "")}</span>${latestBadge}`;
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "cl-body";

      if (item.groups) {
        const desc = currentLang === "en" ? item.summaryEn : item.summaryId;
        if (desc) body.innerHTML += `<p>${escapeHtml(desc)}</p>`;
        item.groups.forEach((g) => {
          const title = currentLang === "en" ? g.titleEn : g.titleId;
          const items = currentLang === "en" ? g.itemsEn : g.itemsId;
          body.innerHTML += `<span class="cl-tag">${escapeHtml(title)}</span><ul>${items
            .map((li) => `<li>${escapeHtml(li)}</li>`)
            .join("")}</ul>`;
        });
      } else {
        const lines = (item.body || "")
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        const bullets = lines
          .filter((l) => /^[-*]\s+/.test(l))
          .map((l) => l.replace(/^[-*]\s+/, ""));
        if (bullets.length) {
          body.innerHTML = `<span class="cl-tag">${currentLang === "en" ? "Changes" : "Perubahan"}</span><ul>${bullets
            .map((li) => `<li>${escapeHtml(li)}</li>`)
            .join("")}</ul>`;
        } else {
          body.innerHTML = `<p>${escapeHtml(item.body || (currentLang === "en" ? "Release published on GitHub." : "Rilis tersedia di GitHub."))}</p>`;
        }
      }

      details.appendChild(body);
      container.appendChild(details);
    });

    if (moreBtn) {
      moreBtn.hidden = list.length <= 3;
      moreBtn.textContent = showAllReleases
        ? currentLang === "en"
          ? "Show fewer"
          : "Tampilkan lebih sedikit"
        : currentLang === "en"
        ? "Show all releases"
        : "Lihat semua rilis";
    }
  }

  function initChangelogMore() {
    const moreBtn = document.getElementById("clMore");
    if (!moreBtn) return;
    moreBtn.addEventListener("click", () => {
      showAllReleases = !showAllReleases;
      renderChangelog();
    });
  }

  // Helpers
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function setHref(id, url) {
    const el = document.getElementById(id);
    if (el) el.href = url;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Boot
  applyConfigDefaults();
  shared.initTheme("themeBtn");
  shared.initHeaderScroll();
  shared.initReveal();
  shared.initCountUp();
  initShowcase();
  initCopyCommand();
  initChangelogMore();

  shared.initI18n(window.RB_EN, (lang) => {
    currentLang = lang;
    if (typeof window.__refreshShowcaseLang === "function") {
      window.__refreshShowcaseLang();
    }
    renderChangelog();
  });

  syncGitHub();
})();
