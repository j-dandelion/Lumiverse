// Links in a page's text open in a new browser tab, so readers keep their
// place (on the beginner track especially). Screen readers hear
// "(opens in a new tab)".
//
// That's for side links that take the reader off their track or subject:
// links in the text, tables, "Want the details?" boxes, and outside sites.
// The reader's onward path stays in the same tab: the header, top tabs,
// sidebar, search, "On this page", the footer, links to a spot on the same
// page, heading anchors, the beginner track progress bar, the Next guide
// card, the finish note's directions (.lv-track-done), and the clickable
// cards and step bubbles (.lv-cards, .lv-steps, .lv-track). A page whose
// text links are its menu (Home) carries <div class="lv-menu-page" hidden>,
// and its links to other docs pages stay in the same tab too.
//
// Only the docs site runs this. The in-app guide viewer renders the
// Markdown itself and opens links its own way.
(() => {
  const SKIP = ".lv-cards, .lv-steps, .lv-track, .lv-track-done, .lv-progress, .headerlink, .md-content__button"
  const mark = () => {
    const menuPage = !!document.querySelector(".md-content article .lv-menu-page")
    document.querySelectorAll(".md-content article a[href]").forEach((a) => {
      if (a.target) return
      const href = a.getAttribute("href")
      if (!href || href.startsWith("#") || /^(mailto|tel|javascript):/i.test(href)) return
      if (a.hasAttribute("download") || a.closest(SKIP)) return
      const p = a.closest("p")
      if (p && p.matches("h2#next-guide + p")) return
      let url
      try { url = new URL(a.href, location.href) } catch (e) { return }
      if (url.origin === location.origin && url.pathname === location.pathname) return
      if (menuPage && url.origin === location.origin) return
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
