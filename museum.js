"use strict";
(() => {
  const {wings, items} = window.MUSEUM;
  const keys = Object.keys(items);
  const main = document.querySelector("main");
  const status = document.querySelector("#status");
  const count = document.querySelector("#cabinet-count");
  const floorLink = document.querySelector("#floor-link");
  const cabinetLink = document.querySelector("#cabinet-link");
  const storageKey = "museum-of-almosts-v1";
  function load() {
    try {
      const state = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const clean = x => [...new Set((Array.isArray(x) ? x : []).filter(k => keys.includes(k)))];
      return {collected:clean(state.collected), seen:clean(state.seen)};
    } catch { return {collected:[], seen:[]}; }
  }
  let state = load();
  let temporary = false;
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch { temporary = true; }
  }
  function announce(message) { status.textContent = message; }
  function updateCount() { count.textContent = `(${state.collected.length})`; }
  const wingFor = k => wings.find(w => w.objects.includes(k));
  const lead = (n,t,sub) => `<header class="page-head"><p class="eyebrow">${n}</p><h1 tabindex="-1">${t}</h1><p class="subtitle">${sub}</p></header>`;
  const button = (href,label,extra="") => `<a class="button ${extra}" href="#${href}">${label}</a>`;
  const plaque = (key, css="") => {
    const o = items[key], t = wingFor(key).tone;
    return `<div class="plaque ${t} ${css}"><span class="plaque-index" aria-hidden="true">M.A. &nbsp; ${o.number}</span><svg ${css === "full" ? `role="img" aria-label="${o.alt}"` : 'aria-hidden="true"'} focusable="false" class="object" viewBox="0 0 520 310" xmlns="http://www.w3.org/2000/svg"><ellipse cx="267" cy="251" rx="143" ry="17" fill="#262313" opacity=".12"/>${o.art}</svg><span class="plaque-axis" aria-hidden="true">+ &nbsp; + &nbsp; +</span></div>`;
  };
  function entrance() {
    return `<section class="entrance wrap">
      <div class="intro">
        <p class="eyebrow"><span class="bullet"></span> A museum in three rooms</p>
        <h1 tabindex="-1">Museum of <br><em>Almosts</em></h1>
        <p class="lede">A small collection of events that didn’t quite occur, and the objects that had already got dressed for the occasion.</p>
        ${button("floor","Enter the museum <span aria-hidden='true'>→</span>")}
        <p class="minor">Free admission &nbsp; / &nbsp; No timed entry</p>
      </div>
      <figure class="titleplate">
       <div class="title-index"><span>FIG. 00</span><span>THE ANTECHAMBER</span></div>
       <svg viewBox="0 0 430 415" role="img" aria-label="An open door, painted the color of brick, standing alone on a tiled museum floor.">
        <defs>
          <pattern id="grid" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#ada38b" stroke-width=".65"/></pattern>
          <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".55" fill="#291b16"/></pattern>
        </defs>
        <path d="M37 337h361v35H37z" fill="#ddd3bb"/>
        <path d="M37 337h361v35H37z" fill="url(#grid)"/>
        <path d="M69 337h305M110 349h235m-195 11h158m-194 12 60-35m170 35-56-35m-47 35-11-35" fill="none" stroke="#968870"/>
        <path d="M135 337V78h154v259Z" fill="#a19783" stroke="#473c32" stroke-width="2"/>
        <path d="M146 337V89h133v248z" fill="#c9bc9d" stroke="#514738" stroke-width="2"/>
        <path d="M152 336V95h121v241z" fill="#615b48"/><path d="m153 335 67-19 53 20z" fill="#b9a784"/>
        <path d="m219 83 99 30v239l-99-16Z" fill="#ad4732" stroke="#562c22" stroke-width="3"/>
        <path d="m228 99 80 25v217l-80-14Z" fill="url(#dots)" opacity=".30"/>
        <path d="m234 121 66 19v76l-66-12zm0 98 66 12v91l-66-11Z" fill="none" stroke="#633228" stroke-width="3"/>
        <path d="m240 128 54 16v65l-54-11zm0 98 54 10v79l-54-9Z" fill="none" stroke="#cf8564"/>
        <circle cx="303" cy="228" r="5" fill="#d2a75a" stroke="#583922" stroke-width="2"/>
        <path d="M86 279V168m0-14v-18m257 91v-47m0-14v-31M164 64h92m-86 314h87" stroke="#a59981"/>
        <path d="M33 53h21m-10-10v20m335 290h21m-10-10v20" stroke="#9e3d2c"/>
       </svg>
       <figcaption>Door to a room that was cancelled.</figcaption>
      </figure>
    </section>
    <aside class="inscription"><span>FROM THE COLLECTION POLICY</span><blockquote>Nothing needs to be put right before it can be put on display.</blockquote></aside>`;
  }
  function floor() {
    return `<section class="wrap">${lead("VISITOR MAP","The Floor Plan","Begin anywhere. The museum keeps no record of the order in which things almost happened.")}<div class="wings">${wings.map(w => {
      const done = w.objects.filter(k => state.seen.includes(k)).length;
      return `<a class="wing-card ${w.tone}" href="#wing/${w.id}"><span class="eyebrow">GALLERY ${w.numeral}</span><span class="wing-glyph" aria-hidden="true">${w.numeral}</span><h2>${w.title}</h2><p>${w.subtitle}</p><span class="minor">${done} / 4 objects seen <span aria-hidden="true">→</span></span></a>`;
    }).join("")}</div><div class="bottom-actions">${button("exit","Visit the exit desk","secondary")}</div></section>`;
  }
  function cards(list) {
    return `<div class="objects">${list.map(k => `<article><a href="#object/${k}">${plaque(k)}<span class="eyebrow">${items[k].tag}</span><h2>${items[k].title} <span aria-hidden="true">→</span></h2></a></article>`).join("")}</div>`;
  }
  function gallery(w) {
    return `<section class="wrap"><a class="back" href="#floor">← Floor plan</a>${lead(`GALLERY ${w.numeral}`,w.title,w.subtitle)}${cards(w.objects)}<div class="bottom-actions">${button("floor","Return to the floor plan","secondary")}${button("exit","Go to the exit desk","secondary")}</div></section>`;
  }
  function detail(k) {
    const item = items[k], w = wingFor(k), ix = w.objects.indexOf(k), saved = state.collected.includes(k);
    if (!state.seen.includes(k)) { state.seen.push(k); persist(); }
    const previous = ix ? button(`object/${w.objects[ix-1]}`,"← Previous object","secondary") : "";
    const next = ix === w.objects.length - 1 ? button("floor","Return to the floor plan →","secondary") : button(`object/${w.objects[ix+1]}`,"Next object →","secondary");
    return `<section class="wrap"><a class="back" href="#wing/${w.id}">← ${w.title}</a><div class="detail"><header class="object-heading"><p class="eyebrow">OBJECT ${item.number} / ${item.tag}</p><h1 tabindex="-1">${item.title}</h1><p class="object-data">${item.material} &nbsp; / &nbsp; ${item.date}</p></header>${plaque(k,"full")}<div class="object-copy">${item.label.map(p=>`<p>${p}</p>`).join("")}<button class="button secondary" id="keep" type="button" aria-pressed="${saved}" data-item="${k}">${saved ? "In your cabinet ✓" : "Keep in my cabinet +"}</button><p class="minor" id="object-save-note">${temporary ? "Changes only last until you reload." : "You can take home the label, not the object."}</p></div></div><div class="object-nav">${previous}<span></span>${next}</div></section>`;
  }
  function cabinet() {
    const c = state.collected;
    const sub = temporary ? "Browser storage is unavailable. This cabinet lasts only until you reload." : "Your private shelf. Labels are saved in this browser, and never leave it unless you download them.";
    return `<section class="wrap">${lead("PERSONAL COLLECTION","Your Cabinet",sub)}${c.length ? cards(c) + `<div class="bottom-actions"><button class="button" id="export" type="button">Download labels</button>${button("floor","Find another object","secondary")}</div>` : `<div class="empty"><p>One empty shelf, dusted this morning.</p>${button("floor","Browse the galleries")}</div>`}</section>`;
  }
  function exit() {
    const n = state.seen.length;
    return `<section class="wrap exit">${lead("LOBBY / OUTGOING","The Exit Desk","The attendant has stamped your receipt instead of asking what you thought.")}<article class="receipt"><p class="eyebrow">MUSEUM OF ALMOSTS / ADMISSION RECEIPT</p><dl><div><dt>Objects considered</dt><dd>${n} / ${keys.length}</dd></div><div><dt>Labels taken home</dt><dd>${state.collected.length}</dd></div><div><dt>Objects missing</dt><dd>0</dd></div></dl><blockquote>${n === keys.length ? "You have seen everything that is here. We make no such claim about everything that isn't." : "The things you didn't get to are staying right where they were."}</blockquote><div class="receipt-seal" aria-hidden="true">THANK YOU<br>FOR ALMOST<br>STOPPING BY</div></article><div class="bottom-actions">${button("cabinet","See your cabinet")}${button("floor","Back to the museum","secondary")}</div></section>`;
  }
  function route(initial = false) {
    const [page, id] = location.hash.slice(1).split("/");
    const w = wings.find(x => x.id === id);
    const validItem = keys.includes(id);
    const views = {entrance, floor, cabinet, exit, wing: () => w ? gallery(w) : floor(), object: () => validItem ? detail(id) : floor()};
    const view = Object.hasOwn(views,page) ? views[page] : entrance;
    main.innerHTML = view();
    updateCount();
    floorLink.removeAttribute("aria-current");
    cabinetLink.removeAttribute("aria-current");
    if (page === "cabinet") cabinetLink.setAttribute("aria-current","page");
    if (["floor","wing","object"].includes(page)) floorLink.setAttribute("aria-current","location");
    const h = main.querySelector("h1");
    document.title = page && page !== "entrance" ? `${h.textContent} · Museum of Almosts` : "Museum of Almosts";
    if (!initial) {
      window.scrollTo(0,0);
      h.focus({preventScroll:true});
    }
  }
  document.addEventListener("click", e => {
    const skip = e.target.closest(".skip");
    if (skip) { e.preventDefault(); main.querySelector("h1").focus(); return; }
    const target = e.target.closest("button");
    if (!target) return;
    if (target.id === "keep") {
      const k = target.dataset.item;
      const had = state.collected.includes(k);
      state.collected = had ? state.collected.filter(x=>x!==k) : [...state.collected,k];
      persist(); updateCount();
      target.setAttribute("aria-pressed",String(!had));
      target.textContent = had ? "Keep in my cabinet +" : "In your cabinet ✓";
      if (temporary) document.querySelector("#object-save-note").textContent = "Changes only last until you reload.";
      announce(had ? "Label removed from your cabinet." : "Label added to your cabinet.");
    }
    if (target.id === "export" && state.collected.length) {
      const content = ["MUSEUM OF ALMOSTS", "Labels from your cabinet", "", ...state.collected.flatMap(k => {
        const item = items[k];
        return [`No. ${item.number} — ${item.title}`, `${item.material} / ${item.date}`, "", item.label.join("\n\n"), ""];
      })].join("\n");
      const url = URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
      const link = document.createElement("a");
      link.download = "museum-of-almosts-cabinet.txt";
      link.href = url; link.click();
      setTimeout(() => URL.revokeObjectURL(url),2000);
      announce("Cabinet labels downloaded.");
    }
  });
  window.addEventListener("hashchange", () => route());
  route(true);
})();
