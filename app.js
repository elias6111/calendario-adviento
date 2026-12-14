(() => {
  const C = CONTENIDO;
  const params = new URLSearchParams(location.search);
  // ?elias → modo vista previa: todo abierto y nada se guarda
  const MODO_ELIAS = params.has("elias");
  const CLAVE = "adviento-" + C.anio;
  const PRIMER_DIA = 11, ULTIMO_DIA = 24;
  const POSICIONES = ["primera", "segunda", "tercera", "cuarta"];

  const estado = cargar();
  function cargar() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; }
  }
  function guardar() {
    if (!MODO_ELIAS) localStorage.setItem(CLAVE, JSON.stringify(estado));
  }
  estado.abiertos ||= [];

  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Fechas ---------- */
  function hoy() { return new Date(); }
  function fechaDe(dia) { return new Date(C.anio, 11, dia, 0, 0, 0); }
  function disponible(dia) { return MODO_ELIAS || hoy() >= fechaDe(dia); }
  function diasHasta(dia) {
    const h = hoy(); const base = new Date(h.getFullYear(), h.getMonth(), h.getDate());
    return Math.round((fechaDe(dia) - base) / 86400000);
  }

  /* ---------- Portada ---------- */
  $("#nombre").textContent = C.nombre;
  $("#firma").textContent = C.firma;
  if (MODO_ELIAS) {
    const b = document.createElement("div");
    b.className = "modo-elias";
    b.textContent = "Vista previa: todo abierto, nada se guarda";
    document.body.appendChild(b);
  }

  function textoCuenta() {
    const n = diasHasta(ULTIMO_DIA);
    if (n > 14) return `Empieza el ${PRIMER_DIA} de diciembre`;
    if (n > 1) return `Faltan ${n} días para Nochebuena`;
    if (n === 1) return "Mañana es Nochebuena";
    if (n === 0) return "Hoy es Nochebuena. ¿Tienes el código?";
    return "Feliz Navidad";
  }

  const ICONOS = { carta: "✉️", digito: "🔢", lista: "❤️", pista: "🔍", linea: "📅", vale: "🎟️", canciones: "🎵", quiz: "❓", final: "🎁" };

  const COLORES = [0, 1, 2, 3, 2, 0, 3, 1, 3, 2, 1, 0, 1, 2];

  function pintarCalendario() {
    $("#cuenta").textContent = textoCuenta();
    const cont = $("#calendario");
    cont.innerHTML = "";
    for (let d = PRIMER_DIA; d <= ULTIMO_DIA; d++) {
      const info = C.dias[d];
      const b = document.createElement("button");
      const abierto = estado.abiertos.includes(d);
      const libre = disponible(d);
      b.className = `casilla c${COLORES[d - PRIMER_DIA]}` + (d === ULTIMO_DIA ? " grande" : "");
      b.classList.add(libre ? (abierto ? "abierta" : "disponible") : "bloqueada");
      b.dataset.dia = d;
      let etiqueta = "";
      if (!libre) etiqueta = "🔒";
      else if (!abierto) etiqueta = "¡Ábreme!";
      b.innerHTML = `<span class="numero">${d}</span>` +
        (abierto && info ? `<span class="icono">${ICONOS[info.tipo] || "⭐"}</span>` : "") +
        `<span class="estado">${etiqueta}</span>`;
      b.setAttribute("aria-label", `Día ${d}` + (libre ? (abierto ? ", abierto" : ", disponible") : ", todavía cerrado"));
      b.addEventListener("click", () => pulsar(d, b));
      cont.appendChild(b);
    }
  }

  function pulsar(d, boton) {
    if (!disponible(d)) {
      boton.classList.remove("temblor"); void boton.offsetWidth; boton.classList.add("temblor");
      const n = diasHasta(d);
      avisar(n === 1 ? "Esta casilla se abre mañana" : `Paciencia: faltan ${n} días`);
      return;
    }
    abrir(d);
  }

  /* ---------- Modal ---------- */
  const modal = $("#modal");
  let alCerrar = null;
  function abrir(d) {
    const info = C.dias[d];
    $("#tarjeta-dia").textContent = `${d} de diciembre`;
    const caja = $("#tarjeta-contenido");
    caja.innerHTML = "";
    alCerrar = null;
    (RENDER[info.tipo] || RENDER.texto)(info, caja, d);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".cerrar").focus();
    if (!estado.abiertos.includes(d) && info.tipo !== "final") {
      estado.abiertos.push(d); guardar();
    }
  }
  function cerrar() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (alCerrar) { alCerrar(); alCerrar = null; }
    pintarCalendario();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar]")) cerrar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) cerrar(); });

  let tAviso;
  function avisar(t) {
    const a = $("#aviso");
    a.textContent = t; a.classList.add("visible");
    clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("visible"), 2400);
  }

  const retraso = (i) => `style="animation-delay:${0.12 * i + 0.1}s"`;

  /* ---------- Tipos de casilla ---------- */
  const RENDER = {
    carta(info, caja) {
      caja.innerHTML = `<h2>${esc(info.titulo)}</h2>
        <div class="carta">${esc(info.texto)}<span class="firma-carta">${esc(C.firma)}</span></div>`;
    },

    lista(info, caja) {
      caja.innerHTML = `<h2>${esc(info.titulo)}</h2>
        <ol class="razones">${info.items.map((t, i) => `<li ${retraso(i)}>${esc(t)}</li>`).join("")}</ol>
        ${info.pie ? `<p class="nota">${esc(info.pie)}</p>` : ""}`;
    },

    pista(info, caja) {
      caja.innerHTML = `<h2>${esc(info.titulo)}</h2><div class="pista">${esc(info.texto)}</div>
        <p class="nota">Tu regalo llega el 6 de enero. Ve atando cabos.</p>`;
    },

    linea(info, caja) {
      const fotos = info.hitos.filter((h) => h.foto).slice(0, 3);
      caja.innerHTML = `<h2>${esc(info.titulo)}</h2>
        <div class="linea-aviso">
          <div class="mini-polaroids" aria-hidden="true">${fotos.map((h) =>
            `<span style="background-image:url('${esc(h.foto)}')"></span>`).join("") || "<span></span><span></span><span></span>"}</div>
          <p>${esc(info.intro || "")}</p>
          <a class="boton" href="historia.html${MODO_ELIAS ? "?elias" : ""}">Ver nuestra línea del tiempo</a>
        </div>`;
    },

    vale(info, caja) {
      caja.innerHTML = `<h2>${esc(info.titulo)}</h2>
        <div class="vale">
          <div class="sello">Vale</div>
          <p><strong>${esc(info.texto)}</strong></p>
          ${info.condiciones ? `<p class="condiciones">${esc(info.condiciones)}</p>` : ""}
          <p class="titular">Para ${esc(C.nombre)} · de ${esc(C.firma)}</p>
        </div>
        <p class="nota">Haz una captura de pantalla y enséñamela cuando quieras canjearlo.</p>`;
    },

    canciones(info, caja) {
      caja.innerHTML = `<h2>${esc(info.titulo)}</h2>
        <ul class="canciones">${info.canciones.map((c, i) => `<li ${retraso(i)}>
          <div class="disco" aria-hidden="true"></div>
          <div><h3>${esc(c.titulo)}</h3><p class="artista">${esc(c.artista)}</p>
          <p class="porque">${esc(c.porque)}</p>
          ${c.enlace ? `<a href="${esc(c.enlace)}" target="_blank" rel="noopener">Escuchar ▸</a>` : ""}</div></li>`).join("")}</ul>`;
    },

    digito(info, caja, d) {
      const pos = info.posicion;
      const valor = C.codigo[pos - 1];
      const visto = (estado.vistos || []).includes(d);
      const cabecera = `<h2>Una pieza del código</h2>`;

      if (info.unaVez && visto && !MODO_ELIAS) {
        caja.innerHTML = `${cabecera}<div class="digito-caja">
          <div class="oculto-digito">🙈</div>
          <p>Este número ya te lo enseñé y solo se podía ver una vez.</p>
          <p class="nota">Espero que lo apuntaras. Era la <span class="posicion">${POSICIONES[pos - 1]}</span> cifra del código.</p></div>`;
        return;
      }

      const mostrar = () => {
        caja.innerHTML = `${cabecera}<div class="digito-caja">
          <p>${esc(info.texto)}</p>
          <div class="digito">${esc(valor)}</div>
          <p>Es la <span class="posicion">${POSICIONES[pos - 1]}</span> cifra del código del día 24.</p>
          ${info.unaVez ? `<p class="nota">Cuando cierres esta tarjeta, el número desaparecerá.</p>` : ""}</div>`;
        if (info.unaVez) {
          estado.vistos ||= [];
          if (!estado.vistos.includes(d)) { estado.vistos.push(d); guardar(); }
        }
      };

      if (info.unaVez && !MODO_ELIAS) {
        caja.innerHTML = `${cabecera}<div class="digito-caja">
          <div class="oculto-digito">🤫</div>
          <p>${esc(info.texto)}</p>
          <p><strong>Ten papel y boli a mano antes de seguir.</strong></p>
          <button class="boton">Estoy lista, enséñamelo</button></div>`;
        caja.querySelector("button").addEventListener("click", mostrar);
      } else {
        mostrar();
      }
    },

    quiz(info, caja) {
      const valor = C.codigo[info.posicion - 1];
      const total = info.preguntas.length;

      const ganado = () => {
        caja.innerHTML = `<h2>¡Lo sabes todo!</h2><div class="digito-caja">
          <p>Te has ganado la última pieza del código.</p>
          <div class="digito">${esc(valor)}</div>
          <p>Es la <span class="posicion">${POSICIONES[info.posicion - 1]}</span> cifra. Mañana ya puedes abrir la casilla 24.</p></div>`;
      };
      if (estado.quizHecho && !MODO_ELIAS) return ganado();

      const portada = () => {
        caja.innerHTML = `<h2>${esc(info.titulo)}</h2><p>${esc(info.intro)}</p>
          <p class="nota">${total} preguntas. Si fallas, vuelves a intentarlo.</p>
          <button class="boton">Empezar</button>`;
        caja.querySelector("button").addEventListener("click", () => pregunta(0));
      };

      const pregunta = (i) => {
        const p = info.preguntas[i];
        caja.innerHTML = `<div class="quiz-progreso">${info.preguntas.map((_, j) =>
            `<span class="${j < i ? "hecha" : j === i ? "actual" : ""}"></span>`).join("")}</div>
          <p class="tarjeta-dia" style="color:var(--verde)">Pregunta ${i + 1} de ${total}</p>
          <p class="quiz-pregunta">${esc(p.pregunta)}</p>
          <div class="opciones">${p.opciones.map((o, k) => `<button class="opcion" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <p class="quiz-mensaje" aria-live="polite"></p>`;
        let bloqueado = false;
        caja.querySelectorAll(".opcion").forEach((b) => b.addEventListener("click", () => {
          if (bloqueado) return;
          const msg = caja.querySelector(".quiz-mensaje");
          if (Number(b.dataset.k) === p.correcta) {
            bloqueado = true;
            b.classList.add("bien");
            msg.style.color = "var(--verde)"; msg.textContent = "¡Correcto!";
            setTimeout(() => {
              if (i + 1 < total) pregunta(i + 1);
              else { estado.quizHecho = true; guardar(); ganado(); }
            }, 800);
          } else {
            b.classList.remove("mal"); void b.offsetWidth; b.classList.add("mal");
            msg.style.color = "var(--rojo)";
            msg.textContent = ["¡Uy! Prueba otra vez", "Nop… piénsalo mejor", "Casi. Inténtalo de nuevo"][Math.floor(Math.random() * 3)];
          }
        }));
      };
      portada();
    },

    final(info, caja) {
      const correcto = C.codigo.join("");
      const premio = () => {
        caja.innerHTML = `<div class="final"><h2>${esc(info.titulo)}</h2>
          <div class="carta">${esc(info.texto)}<span class="firma-carta">${esc(C.firma)}</span></div></div>`;
        if (!estado.abiertos.includes(24)) { estado.abiertos.push(24); }
        estado.abierto24 = true; guardar();
        confeti();
      };
      if (estado.abierto24 && !MODO_ELIAS) return premio();

      let entrada = "";
      caja.innerHTML = `<div class="candado"><h2>La última casilla</h2>
        <p>Está cerrada con un código de 4 cifras. Ya tienes todas las piezas: ponlas en orden.</p>
        <div class="casillas-codigo">${"<span></span>".repeat(4)}</div>
        <div class="teclado">${[1,2,3,4,5,6,7,8,9].map((n) => `<button data-n="${n}">${n}</button>`).join("")}
          <button class="borrar" data-borrar aria-label="Borrar">⌫</button><button data-n="0">0</button><span></span></div>
        <p class="quiz-mensaje" aria-live="polite"></p></div>`;
      const huecos = caja.querySelectorAll(".casillas-codigo span");
      const fila = caja.querySelector(".casillas-codigo");
      const msg = caja.querySelector(".quiz-mensaje");
      const pintar = () => huecos.forEach((h, i) => {
        h.textContent = entrada[i] || ""; h.classList.toggle("lleno", !!entrada[i]);
      });
      const pulsarTecla = (t) => {
        msg.textContent = "";
        if (t === "borrar") entrada = entrada.slice(0, -1);
        else if (entrada.length < 4) entrada += t;
        pintar();
        if (entrada.length === 4) {
          if (entrada === correcto) setTimeout(premio, 350);
          else {
            fila.classList.remove("error"); void fila.offsetWidth; fila.classList.add("error");
            msg.style.color = "var(--rojo)"; msg.textContent = "Ese no es. Revisa el orden de las cifras.";
            setTimeout(() => { entrada = ""; pintar(); fila.classList.remove("error"); }, 900);
          }
        }
      };
      caja.querySelector(".teclado").addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        pulsarTecla(b.hasAttribute("data-borrar") ? "borrar" : b.dataset.n);
      });
      const teclas = (e) => {
        if (/^[0-9]$/.test(e.key)) pulsarTecla(e.key);
        else if (e.key === "Backspace") pulsarTecla("borrar");
      };
      document.addEventListener("keydown", teclas);
      alCerrar = () => document.removeEventListener("keydown", teclas);
    },

    texto(info, caja) {
      caja.innerHTML = `<h2>${esc(info.titulo || "")}</h2><p>${esc(info.texto || "")}</p>`;
    }
  };

  /* ---------- Nieve y confeti ---------- */
  const lienzo = $("#nieve");
  const ctx = lienzo.getContext("2d");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let copos = [], piezas = [];
  function ajustar() {
    lienzo.width = innerWidth * devicePixelRatio;
    lienzo.height = innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const n = Math.min(120, Math.floor(innerWidth / 9));
    copos = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.2 + .6, v: Math.random() * .6 + .25, d: Math.random() * Math.PI * 2
    }));
  }
  function confeti() {
    if (quieto) return;
    const colores = ["#b8323a", "#2f6b4f", "#d9a441", "#fbf4e6"];
    for (let i = 0; i < 160; i++) piezas.push({
      x: innerWidth / 2, y: innerHeight / 2,
      vx: (Math.random() - .5) * 14, vy: Math.random() * -14 - 4,
      r: Math.random() * 6 + 4, c: colores[i % 4], g: Math.random() * Math.PI, vida: 220
    });
  }
  function bucle() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    for (const c of copos) {
      c.y += c.v; c.d += .01; c.x += Math.sin(c.d) * .3;
      if (c.y > innerHeight + 5) { c.y = -5; c.x = Math.random() * innerWidth; }
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
    }
    piezas = piezas.filter((p) => p.vida-- > 0);
    for (const p of piezas) {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.g += .15;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.g);
      ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
    }
    requestAnimationFrame(bucle);
  }
  // el confeti se dibuja sobre la tarjeta
  const subirLienzo = new MutationObserver(() => { lienzo.style.zIndex = modal.hidden ? 0 : 15; });
  subirLienzo.observe(modal, { attributes: true, attributeFilter: ["hidden"] });

  addEventListener("resize", ajustar);
  ajustar();
  if (!quieto) bucle();

  pintarCalendario();
  // si la página se queda abierta a medianoche, se actualiza sola
  setInterval(pintarCalendario, 60000);
})();
