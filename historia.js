(() => {
  const C = CONTENIDO;
  const info = C.dias[15];
  const MODO_ELIAS = new URLSearchParams(location.search).has("elias");
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  if (MODO_ELIAS) $("#volver").href = "index.html?elias";

  const escenario = $("#escenario");
  const tira = $("#tira");

  /* ---------- Montar la línea ---------- */
  const hitos = info.hitos || [];
  const n = hitos.length;
  tira.style.gridTemplateColumns = `auto repeat(${n + 1}, var(--col)) auto`;

  const foto = (h) => h.foto
    ? `<button class="foto" data-foto="${esc(h.foto)}" data-pie="${esc(h.titulo || h.fecha)}" aria-label="Ver foto en grande">
         <img src="${esc(h.foto)}" alt="${esc(h.titulo || "")}" loading="lazy"></button>`
    : `<div class="foto"><div class="hueco">📷</div></div>`;

  const nota = (h) => `<div class="nota">${h.titulo ? `<h3>${esc(h.titulo)}</h3>` : ""}<p>${esc(h.texto || "")}</p></div>`;

  let html = `<div class="titulo-tira">
      <p class="antetitulo">Línea del tiempo</p>
      <h1>${esc(info.titulo || "Nuestra historia")}</h1>
      ${info.frase ? `<p>${esc(info.frase)}</p>` : ""}
      <p class="firma-tira">${esc(C.firma)} &amp; ${esc(C.nombre)}</p>
    </div>
    <div class="via" style="grid-column: 2 / ${n + 3}"></div>`;

  hitos.forEach((h, i) => {
    const arriba = i % 2 === 0;
    const col = `grid-column: ${i + 2} / span 2`;
    const fecha = `<span class="fecha">${esc(h.fecha)}</span>`;
    html += arriba
      ? `<div class="hito arriba oculto k${i % 4}" style="${col}">
          <div class="mitad sup">${fecha}${nota(h)}${foto(h)}<span class="tallo"></span></div>
          <div class="mitad inf"><span class="punto"></span></div></div>`
      : `<div class="hito abajo oculto k${i % 4}" style="${col}">
          <div class="mitad sup">${fecha}</div>
          <div class="mitad inf"><span class="punto"></span><span class="tallo"></span>${foto(h)}${nota(h)}</div></div>`;
  });

  html += `<div class="fin-tira" style="grid-column: ${n + 3}"><span class="corazon">♥</span>continuará…</div>`;
  tira.innerHTML = html;

  // Inclinación alternada de las polaroids
  tira.querySelectorAll(".foto").forEach((f, i) => f.style.setProperty("--giro", i % 2 ? "2.5deg" : "-2.5deg"));

  // Foto que no existe → hueco con el nombre del archivo (para saber cuál falta)
  tira.querySelectorAll(".foto img").forEach((img) => img.addEventListener("error", () => {
    const b = img.parentElement;
    const div = document.createElement("div");
    div.className = "foto";
    div.style.cssText = b.style.cssText;
    div.innerHTML = `<div class="hueco">📷<br>${MODO_ELIAS ? esc(b.dataset.foto) : ""}</div>`;
    b.replaceWith(div);
  }));

  /* ---------- Aparecer al deslizar ---------- */
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const todos = tira.querySelectorAll(".hito");
  const revelar = () => {
    const limite = innerWidth * 0.92;
    todos.forEach((h) => { if (h.getBoundingClientRect().left < limite) h.classList.remove("oculto"); });
  };
  if (quieto) todos.forEach((h) => h.classList.remove("oculto"));
  else {
    todos.forEach((h, i) => { h.style.transitionDelay = `${Math.min(i, 3) * 0.08}s`; });
    escenario.addEventListener("scroll", revelar, { passive: true });
    addEventListener("resize", revelar);
    requestAnimationFrame(() => requestAnimationFrame(revelar));
  }

  /* ---------- Rueda del ratón → desplazamiento horizontal ---------- */
  escenario.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (escenario.scrollWidth > escenario.clientWidth) {
      escenario.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  const desliza = $("#desliza");
  const revisarDesliza = () => {
    const sobra = escenario.scrollWidth - escenario.clientWidth;
    desliza.classList.toggle("fuera", sobra < 4 || escenario.scrollLeft > 60);
  };
  escenario.addEventListener("scroll", revisarDesliza, { passive: true });
  addEventListener("resize", revisarDesliza);
  setTimeout(revisarDesliza, 50);

  /* ---------- Visor de fotos ---------- */
  const visor = $("#visor");
  tira.addEventListener("click", (e) => {
    const b = e.target.closest("button.foto");
    if (!b) return;
    $("#visor-img").src = b.dataset.foto;
    $("#visor-pie").textContent = b.dataset.pie;
    visor.hidden = false;
  });
  visor.addEventListener("click", () => { visor.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") visor.hidden = true; });

  nieve();

  /* ---------- Nieve ---------- */
  function nieve() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lienzo = $("#nieve");
    const ctx = lienzo.getContext("2d");
    let copos = [];
    const ajustar = () => {
      lienzo.width = innerWidth * devicePixelRatio;
      lienzo.height = innerHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      copos = Array.from({ length: Math.min(90, Math.floor(innerWidth / 12)) }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        r: Math.random() * 2 + .5, v: Math.random() * .5 + .2, d: Math.random() * Math.PI * 2
      }));
    };
    const bucle = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = "rgba(255,255,255,.7)";
      for (const c of copos) {
        c.y += c.v; c.d += .01; c.x += Math.sin(c.d) * .3;
        if (c.y > innerHeight + 5) { c.y = -5; c.x = Math.random() * innerWidth; }
        ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(bucle);
    };
    addEventListener("resize", ajustar);
    ajustar(); bucle();
  }
})();
