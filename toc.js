// table of contents: marks the part on screen, stays open beside the page on wide screens
(() => {
  const box = document.querySelector("#toc details"), here = document.getElementById("here"), wide = matchMedia("(min-width:1760px)");
  const links = [...document.querySelectorAll("#toc a")], parts = links.map(a => document.getElementById(a.hash.slice(1)));
  let now = -1;
  const mark = () => {
    let k = 0;
    parts.forEach((p, i) => { if (p.getBoundingClientRect().top < 130) k = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = parts.length - 1;
    if (k === now) return;
    if (now >= 0) links[now].removeAttribute("aria-current");
    links[now = k].setAttribute("aria-current", "true"); here.textContent = links[k].textContent;
  };
  const fit = () => { box.open = wide.matches; box.firstElementChild.tabIndex = wide.matches ? -1 : 0; mark(); };
  wide.addEventListener("change", fit); addEventListener("scroll", mark, { passive: true }); addEventListener("resize", mark);
  box.addEventListener("click", e => { if (e.target.closest("a") && !wide.matches) box.open = false; });
  document.addEventListener("click", e => { if (!wide.matches && !box.contains(e.target)) box.open = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && box.open && !wide.matches) { box.open = false; box.firstElementChild.focus(); } });
  // the figures arrive after the page, so a link to a part has to be followed again until the reader moves
  let hold = !!location.hash;
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(n => addEventListener(n, () => { hold = false; }, { passive: true }));
  new ResizeObserver(() => { const p = hold && parts.find(x => "#" + x.id === location.hash); if (p) p.scrollIntoView(); mark(); }).observe(document.querySelector("main"));
  fit();
})();
