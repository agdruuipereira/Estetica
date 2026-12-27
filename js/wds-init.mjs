/* ==========================================================================
   Ponte ES Module — MustBeSimo/web-design-studio (MIT)
   Monta o runtime oficial em TODAS as páginas (index + procedimentos/*.html)
   e observa botões inseridos dinamicamente (Quiz, Mapa de Cuidados, Mapa Facial).
   ========================================================================== */

import { createCinematicRuntime } from "./wds/cinematic.mjs";
import { mountDeclarativeEffects, mountProximity } from "./wds/effects.mjs";

const runtime = createCinematicRuntime(document);
const mountedMagnetic = new WeakMap();
const cleanups = [mountDeclarativeEffects(document, runtime)];

function bindDynamicMagnetic(root) {
  const scope = root && root.querySelectorAll ? root : document;
  const candidates = [];
  if (root && root.matches && root.matches("[data-cinematic-proximity]")) {
    candidates.push(root);
  }
  scope.querySelectorAll("[data-cinematic-proximity]").forEach((el) => candidates.push(el));
  candidates.forEach((el) => {
    if (mountedMagnetic.has(el)) return;
    mountedMagnetic.set(el, mountProximity(el, runtime));
  });
}

// Marca os já montados por mountDeclarativeEffects para não duplicar
document.querySelectorAll("[data-cinematic-proximity]").forEach((el) => {
  mountedMagnetic.set(el, () => {});
});

// Observa apenas nós adicionados em runtime (ex.: troca de aba / área facial / quiz)
const observer = new MutationObserver((mutations) => {
  mutations.forEach((m) => {
    m.addedNodes.forEach((node) => {
      if (node.nodeType === 1) bindDynamicMagnetic(node);
    });
  });
});
observer.observe(document.body, { childList: true, subtree: true });

window.addEventListener("beforeunload", () => {
  observer.disconnect();
  cleanups.reverse().forEach((fn) => fn());
  runtime.dispose();
});
