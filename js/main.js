/* ==========================================================================
   Dra. Lis Lopes | Estética Avançada — Interações & Movimento
   - WhatsApp contextual (pronto para ativar preenchendo whatsappDigits)
   - Mapa de Cuidados (5 abas) + Quiz guiado em 3 passos
   - Catálogo filtrável dos 10 procedimentos
   - Mapa Facial clicável (10 áreas)
   - Slider Antes/Depois ilustrativo (mouse, touch, teclado + tom de pele)
   - FAQ acordeão, menu mobile, Lenis + GSAP (com prefers-reduced-motion)
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.CLINIC_CONFIG || {};
  const OBJECTIVES = window.CARE_OBJECTIVES || [];
  const PROCEDURES = window.PROCEDURES || [];
  const FACE_AREAS = window.FACE_AREAS || [];
  const RITUAL_STEPS = window.RITUAL_STEPS || [];
  const FAQS = window.FAQS || [];

  const isReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ---- Toast ---- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ---- WhatsApp Contextual & Modal ---- */
  function buildWhatsAppMessage(topic) {
    if (!topic) {
      return "Olá! Vim pelo site da Dra. Lis Lopes e gostaria de agendar uma avaliação.";
    }
    if (topic.startsWith("Olá!")) return topic;
    return `Olá! Vim pelo site da Dra. Lis Lopes e gostaria de agendar uma avaliação sobre: ${topic}.`;
  }

  function openWhatsAppFlow(topicOrMessage) {
    const message = buildWhatsAppMessage(topicOrMessage);
    const digits = (CFG.whatsappDigits || "").replace(/\D/g, "");
    if (digits.length >= 10) {
      const url = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const modal = document.getElementById("waModal");
    const textarea = document.getElementById("waModalMsg");
    if (!modal || !textarea) {
      copyText(message, "Mensagem pronta copiada!");
      return;
    }
    textarea.value = message;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    textarea.focus();
  }

  function closeWhatsAppModal() {
    const modal = document.getElementById("waModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg || "Mensagem copiada."),
        () => fallbackCopy(text, okMsg)
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    tmp.style.position = "fixed";
    tmp.style.opacity = "0";
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand("copy");
      showToast(okMsg || "Mensagem copiada.");
    } catch {
      showToast("Selecione e copie o texto da mensagem.");
    }
    document.body.removeChild(tmp);
  }

  function initGlobalDelegation() {
    document.addEventListener("click", (e) => {
      const waBtn = e.target.closest("[data-wa]");
      if (waBtn) {
        e.preventDefault();
        openWhatsAppFlow(waBtn.dataset.wa || "");
        return;
      }
      if (e.target.closest("[data-modal-close]") || e.target.id === "waModal") {
        closeWhatsAppModal();
        return;
      }
      if (e.target.closest("#waCopyBtn")) {
        const textarea = document.getElementById("waModalMsg");
        if (textarea) copyText(textarea.value, "Mensagem pronta copiada!");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeWhatsAppModal();
        closeDrawer();
      }
    });
  }

  /* ---- Header scroll & Menu Mobile ---- */
  function initHeader() {
    const header = document.getElementById("siteHeader");
    if (header && !header.classList.contains("solid")) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 36);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const openBtn = document.getElementById("menuOpen");
    const closeBtn = document.getElementById("menuClose");
    const drawer = document.getElementById("mobileDrawer");
    if (openBtn && drawer) {
      openBtn.addEventListener("click", () => {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      });
    }
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (drawer) {
      drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    }
  }

  function closeDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("menuOpen");
    if (!drawer || !drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  /* ---- Mapa de Cuidados (5 abas) ---- */
  function initObjectives() {
    const tabsWrap = document.getElementById("objTabs");
    const panel = document.getElementById("objContent");
    if (!tabsWrap || !panel || !OBJECTIVES.length) return;

    function renderObjective(idx) {
      const obj = OBJECTIVES[idx];
      tabsWrap.querySelectorAll(".obj-tab").forEach((btn, i) => {
        btn.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
      panel.innerHTML = `
        <span class="kicker">${esc(obj.eyebrow)}</span>
        <h3>${esc(obj.label)}</h3>
        <p class="prose">${esc(obj.summary)}</p>
        <div class="obj-observe">
          <strong>Na avaliação observamos:</strong> ${esc(obj.observe)}
        </div>
        <div>
          <span style="font-size:0.75rem;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:var(--bronze);">Caminhos possíveis (definidos na consulta)</span>
          <div class="obj-paths">
            ${obj.paths.map((p) => `<span class="path-chip">${esc(p)}</span>`).join("")}
          </div>
        </div>
        <div style="margin-top:1.75rem;">
          <button type="button" class="btn btn-dark" data-wa="${esc(obj.msg)}" data-cinematic-proximity="magnetic"><span data-proximity-visual>Conversar sobre esse objetivo</span></button>
        </div>
      `;
    }

    tabsWrap.innerHTML = OBJECTIVES.map(
      (obj, i) =>
        `<button type="button" role="tab" class="obj-tab" aria-selected="${i === 0 ? "true" : "false"}" data-idx="${i}">${esc(obj.label)}</button>`
    ).join("");

    tabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".obj-tab");
      if (btn) renderObjective(Number(btn.dataset.idx));
    });

    renderObjective(0);
  }

  /* ---- Quiz guiado em 3 passos ---- */
  function initQuiz() {
    const box = document.getElementById("quizBox");
    if (!box) return;

    const steps = [
      {
        title: "O que mais te incomoda hoje?",
        desc: "Passo 1 de 3 · Escolha o que mais combina com o seu momento.",
        options: [
          { label: "Linhas de expressão ou olhar cansado", value: "expressão" },
          { label: "Contorno facial, lábios ou queixo", value: "contorno" },
          { label: "Flacidez ou perda de firmeza", value: "firmeza" },
          { label: "Textura, poros ou viço da pele", value: "viço" },
          { label: "Corpo, pós-operatório ou vasinhos", value: "corpo" }
        ]
      },
      {
        title: "Qual ritmo de cuidado você prefere?",
        desc: "Passo 2 de 3 · Não existe resposta certa — respeitamos o seu tempo.",
        options: [
          { label: "Mudança sutil, quase imperceptível", value: "sutil e progressiva" },
          { label: "Planejamento em etapas ao longo dos meses", value: "em etapas" },
          { label: "Quero primeiro entender todas as opções", value: "exploratória" }
        ]
      },
      {
        title: "Você já realizou estética injetável?",
        desc: "Passo 3 de 3 · Isso ajuda a tornar nossa primeira conversa ainda melhor.",
        options: [
          { label: "Será minha primeira experiência", value: "primeira vez" },
          { label: "Sim, busco manutenção natural", value: "manutenção" },
          { label: "Prefiro conversar na avaliação", value: "prefiro explicar na consulta" }
        ]
      }
    ];

    const recommendations = {
      expressão: "Conversar sobre suavidade de expressão (toxina botulínica e cuidado de pele).",
      contorno: "Avaliar proporções de frente e perfil (lábios, mento ou harmonização facial).",
      firmeza: "Planejar estímulo gradual de colágeno (bioestimuladores ou fios de PDO).",
      viço: "Investigar renovação e luminosidade da pele (microagulhamento e rotina de cuidado).",
      corpo: "Analisar objetivos corporais (harmonização glútea, protocolos corporais, pós-operatório ou vasinhos)."
    };

    let current = 0;
    const answers = [];

    function render() {
      const bar = [0, 1, 2]
        .map((i) => `<span class="${i <= current ? "active" : ""}"></span>`)
        .join("");

      if (current < steps.length) {
        const st = steps[current];
        box.innerHTML = `
          <div class="quiz-progress" aria-hidden="true">${bar}</div>
          <p class="quiz-title">${esc(st.title)}</p>
          <p class="quiz-desc">${esc(st.desc)}</p>
          <div class="quiz-options">
            ${st.options
              .map(
                (o) =>
                  `<button type="button" class="quiz-opt" data-val="${esc(o.value)}"><span>${esc(o.label)}</span><span aria-hidden="true">→</span></button>`
              )
              .join("")}
          </div>
          ${current > 0 ? `<button type="button" class="text-link" id="quizBack" style="margin-top:1rem;background:none;border-top:0;border-left:0;border-right:0;padding-left:0;">← Voltar</button>` : ""}
        `;
        box.querySelectorAll(".quiz-opt").forEach((b) =>
          b.addEventListener("click", () => {
            answers[current] = b.dataset.val;
            current += 1;
            render();
          })
        );
        const back = box.querySelector("#quizBack");
        if (back) {
          back.addEventListener("click", () => {
            current -= 1;
            render();
          });
        }
        return;
      }

      const [focus, pace, exp] = answers;
      const rec = recommendations[focus] || recommendations.expressão;
      const msg = `Olá! Fiz o guia no site da Dra. Lis Lopes. Meu foco é ${focus}, prefiro uma abordagem ${pace} e sobre experiência: ${exp}. Gostaria de agendar uma avaliação.`;
      box.innerHTML = `
        <div class="quiz-progress" aria-hidden="true"><span class="active"></span><span class="active"></span><span class="active"></span></div>
        <p class="quiz-title">Seu ponto de partida</p>
        <p class="quiz-desc">Recomendação educativa inicial — a conduta final é sempre definida em avaliação.</p>
        <div class="quiz-result-box">
          <strong style="color:var(--champagne);display:block;margin-bottom:0.35rem;">Sugestão de conversa:</strong>
          ${esc(rec)}
        </div>
        <div class="quiz-actions">
          <button type="button" class="btn btn-gold" data-wa="${esc(msg)}" data-cinematic-proximity="magnetic"><span data-proximity-visual>Enviar no WhatsApp</span></button>
          <button type="button" class="text-link" id="quizReset" style="background:none;border-top:0;border-left:0;border-right:0;padding-left:0;">Refazer guia</button>
        </div>
      `;
      box.querySelector("#quizReset").addEventListener("click", () => {
        current = 0;
        answers.length = 0;
        render();
      });
    }

    render();
  }

  /* ---- Procedimentos (10 páginas dedicadas) ---- */
  function initProcedures() {
    const list = document.getElementById("procList");
    const filters = document.getElementById("procFilters");
    const previewFrame = document.getElementById("procPreviewFrame");
    const previewImg = document.getElementById("procPreviewImg");
    const previewLabel = document.getElementById("procPreviewLabel");
    const previewCaption = document.getElementById("procPreviewCaption");
    if (!list || !PROCEDURES.length) return;

    let currentImg = previewImg ? previewImg.getAttribute("src") : "";
    let swapTimer = null;

    function updatePreview(p) {
      if (!previewFrame || !previewImg || !p) return;
      if (previewLabel) {
        previewLabel.innerHTML = `<span>${esc(p.categoryLabel)} · ${esc(p.number)}</span><strong>${esc(p.name)}</strong>`;
      }
      if (previewCaption) {
        previewCaption.textContent = p.shortDesc;
      }
      if (p.image && p.image !== currentImg) {
        currentImg = p.image;
        clearTimeout(swapTimer);
        if (isReducedMotion()) {
          previewImg.src = p.image;
          previewImg.alt = `${p.name} — Dra. Lis Lopes`;
          return;
        }
        previewFrame.classList.add("is-swapping");
        swapTimer = setTimeout(() => {
          previewImg.src = p.image;
          previewImg.alt = `${p.name} — Dra. Lis Lopes`;
          requestAnimationFrame(() => previewFrame.classList.remove("is-swapping"));
        }, 180);
      }
    }

    function render(filter) {
      const items =
        filter === "all"
          ? PROCEDURES
          : PROCEDURES.filter((p) => p.category === filter);
      list.innerHTML = items
        .map(
          (p) => `
          <a class="proc-row" href="procedimentos/${esc(p.slug)}.html" data-slug="${esc(p.slug)}">
            <span class="proc-num">${esc(p.number)}</span>
            <div class="proc-info">
              <h3>${esc(p.name)}</h3>
              <p>${esc(p.shortDesc)}</p>
            </div>
            <div class="proc-meta">
              <span class="proc-tag">${esc(p.categoryLabel)}</span>
              <span class="proc-arrow" aria-hidden="true">↗</span>
            </div>
          </a>
        `
        )
        .join("");

      list.querySelectorAll(".proc-row").forEach((row) => {
        const proc = PROCEDURES.find((x) => x.slug === row.dataset.slug);
        if (!proc) return;
        const activate = () => {
          list.querySelectorAll(".proc-row").forEach((r) => r.classList.remove("active-preview"));
          row.classList.add("active-preview");
          updatePreview(proc);
        };
        row.addEventListener("pointerenter", activate);
        row.addEventListener("focus", activate);
      });
    }

    if (filters) {
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest(".proc-filter");
        if (!btn) return;
        filters.querySelectorAll(".proc-filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render(btn.dataset.filter);
      });
    }

    render("all");
  }

  /* ---- Mapa Facial 3D Interativo (10 Áreas sobre retrato editorial) ---- */
  function initFaceMap() {
    const stage = document.getElementById("faceStage");
    const pinsLayer = document.getElementById("facePins");
    const detail = document.getElementById("faceDetail");
    const chips = document.getElementById("faceChips");
    const focusRing = document.getElementById("faceFocusRing");
    const thirdsWrap = document.getElementById("faceThirds");
    const toggleGuides = document.getElementById("toggleGuides");
    const toggle3d = document.getElementById("toggle3d");
    const badgeText = document.getElementById("viewingBadgeText");
    const badgeNum = document.getElementById("viewingBadgeNum");
    if (!stage || !pinsLayer || !detail || !FACE_AREAS.length) return;

    let currentIdx = 7; // Começa nos Lábios
    let activeThird = "all";

    function applyThirdFilter(third) {
      activeThird = third;
      if (thirdsWrap) {
        thirdsWrap.querySelectorAll(".third-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.third === third);
        });
      }
      pinsLayer.querySelectorAll(".face-pin").forEach((pin) => {
        const area = FACE_AREAS.find((a) => a.id === Number(pin.dataset.id));
        const dimmed = third !== "all" && area && area.third !== third;
        pin.classList.toggle("dimmed", dimmed);
      });
      if (chips) {
        chips.querySelectorAll(".facemap-chip").forEach((c) => {
          const area = FACE_AREAS.find((a) => a.id === Number(c.dataset.id));
          const dimmed = third !== "all" && area && area.third !== third;
          c.classList.toggle("dimmed", dimmed);
        });
      }
      if (third !== "all" && FACE_AREAS[currentIdx].third !== third) {
        const firstIdx = FACE_AREAS.findIndex((a) => a.third === third);
        if (firstIdx >= 0) selectArea(firstIdx);
      }
    }

    function updateFocusRing(area) {
      if (!focusRing) return;
      const cx = (area.x / 100) * 431;
      const cy = (area.y / 100) * 514;
      focusRing.setAttribute("cx", cx.toFixed(1));
      focusRing.setAttribute("cy", cy.toFixed(1));
    }

    function selectArea(idx) {
      currentIdx = (idx + FACE_AREAS.length) % FACE_AREAS.length;
      const area = FACE_AREAS[currentIdx];

      pinsLayer.querySelectorAll(".face-pin").forEach((pin) => {
        pin.classList.toggle("active", Number(pin.dataset.id) === area.id);
      });
      if (chips) {
        chips.querySelectorAll(".facemap-chip").forEach((c) => {
          c.classList.toggle("active", Number(c.dataset.id) === area.id);
        });
      }
      updateFocusRing(area);
      if (badgeText) badgeText.textContent = area.name;
      if (badgeNum) badgeNum.textContent = `${String(area.id).padStart(2, "0")}/${String(FACE_AREAS.length).padStart(2, "0")}`;

      const msg = `Olá! Vim pelo site da Dra. Lis Lopes e gostaria de conversar sobre a área: ${area.name} (item ${area.id} do mapa facial — ${area.thirdLabel}).`;
      const linksHtml = (area.links || [])
        .map(
          (l) =>
            `<a class="facemap-proc-link" href="procedimentos/${esc(l.slug)}.html">${esc(l.label)} <span aria-hidden="true">↗</span></a>`
        )
        .join("");

      detail.innerHTML = `
        <div class="facemap-detail-top">
          <div class="facemap-num-badge">${String(area.id).padStart(2, "0")}</div>
          <span class="facemap-third-tag">${esc(area.thirdLabel)}</span>
        </div>
        <h3 style="color:var(--ivory);margin-bottom:0.55rem;">${esc(area.name)}</h3>
        <p style="font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--champagne);margin-bottom:0.85rem;">${esc(area.focus || "")}</p>
        <p style="color:#E5DCCC;margin-bottom:0.4rem;">${esc(area.note)}</p>
        <span style="display:block;font-size:0.72rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--muted-dark);margin-top:1.1rem;">Procedimentos estudados na consulta</span>
        <div class="facemap-proc-links">${linksHtml}</div>
        <div class="facemap-detail-actions">
          <button type="button" class="btn btn-gold" data-wa="${esc(msg)}" data-cinematic-proximity="magnetic"><span data-proximity-visual>Conversar sobre essa área</span></button>
          <div class="facemap-step-nav" aria-label="Navegar entre áreas">
            <button type="button" class="step-circle" id="facePrev" aria-label="Área anterior">←</button>
            <button type="button" class="step-circle" id="faceNext" aria-label="Próxima área">→</button>
          </div>
        </div>
      `;

      detail.querySelector("#facePrev").addEventListener("click", () => selectArea(currentIdx - 1));
      detail.querySelector("#faceNext").addEventListener("click", () => selectArea(currentIdx + 1));
    }

    FACE_AREAS.forEach((area, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "face-pin";
      btn.dataset.id = String(area.id);
      btn.style.left = `${area.x}%`;
      btn.style.top = `${area.y}%`;
      btn.textContent = String(area.id);
      btn.setAttribute("aria-label", `Área ${area.id}: ${area.name}`);
      btn.addEventListener("click", () => selectArea(idx));
      pinsLayer.appendChild(btn);
    });

    if (chips) {
      chips.innerHTML = FACE_AREAS.map(
        (area) =>
          `<button type="button" class="facemap-chip" data-id="${area.id}">${area.id}. ${esc(area.name)}</button>`
      ).join("");
      chips.addEventListener("click", (e) => {
        const btn = e.target.closest(".facemap-chip");
        if (!btn) return;
        const foundIdx = FACE_AREAS.findIndex((a) => a.id === Number(btn.dataset.id));
        if (foundIdx >= 0) selectArea(foundIdx);
      });
    }

    if (thirdsWrap) {
      thirdsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".third-btn");
        if (btn) applyThirdFilter(btn.dataset.third);
      });
    }

    if (toggleGuides) {
      toggleGuides.addEventListener("click", () => {
        const next = toggleGuides.getAttribute("aria-pressed") !== "true";
        toggleGuides.setAttribute("aria-pressed", String(next));
        stage.classList.toggle("hide-guides", !next);
      });
    }

    if (toggle3d) {
      toggle3d.addEventListener("click", () => {
        const next = toggle3d.getAttribute("aria-pressed") !== "true";
        toggle3d.setAttribute("aria-pressed", String(next));
        stage.classList.toggle("mode-3d", next);
        if (!next) stage.style.transform = "";
      });
    }

    // Inclinação 3D suave no palco facial acompanhando o cursor
    if (!isReducedMotion() && window.matchMedia("(pointer: fine)").matches) {
      stage.addEventListener("pointermove", (e) => {
        if (!stage.classList.contains("mode-3d")) return;
        const rect = stage.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = -py * 13;
        const ry = px * 15;
        stage.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      stage.addEventListener("pointerleave", () => {
        stage.style.transform = "";
      });
    }

    selectArea(currentIdx);
  }

  /* ---- Slider Antes/Depois Ilustrativo ---- */
  function initBeforeAfter() {
    const frame = document.getElementById("baFrame");
    const range = document.getElementById("baRange");
    if (!frame || !range) return;

    function setPos(val) {
      const clamped = Math.max(4, Math.min(96, Number(val)));
      frame.style.setProperty("--pos", `${clamped}%`);
      range.value = String(clamped);
    }

    range.addEventListener("input", () => setPos(range.value));

    frame.addEventListener("pointerdown", (e) => {
      const rect = frame.getBoundingClientRect();
      const move = (ev) => {
        const pct = ((ev.clientX - rect.left) / rect.width) * 100;
        setPos(pct);
      };
      move(e);
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });

    setPos(50);
  }

  /* ---- Ritual em 5 etapas ---- */
  function initRitual() {
    const wrap = document.getElementById("ritualList");
    if (!wrap || !RITUAL_STEPS.length) return;
    wrap.innerHTML = RITUAL_STEPS.map(
      (s) => `
      <div class="ritual-row reveal">
        <span class="ritual-num">${esc(s.num)}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
      </div>
    `
    ).join("");
  }

  /* ---- FAQ Acordeão ---- */
  function initFAQ() {
    const wrap = document.getElementById("faqList");
    if (!wrap || !FAQS.length) return;

    wrap.innerHTML = FAQS.map(
      (item, idx) => `
      <div class="faq-item${idx === 0 ? " open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faq-panel-${idx}">
          <span>${esc(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}" role="region">
          <div><p>${esc(item.a)}</p></div>
        </div>
      </div>
    `
    ).join("");

    wrap.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.closest(".faq-item");
      const willOpen = !item.classList.contains("open");
      wrap.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        const t = el.querySelector(".faq-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ---- Lenis + GSAP Motion (respeitando prefers-reduced-motion) ---- */
  function initMotion() {
    if (isReducedMotion()) return;

    let lenis = null;
    if (typeof window.Lenis === "function") {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true
      });
      const raf = (time) => {
        lenis.raf(time);
        if (lenis) requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);

      window.addEventListener("beforeunload", () => {
        if (lenis) {
          lenis.destroy();
          lenis = null;
        }
      });
    }

    if (typeof window.gsap === "undefined") return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
      if (lenis) {
        lenis.on("scroll", window.ScrollTrigger.update);
      }
    }

    // Hero suave na entrada (mantém conteúdo acessível e rápido)
    const heroItems = document.querySelectorAll(".hero-animate");
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 22,
        opacity: 0.01,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    // Reveals calmos por seção
    if (window.ScrollTrigger) {
      document.querySelectorAll(".reveal").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true
          }
        });
      });

      // Parallax sutil no hero
      const heroImg = document.querySelector(".hero-bg img");
      if (heroImg) {
        gsap.to(heroImg, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }
  }

  /* ---- Pílulas rápidas do Hero (troca dinâmica de foto + frase) ---- */
  function initHeroQuickPills() {
    const wrap = document.getElementById("heroQuickPills");
    const bgImg = document.querySelector(".hero-bg img");
    const quoteEl = document.getElementById("heroCardQuote");
    const metaEl = document.getElementById("heroCardMeta");
    if (!wrap || !bgImg) return;

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".hero-pill");
      if (!btn) return;
      wrap.querySelectorAll(".hero-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const nextImg = btn.dataset.img;
      if (quoteEl && btn.dataset.quote) quoteEl.textContent = btn.dataset.quote;
      if (metaEl && btn.dataset.meta) metaEl.textContent = btn.dataset.meta;
      if (nextImg && bgImg.getAttribute("src") !== nextImg) {
        if (isReducedMotion()) {
          bgImg.src = nextImg;
          return;
        }
        bgImg.style.opacity = "0.2";
        setTimeout(() => {
          bgImg.src = nextImg;
          bgImg.style.opacity = "0.88";
        }, 220);
      }
    });
  }

  /* ---- Barra dourada de progresso + reveal vidro fosco + palavra gigante ---- */
  function initEditorialEffects() {
    const bar = document.getElementById("scrollProgressBar");
    if (bar) {
      const updateBar = () => {
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const pct = Math.max(0, Math.min(1, window.scrollY / max));
        bar.style.transform = `scaleX(${pct.toFixed(4)})`;
      };
      window.addEventListener("scroll", updateBar, { passive: true });
      updateBar();
    }

    if (isReducedMotion()) return;

    // Efeito vidro fosco que escorre e revela ao entrar na tela
    const frostEls = document.querySelectorAll(".frost-reveal");
    if (frostEls.length && "IntersectionObserver" in window) {
      frostEls.forEach((el) => el.classList.add("frost-active"));
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              requestAnimationFrame(() => entry.target.classList.remove("frost-active"));
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16 }
      );
      frostEls.forEach((el) => io.observe(el));
    }

    // Paralaxe horizontal na tipografia monumental atrás da seção Sobre
    const giantWord = document.getElementById("giantBgWord");
    if (giantWord && typeof window.gsap !== "undefined" && window.ScrollTrigger) {
      window.gsap.to(giantWord, {
        xPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: "#sobre",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }
  }

  /* ---- Pré-agendamento rápido no rodapé (#bookingForm) ---- */
  function initBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("bkName")?.value || "").trim();
      const period = document.getElementById("bkPeriod")?.value || "A combinar";
      const topic = document.getElementById("bkTopic")?.value || "Avaliação personalizada";
      const greeting = name ? `Olá! Me chamo ${name}.` : "Olá!";
      const msg = `${greeting} Vim pelo site da Dra. Lis Lopes e gostaria de agendar uma avaliação sobre: ${topic}. Período preferido: ${period}.`;
      openWhatsAppFlow(msg);
    });
  }

  /* ---- Inicialização ---- */
  document.addEventListener("DOMContentLoaded", () => {
    initGlobalDelegation();
    initHeader();
    initHeroQuickPills();
    initObjectives();
    initQuiz();
    initProcedures();
    initFaceMap();
    initBeforeAfter();
    initRitual();
    initFAQ();
    initBookingForm();
    initMotion();
    initEditorialEffects();
  });
})();
