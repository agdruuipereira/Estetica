# Dra. Lis Lopes | Estética Avançada — Queimados/RJ

Site institucional e landing page de conversão da **Dra. Lis Lopes | Estética Avançada**, com estética *quiet luxury* (marfim `#F7F3EA`, preto suave `#0B0B0B`, verde-preto `#0F1410` e dourado contido `<10%`), elementos 3D em WebGL (Three.js), runtime interativo MIT de `MustBeSimo/web-design-studio` e 10 páginas dedicadas de procedimentos.

## Estrutura

- `index.html` — página principal (Hero 3D, Mapa de Cuidados + Quiz 3 passos, Procedimentos + Bento, Sobre, Mapa Facial 3D com 10 áreas, Comparador Antes/Depois ilustrativo, A Clínica & Ritual em 5 etapas, Presença real, FAQ e Pré-agendamento WhatsApp).
- `procedimentos/` — 10 páginas individuais com SEO local (`Queimados/RJ`) e Schema.org (`MedicalProcedure`).
- `css/style.css` — design system, tokens semânticos e responsividade mobile-first.
- `js/data.js` — fonte única de dados da clínica, procedimentos, objetivos, mapa facial e FAQ.
- `js/main.js` — interações, comparador, acordeão, quiz e motion (Lenis + GSAP).
- `js/three-scenes.js` — onda de seda 3D, anéis orbitais dourados e escultura de fundo (com fallback e `webglcontextlost`).
- `js/wds/` + `js/wds-init.mjs` — runtime MIT (`MustBeSimo/web-design-studio`) para botões magnéticos e revelação de títulos `line-mask`.
- `assets/` — fotografias editoriais e assets ilustrativos.

## Como executar localmente

Como o site usa ES modules (`js/wds-init.mjs`), abra via servidor HTTP local:

```bash
python -m http.server 8765
```

Depois acesse `http://127.0.0.1:8765/index.html`.

## Ativar WhatsApp oficial

Edite `js/data.js` e preencha `CLINIC_CONFIG.whatsappDigits` no formato internacional sem símbolos (ex.: `"5521999999999"`). Preencha também os campos marcados como `[a confirmar com a Dra. Lis Lopes]`.

## Aviso ético

As imagens de comparação e o mapa facial utilizam modelo fictícia exclusivamente para fins ilustrativos, sem promessa de resultado.
