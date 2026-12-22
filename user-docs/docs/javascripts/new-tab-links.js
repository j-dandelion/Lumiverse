// Links inside <div class="lv-newtab"> open in a new browser tab, so a
// reader on the beginner track keeps their place. Screen readers hear
// "(opens in a new tab)". The in-app guide viewer doesn't run this script,
// so there the links open in the viewer as usual.
(() => {
  const mark = () => {
    document.querySelectorAll(".lv-newtab a[href]").forEach((a) => {
      if (a.target === "_blank") return
      a.target = "_blank"
      a.rel = "noopener"
      const hint = document.createElement("span")
      hint.className = "lv-sr"
      hint.textContent = " (opens in a new tab)"
      a.appendChild(hint)
    })
  }
  mark()
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(mark)
  }
})()
