/* Cassotta Lab — shared header/footer, navigation, hero animation, publications. */
(function () {
  const PAGES = [
    ["index.html", "Home"],
    ["news.html", "News"],
    ["research.html", "Research"],
    ["funding.html", "Funding"],
    ["publications.html", "Publications"],
    ["people.html", "People"],
    ["join.html", "Join us"],
    ["contact.html", "Contact"],
  ];
  // In-page sections offered as a submenu under a nav link. The numbering here
  // is the page's own, so a section renumbered on the page has to be renumbered
  // here too or the menu starts lying. The wording is allowed to differ a
  // little where a menu reads better short ("02 - Epitope mapping" against the
  // page's "02 - Mapping the epitope"); the number and the subject may not.
  const SUBNAV = {
    "research.html": [
      ["#overview", "Overview"],
      ["#repertoire", "01 \u00b7 T cell clones"],
      ["#tcr", "02 \u00b7 TCR sequencing"],
      ["#epitope", "03 \u00b7 Epitope mapping"],
      ["#immunopeptidomics", "04 \u00b7 MHC immunopeptidomics"],
      ["#therapies", "05 \u00b7 Immunotherapies"],
      ["#projects", "Current projects"],
    ],
  };
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const LOGO = `
  <svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
    <g fill="currentColor" fill-opacity=".26">
      <circle cx="20.6" cy="2.6" r="0.4"/><circle cx="16.9" cy="2.7" r="0.27"/><circle cx="26.3" cy="2.9" r="0.32"/><circle cx="12.9" cy="3.2" r="0.64"/><circle cx="8.4" cy="4.8" r="0.33"/>
      <circle cx="23.7" cy="4.8" r="0.26"/><circle cx="16.9" cy="5.1" r="0.77"/><circle cx="25.5" cy="6.2" r="0.76"/><circle cx="12.6" cy="6.8" r="0.42"/><circle cx="18.8" cy="6.9" r="0.3"/>
      <circle cx="6.1" cy="7.1" r="0.23"/><circle cx="8.8" cy="8.2" r="0.73"/><circle cx="14.4" cy="8.4" r="0.84"/><circle cx="16.9" cy="8.5" r="0.39"/><circle cx="24.4" cy="8.9" r="0.9"/>
      <circle cx="33.8" cy="8.9" r="0.64"/><circle cx="18.6" cy="10.1" r="0.48"/><circle cx="10.4" cy="10.5" r="0.43"/><circle cx="14.6" cy="10.9" r="0.83"/><circle cx="31.7" cy="10.9" r="0.35"/>
      <circle cx="11.0" cy="12.8" r="0.52"/><circle cx="16.1" cy="12.8" r="0.91"/><circle cx="5.3" cy="12.9" r="0.41"/><circle cx="14.3" cy="14.5" r="0.45"/><circle cx="38.1" cy="14.7" r="0.27"/>
      <circle cx="2.5" cy="14.9" r="0.57"/><circle cx="29.7" cy="16.0" r="0.89"/><circle cx="35.7" cy="16.8" r="0.31"/><circle cx="32.2" cy="18.0" r="0.52"/><circle cx="22.6" cy="18.1" r="0.78"/>
      <circle cx="29.9" cy="18.2" r="0.69"/><circle cx="26.6" cy="18.5" r="1.02"/><circle cx="34.4" cy="19.7" r="0.32"/><circle cx="1.0" cy="19.9" r="0.53"/><circle cx="24.5" cy="20.1" r="0.45"/>
      <circle cx="27.9" cy="20.4" r="0.3"/><circle cx="29.9" cy="22.3" r="0.38"/><circle cx="26.3" cy="22.5" r="0.91"/><circle cx="14.8" cy="23.6" r="0.62"/><circle cx="37.6" cy="24.0" r="0.54"/>
      <circle cx="28.0" cy="24.3" r="0.4"/><circle cx="21.9" cy="25.6" r="0.35"/><circle cx="30.2" cy="25.6" r="0.35"/><circle cx="17.8" cy="28.1" r="0.57"/><circle cx="28.6" cy="28.2" r="0.66"/>
      <circle cx="5.2" cy="28.3" r="0.7"/><circle cx="26.2" cy="28.3" r="0.54"/><circle cx="34.1" cy="28.3" r="0.29"/><circle cx="20.2" cy="28.6" r="0.92"/><circle cx="10.6" cy="29.6" r="0.43"/>
      <circle cx="30.4" cy="29.9" r="0.79"/><circle cx="24.4" cy="30.7" r="0.42"/><circle cx="33.9" cy="31.5" r="0.44"/><circle cx="20.8" cy="31.7" r="0.48"/><circle cx="30.2" cy="32.1" r="0.78"/>
      <circle cx="14.8" cy="32.3" r="0.86"/><circle cx="23.8" cy="34.1" r="0.81"/><circle cx="14.3" cy="34.5" r="0.5"/><circle cx="16.5" cy="35.4" r="0.25"/><circle cx="20.6" cy="38.2" r="0.59"/>
    </g>
    <g fill="var(--accent)" fill-opacity=".75">
      <circle cx="30.6" cy="4.8" r="0.48"/><circle cx="20.5" cy="8.3" r="0.55"/><circle cx="18.5" cy="12.5" r="0.5"/><circle cx="8.3" cy="12.6" r="0.63"/><circle cx="4.5" cy="20.2" r="0.6"/>
      <circle cx="20.5" cy="20.3" r="0.87"/><circle cx="22.2" cy="21.8" r="0.37"/><circle cx="12.0" cy="21.9" r="0.57"/><circle cx="32.2" cy="21.9" r="0.69"/><circle cx="18.1" cy="22.4" r="0.85"/>
      <circle cx="10.2" cy="23.7" r="0.3"/><circle cx="24.7" cy="24.2" r="0.46"/><circle cx="19.8" cy="24.6" r="0.56"/><circle cx="24.6" cy="26.4" r="0.66"/><circle cx="2.9" cy="26.7" r="0.74"/>
      <circle cx="16.8" cy="30.3" r="0.28"/><circle cx="26.7" cy="30.5" r="0.53"/><circle cx="11.9" cy="31.9" r="0.65"/><circle cx="6.7" cy="32.2" r="0.45"/><circle cx="10.4" cy="34.1" r="0.5"/>
      <circle cx="20.6" cy="34.1" r="0.47"/><circle cx="24.4" cy="36.5" r="0.34"/><circle cx="16.8" cy="38.0" r="0.58"/>
    </g>
    <path d="M9.5 17.5 L15.5 19 M9.5 17.5 L7 24.5 M7 24.5 L13 27 M13 27 L15.5 19 M15.5 19 L22 14 L28.5 12 L35 13.5"
          fill="none" stroke="var(--accent)" stroke-width=".62" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="var(--hot)">
      <circle cx="9.5" cy="17.5" r="1.45"/><circle cx="15.5" cy="19" r="1.45"/><circle cx="7" cy="24.5" r="1.45"/>
      <circle cx="13" cy="27" r="1.45"/><circle cx="22" cy="14" r="1.45"/><circle cx="28.5" cy="12" r="1.45"/>
    </g>
    <circle cx="35" cy="13.5" r="1.95" fill="none" stroke="var(--accent)" stroke-opacity=".9" stroke-width=".62"/>
    <circle cx="35" cy="13.5" r="1.15" fill="var(--hot)"/>
  </svg>`;

  // ---- Header ----
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="Cassotta Lab home">
        ${LOGO}
        <span class="brand-text">
          <span class="brand-name">Cassotta Lab <span class="brand-at"><span aria-hidden="true">|</span> Karolinska Institutet</span></span>
          <span class="brand-sub">A universe of T cells. A constellation of discoveries.</span>
        </span>
      </a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span aria-hidden="true">☰</span>Menu</button>
      <nav class="nav" id="nav" aria-label="Main">
        ${PAGES.map(([href, label]) => {
          const link = `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`;
          const subs = SUBNAV[href];
          if (!subs) return link;
          // On the page itself the fragment has to stand alone: "research.html#x"
          // from research.html still counts as a same-document jump in every
          // current browser, but a bare hash is what guarantees it.
          const base = href === here ? "" : href;
          return `<span class="nav-item">${link}<span class="subnav">${
            subs.map(([hash, l]) => `<a href="${base}${hash}">${l}</a>`).join("")
          }</span></span>`;
        }).join("")}
      </nav>
    </div>`;
  document.body.prepend(header);
  const btn = header.querySelector(".menu-btn");
  const nav = header.querySelector(".nav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  // ---- Shrink the header once the page is scrolled ----
  // The bar is sticky and 160px tall, which is a lot of screen to hold on to
  // while someone is reading. Past a threshold the lockup drops to 60% and the
  // bar closes up with it; scrolling back to the top restores it. All the
  // animating is done in CSS - this only decides which of the two states we
  // are in, so the scroll handler stays cheap.
  //
  // Two thresholds rather than one, and the gap between them is not a matter
  // of taste. The header is position:sticky, so it sits in normal flow:
  // shrinking it lifts every following pixel by the 56px it gave up, and the
  // browser's scroll anchoring then moves scrollY to keep the view steady.
  // If that movement can carry scrollY past the other threshold, the state
  // flips back, which moves the page again, and the header flaps.
  //
  // So the dead band has to be comfortably WIDER than the height the toggle
  // removes. 56px of movement against a 140px band (30 to 170) cannot reach
  // across. An earlier 50/80 pair looked reasonable and oscillated, because
  // its 30px band was narrower than the shift it caused. If the shrunk height
  // ever changes, check this gap again.
  //
  // The class goes on <html>, not on the header: the anchor scroll-margin has
  // to respond to this too, and a class on .site-header would not cascade out
  // to the sections.
  const SHRINK_AT = 170, GROW_AT = 30;
  let shrunk = false, ticking = false;
  const syncHeader = () => {
    ticking = false;
    const y = scrollY;
    if (!shrunk && y > SHRINK_AT) shrunk = true;
    else if (shrunk && y < GROW_AT) shrunk = false;
    else return;
    document.documentElement.classList.toggle("header-shrunk", shrunk);
  };
  addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(syncHeader); }
  }, { passive: true });
  // A reload can restore a scroll position well down the page, so settle the
  // state before the first paint rather than waiting for a scroll that may
  // never come.
  syncHeader();
  // Animating is switched on a beat after load rather than straight away. On a
  // page opened at a #fragment, the landing sequence below is still correcting
  // the scroll position for the first 220ms, and a header sliding 56px shut
  // across that window pulls the target up out from under the jump that just
  // placed it - the section ends up behind the bar rather than below it
  // (measured: 11px behind, where it should sit 17px clear). Letting the first
  // state settle without animation keeps the landing honest. Every toggle
  // after this point - which is every one a reader actually causes - animates.
  setTimeout(() => document.documentElement.classList.add("header-anim"), 400);

  // ---- Land on #fragment correctly ----
  // The header is injected here rather than written into each page, so when the
  // browser first tried to honour a #fragment the document was 160px shorter
  // at the top and the target was in the wrong place. Two other things can land
  // after that first attempt and undo it: smooth scrolling abandoning the
  // animation, and the browser restoring a remembered scroll position on a
  // revisit. So the jump is re-asserted at three moments - now, on load, and
  // once more a beat later - rather than relying on any single one of them.
  // (An earlier version did this in requestAnimationFrame, which is throttled
  // to a standstill while the tab is in the background, so it often never ran.)
  //
  // It is a jump, not a glide: you asked for a section, not a tour of
  // everything above it. scrollIntoView honours the CSS scroll-margin-top, so
  // the landing clears the sticky bar without that offset being repeated here.
  // Every later in-page click needs none of this and is left to the browser.
  if (location.hash.length > 1) {
    let target = null;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
    if (target) {
      // Whoever scrolls first wins. Without this, the last re-assertion could
      // yank the page back from wherever the reader had already got to.
      let taken = false;
      const theirs = () => { taken = true; };
      addEventListener("wheel", theirs, { passive: true, once: true });
      addEventListener("touchstart", theirs, { passive: true, once: true });
      addEventListener("keydown", theirs, { once: true });
      const jump = () => { if (!taken) target.scrollIntoView({ block: "start", behavior: "auto" }); };
      jump();
      addEventListener("load", jump);
      setTimeout(jump, 220);
    }
  }

  // ---- Footer ----
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <span>Cassotta Lab · Karolinska Institutet · Department of Medicine, Huddinge</span>
      <span>
        <a href="mailto:antonino.cassotta@ki.se">antonino.cassotta@ki.se</a> ·
        <a href="https://x.com/cassottalab">@cassottalab</a> ·
        <a href="https://ki.se/en/research/research-areas-centres-and-networks/research-groups/antigen-specific-t-cell-repertoires-cassotta-lab">KI group page</a>
      </span>
      <span class="copyright">
        &copy; ${new Date().getFullYear()} Antonino Cassotta. Figures reproduced from published
        papers are credited, with their licence, in the caption beside each one.
      </span>
    </div>`;
  document.body.append(footer);

  // ---- Reveal on scroll ----
  const items = [...document.querySelectorAll(".reveal")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      // Reveal once the element has entered the viewport, or once it is above it
      // (fast scrolling and in-page anchors can skip past an element entirely).
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("in"); io.unobserve(e.target);
      }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    items.forEach((el) => io.observe(el));
    addEventListener("load", () => items.forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in");
    }));
  } else items.forEach((el) => el.classList.add("in"));

  // ---- Hero: a field of clones, a handful light up ----
  const canvas = document.getElementById("clones");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W, H, dots = [];
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

    function setup() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((W * H) / 2600);
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
        hot: 0, target: 0,
      }));
      // keep the text side calmer: fade dots on the left on wide screens
    }
    function pickHandful() {
      dots.forEach((d) => (d.target = 0));
      for (let i = 0; i < 6; i++) {
        const d = dots[(Math.random() * dots.length) | 0];
        if (d.x > W * 0.45 || W < 700) d.target = 1;
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const ink = css("--ink-2"), hot = css("--hot");
      for (const d of dots) {
        if (!reduce) {
          d.x += d.vx; d.y += d.vy;
          if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
          if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
          d.hot += (d.target - d.hot) * 0.03;
        } else d.hot = d.target;
        const fade = W > 700 ? Math.min(1, Math.max(0.15, (d.x / W - 0.15) * 1.6)) : 0.5;
        ctx.globalAlpha = (0.22 + d.hot * 0.78) * (d.hot > 0.05 ? 1 : fade);
        ctx.fillStyle = d.hot > 0.05 ? hot : ink;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r + d.hot * 5, 0, Math.PI * 2);
        ctx.fill();
        if (d.hot > 0.05) {
          ctx.globalAlpha = d.hot * 0.18;
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r + d.hot * 14, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) requestAnimationFrame(draw);
    }
    setup(); pickHandful(); draw();
    if (!reduce) setInterval(pickHandful, 3800);
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { setup(); pickHandful(); if (reduce) draw(); }, 200); });
  }

  // ---- News ----
  // The items and the rules they follow are described in js/news.js.
  const newsBox = document.getElementById("news-list");     // news.html
  const slideBox = document.getElementById("news-slides");  // home page
  if ((newsBox || slideBox) && window.NEWS) {
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    // Dates are compared as text ("2026-12-18"), in the visitor's own calendar.
    // Turning them into Date objects would read them as UTC and could shift an
    // event by a day.
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const now = new Date();
    const today = iso(now);
    const yearAgo = iso(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate()));
    const full = (d) => (d.length === 7 ? d + "-01" : d);
    const last = (n) => full(n.end || n.date);

    const show = (d) => {
      const [y, m, day] = d.split("-");
      return `${day ? +day + " " : ""}${MONTHS[m - 1]} ${y}`;
    };
    const when = (n) => (n.end ? `${show(n.date)} \u2013 ${show(n.end)}` : show(n.date));

    const coming = window.NEWS.filter((n) => n.label === "Event" && (full(n.date) > today || (n.end && last(n) >= today)))
      .sort((a, b) => full(a.date).localeCompare(full(b.date)));
    const past = window.NEWS.filter((n) => !coming.includes(n))
      .sort((a, b) => full(b.date).localeCompare(full(a.date)));

    const whenHTML = (n) => `<div class="news-when">
          <time datetime="${esc(n.date)}">${esc(when(n))}</time>
          <span class="news-label">${esc(n.label)}</span>
          ${coming.includes(n) ? `<span class="badge">Upcoming</span>` : ""}
        </div>`;
    const textHTML = (t) => [].concat(t || []).map((p) => `<p>${esc(p)}</p>`).join("");
    // Links to other sites open in a new tab; links within this one do not.
    const linkHTML = (n) => n.link ? `<a href="${esc(n.link)}"${/^https?:/.test(n.link) ? ` target="_blank" rel="noopener"` : ""}>${esc(n.linkText || "Read more")} \u2192</a>` : "";

    const portraitHTML = (n) => n.portrait ? `<img class="news-portrait" src="${esc(n.portrait)}" alt="${esc(n.alt || "")}">` : "";
    // The name is written under each picture, so the picture itself needs no alt.
    const peopleHTML = (n) => n.people ? `<div class="news-people">${n.people.map((p) =>
      `<figure><img src="${esc(p.portrait)}" alt=""><figcaption>${esc(p.name)}</figcaption></figure>`).join("")}</div>` : "";

    // An item with an id has an address of its own, and its title links there.
    const titleHTML = (n) => n.id ? `<a class="news-link" href="news.html#${esc(n.id)}">${esc(n.title)}</a>` : esc(n.title);

    if (newsBox) {
      const item = (n) => `<li${n.id ? ` id="${esc(n.id)}"` : ""}${n.portrait ? ` class="has-portrait"` : ""}>
        ${whenHTML(n)}
        <div class="news-body">
          <h3>${titleHTML(n)}</h3>
          ${peopleHTML(n)}
          ${textHTML(n.text)}
          ${linkHTML(n)}
          ${n.photo ? `<img src="${esc(n.photo)}" alt="${esc(n.alt || "")}">` : ""}
        </div>
        ${portraitHTML(n)}
      </li>`;
      const group = (title, items) => items.length
        ? `<h2 class="news-year">${title}</h2><ul class="news">${items.map(item).join("")}</ul>` : "";
      const years = [...new Set(past.map((n) => n.date.slice(0, 4)))];
      newsBox.innerHTML = group("Upcoming", coming)
        + years.map((y) => group(y, past.filter((n) => n.date.startsWith(y)))).join("")
        || `<p class="muted">No news yet.</p>`;
      // The items did not exist when the browser looked for the #name in the
      // address, so go there now, and once more when the pictures have loaded.
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target && newsBox.contains(target)) {
        const jump = () => target.scrollIntoView({ behavior: "instant" });
        jump();
        addEventListener("load", jump, { once: true });
      }
    }

    const latest = [...coming, ...past].filter((n) => n.slideshow !== false).slice(0, 5);
    if (slideBox && latest.some((n) => last(n) >= yearAgo)) {
      const many = latest.length > 1;
      // An item without a picture gets the lab's mark on a plain panel, so every
      // slide has the same two halves and the text does not jump about.
      slideBox.innerHTML = `
        <div class="slides">${latest.map((n, i) => `
          <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${latest.length}">
            <div class="slide-media">${n.photo ? `<img src="${esc(n.photo)}" alt="${esc(n.alt || "")}">` : peopleHTML(n) || portraitHTML(n) || LOGO}</div>
            <div class="slide-body">
              ${whenHTML(n)}
              <h3>${titleHTML(n)}</h3>
              ${textHTML(n.short || n.text)}
              ${linkHTML(n)}
            </div>
          </article>`).join("")}
        </div>
        ${many ? `<div class="slide-nav">
          <button type="button" data-go="prev" aria-label="Previous news">\u2190</button>
          <span class="dots">${latest.map((_, i) => `<button type="button" class="dot" data-slide="${i}" aria-label="Show news ${i + 1}"></button>`).join("")}</span>
          <button type="button" data-go="next" aria-label="Next news">\u2192</button>
          <button type="button" class="slide-pause"></button>
        </div>` : ""}`;
      document.getElementById("news").hidden = false;

      if (many) {
        // The slides sit side by side in a strip that scrolls and snaps, so a
        // finger swipe works without any code here. The buttons only scroll the
        // same strip, and the dots follow wherever it ends up.
        const strip = slideBox.querySelector(".slides");
        const slides = [...strip.children];
        const dots = [...slideBox.querySelectorAll(".dot")];
        const pause = slideBox.querySelector(".slide-pause");
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        let at = 0, playing = !calm, hover = false;

        const mark = (i) => {
          at = i;
          dots.forEach((d, k) => d.toggleAttribute("aria-current", k === i));
          // Links on the slides out of view must not take keyboard focus.
          slides.forEach((s, k) => { s.inert = k !== i; });
        };
        const go = (i) => {
          const k = (i + slides.length) % slides.length;
          strip.scrollTo({ left: k * strip.clientWidth, behavior: calm ? "auto" : "smooth" });
          mark(k);
        };
        // Anything that moves by itself for more than five seconds needs a way
        // to stop it (WCAG 2.2.2), hence the button. Choosing a slide or
        // swiping stops it too: the reader has taken over.
        const setPlaying = (p) => {
          playing = p;
          pause.textContent = p ? "Pause" : "Play";
          pause.setAttribute("aria-label", p ? "Pause the slideshow" : "Play the slideshow");
        };
        slideBox.addEventListener("click", (e) => {
          const b = e.target.closest("button");
          if (!b) return;
          if (b === pause) return setPlaying(!playing);
          setPlaying(false);
          go(b.dataset.slide ? +b.dataset.slide : at + (b.dataset.go === "next" ? 1 : -1));
        });
        strip.addEventListener("touchstart", () => setPlaying(false), { passive: true });
        let settle;
        strip.addEventListener("scroll", () => {
          clearTimeout(settle);
          settle = setTimeout(() => mark(Math.round(strip.scrollLeft / strip.clientWidth)), 120);
        });
        // Turning a phone changes the slide width; stay on the same slide.
        addEventListener("resize", () => strip.scrollTo({ left: at * strip.clientWidth, behavior: "auto" }));
        slideBox.addEventListener("mouseenter", () => { hover = true; });
        slideBox.addEventListener("mouseleave", () => { hover = false; });
        setInterval(() => {
          // Hold still while someone is reading, tabbing through, or elsewhere.
          if (playing && !hover && !document.hidden && !strip.contains(document.activeElement)) go(at + 1);
        }, 7000);
        setPlaying(playing);
        mark(0);
      }
    }
  }

  // ---- Publications ----
  const list = document.getElementById("pub-list");
  if (list && window.PUBLICATIONS) {
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const PUBS = window.PUBLICATIONS;
    let filter = "all", q = "";

    const link = (p) => p.doi ? `https://doi.org/${p.doi}`
      : p.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/`
      : p.url ? p.url
      : `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(p.title)}`;

    // Bold every current group member in the author list.
    const names = [...new Set(PUBS.flatMap((p) => p.members || []))];
    const surnameInitial = (n) => {
      const bits = n.split(" ");
      return bits[bits.length - 1] + " " + bits[0][0];
    };
    const authorRe = names.length
      ? new RegExp("(" + names.map((n) => surnameInitial(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
          .replace(/è/g, "[eè]")).join("|") + ")(?![a-zà-ÿ])", "g")
      : null;

    const item = (p) => {
      // Mark shared first / senior authorship with a hash before bolding, so
      // the # lands just outside the <b> rather than inside the name.
      const equal = new Set(p.equal || []);
      let authors = p.authors.split(", ")
        .map((a) => esc(a) + (equal.has(a) ? "#" : ""))
        .join(", ");
      if (authorRe) authors = authors.replace(authorRe, "<b>$1</b>");
      const badge = p.role ? `<span class="badge">${p.role} author</span>` : "";
      const note = equal.size ? `<div class="pub-note"># equal contribution</div>` : "";
      return `<article class="pub">
        <a class="pub-title" href="${link(p)}" target="_blank" rel="noopener">${esc(p.title)}</a>
        <div class="pub-authors">${authors}</div>
        <div class="pub-journal">${esc(p.journal)} · ${p.year}${badge}</div>
        ${note}
      </article>`;
    };

    const sel = document.getElementById("pub-selected");
    if (sel) sel.innerHTML = PUBS.filter((p) => p.selected).map(item).join("");

    // Build the filter chips from the data, so adding a member needs no HTML edit.
    const chips = document.getElementById("pub-filters");
    if (chips) {
      const counts = (fn) => PUBS.filter(fn).length;
      const defs = [
        { key: "all", label: "All", n: PUBS.length },
        { key: "key", label: "Cassotta first / senior", n: counts((p) => p.role) },
        ...names.map((n) => ({ key: "member:" + n, label: n, n: counts((p) => (p.members || []).includes(n)) })),
      ];
      chips.innerHTML = defs.map((d, i) =>
        `<button class="chip" data-filter="${esc(d.key)}" aria-pressed="${i === 0}">${esc(d.label)} <span class="chip-n">${d.n}</span></button>`
      ).join("");
    }

    function matches(p) {
      if (filter === "key" && !p.role) return false;
      if (filter.startsWith("member:") && !(p.members || []).includes(filter.slice(7))) return false;
      if (q && !(p.title + " " + p.authors + " " + p.journal).toLowerCase().includes(q)) return false;
      return true;
    }

    function render() {
      const items = PUBS.filter(matches);
      let html = "", year = null;
      for (const p of items) {
        if (p.year !== year) { year = p.year; html += `<div class="pub-year">${year}</div>`; }
        html += item(p);
      }
      list.innerHTML = html || `<p class="muted">No papers match.</p>`;
      document.getElementById("pub-count").textContent = items.length;
    }

    document.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
      filter = b.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      render();
    }));
    document.getElementById("pub-search").addEventListener("input", (e) => { q = e.target.value.toLowerCase().trim(); render(); });
    render();
  }
})();
