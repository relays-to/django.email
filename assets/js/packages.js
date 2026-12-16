(() => {
  "use strict";

  const rows = Array.from(
    document.querySelectorAll("tr[data-package][data-repo]")
  );
  if (!rows.length) return;

  const CACHE_KEY = "django-email-package-data-v1";
  const TTL = 6 * 60 * 60 * 1000;
  const numberFormat = new Intl.NumberFormat("en-US");

  const rowsByPackage = new Map();
  const packageMeta = new Map();

  for (const row of rows) {
    const key = row.dataset.package;
    const repo = row.dataset.repo;
    if (!key || !repo) continue;
    if (!rowsByPackage.has(key)) {
      rowsByPackage.set(key, []);
      packageMeta.set(key, { packageName: key, repo });
    }
    rowsByPackage.get(key).push(row);
  }

  const readCache = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      if (parsed && typeof parsed === "object" && parsed.packages) {
        return parsed;
      }
    } catch {
      // Ignore storage errors and fetch fresh data.
    }
    return { packages: {} };
  };

  const cache = readCache();
  const writeCache = () => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      // Storage can be unavailable in private modes. The page still works.
    }
  };

  const formatStars = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1).replace(/\.0$/, "")}m`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    }
    return String(count);
  };

  const isFresh = (timestamp) =>
    typeof timestamp === "number" && Date.now() - timestamp < TTL;

  const applyPackage = (key, loading = false) => {
    const entry = cache.packages[key] || {};
    for (const row of rowsByPackage.get(key) || []) {
      const releaseEl = row.querySelector("[data-release]");
      const starsEl = row.querySelector("[data-stars]");

      if (releaseEl) {
        if (entry.version) {
          releaseEl.textContent = `v${entry.version}`;
          releaseEl.title = `Latest release on PyPI: ${entry.version}`;
        } else if (loading) {
          releaseEl.textContent = "Loading…";
          releaseEl.title = "Loading the latest release from PyPI";
        } else {
          releaseEl.textContent = "Unavailable";
          releaseEl.title = "Latest release could not be loaded from PyPI";
        }
      }

      if (starsEl) {
        if (typeof entry.stars === "number") {
          starsEl.textContent = formatStars(entry.stars);
          starsEl.title = `${numberFormat.format(entry.stars)} GitHub stars`;
        } else if (loading) {
          starsEl.textContent = "Loading…";
          starsEl.title = "Loading the star count from GitHub";
        } else {
          starsEl.textContent = "Unavailable";
          starsEl.title = "Star count could not be loaded from GitHub";
        }
      }
    }
  };

  const fetchJson = async (url) => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } finally {
      window.clearTimeout(timer);
    }
  };

  const refreshPackage = async (key, { packageName, repo }) => {
    const entry = cache.packages[key] || (cache.packages[key] = {});
    const tasks = [];

    if (!entry.version || !isFresh(entry.versionAt)) {
      tasks.push(
        fetchJson(`https://pypi.org/pypi/${encodeURIComponent(packageName)}/json`)
          .then((data) => {
            const version = data?.info?.version;
            if (typeof version === "string" && version) {
              entry.version = version;
              entry.versionAt = Date.now();
            }
          })
          .catch(() => {})
      );
    }

    if (typeof entry.stars !== "number" || !isFresh(entry.starsAt)) {
      tasks.push(
        fetchJson(`https://api.github.com/repos/${repo}`)
          .then((data) => {
            if (typeof data?.stargazers_count === "number") {
              entry.stars = data.stargazers_count;
              entry.starsAt = Date.now();
            }
          })
          .catch(() => {})
      );
    }

    if (!tasks.length) return;
    await Promise.all(tasks);
    writeCache();
    applyPackage(key, false);
  };

  for (const [key, meta] of packageMeta.entries()) {
    const entry = cache.packages[key] || {};
    const hasAnyValue =
      Boolean(entry.version) || typeof entry.stars === "number";
    applyPackage(key, !hasAnyValue);
    refreshPackage(key, meta);
  }
})();
