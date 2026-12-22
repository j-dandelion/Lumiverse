// Beginner track progress bar (overrides/partials/content.html).
// The bar is hidden until the reader starts the track by opening step 1.
// main.html handles full page loads before paint; this covers the site's
// instant navigation, which swaps pages without reloading the head.
// The flag is one localStorage entry. If storage is blocked, nothing happens.
(() => {
  const KEY = "lv-track-started"
  const check = () => {
    try {
      if (document.querySelector('.lv-progress[data-lv-step="1"]')) {
        localStorage.setItem(KEY, "1")
      }
      if (localStorage.getItem(KEY) === "1") {
        document.documentElement.classList.add("lv-track-started")
      }
    } catch (e) {
      // Storage unavailable (private mode, sandboxed frame): keep it hidden
    }
  }
  check()
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(check)
  }
})()
