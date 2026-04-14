// NAV SHADOW AO ROLAR
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (nav)
    nav.style.boxShadow =
      window.scrollY > 40 ? "0 4px 24px rgba(46,26,14,.12)" : "none";
});

// HAMBURGER
const hambBtn = document.getElementById("hambBtn");
if (hambBtn) {
  hambBtn.addEventListener("click", function () {
    const links = document.querySelector(".nav-links");
    const isOpen = links.style.display === "flex";
    links.style.cssText = isOpen
      ? ""
      : "display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:#FDFAF6;padding:24px;gap:18px;box-shadow:0 8px 32px rgba(46,26,14,.12);z-index:999;";
  });
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.addEventListener("click", () => {
      document.querySelector(".nav-links").style.cssText = "";
    });
  });
}

// REVEAL AO ROLAR
const ro = new IntersectionObserver(
  (es) => {
    es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("on");
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".rev").forEach((r) => ro.observe(r));

// ── PATINHAS ANIMADAS — seguindo caminho diagonal ──
// SVG patinha de cachorro maior e mais detalhada
function pawSVG(size, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
    <ellipse cx="32" cy="46" rx="15" ry="12" fill="${color}"/>
    <ellipse cx="13" cy="33" rx="7.5" ry="9.5" transform="rotate(-20 13 33)" fill="${color}"/>
    <ellipse cx="51" cy="33" rx="7.5" ry="9.5" transform="rotate(20 51 33)" fill="${color}"/>
    <ellipse cx="20" cy="17" rx="6.5" ry="8" transform="rotate(-30 20 17)" fill="${color}"/>
    <ellipse cx="44" cy="17" rx="6.5" ry="8" transform="rotate(30 44 17)" fill="${color}"/>
  </svg>`;
}

// Cor dourada vibrante que destaca no marrom escuro
const PAW_COLOR = "rgba(0,0,0,0.55)";

// Caminhos pré-definidos: cada um é uma sequência de {x,y} em %
// Simula um cachorro andando diagonalmente pela seção
const PAW_PATHS = [
  // caminho 1: entra pela esquerda baixo, sobe diagonal direita
  [
    { x: 5, y: 85 },
    { x: 14, y: 72 },
    { x: 10, y: 60 },
    { x: 20, y: 48 },
    { x: 16, y: 35 },
    { x: 26, y: 22 },
    { x: 22, y: 10 },
  ],
  // caminho 2: entra pela direita, cruza para esquerda
  [
    { x: 90, y: 80 },
    { x: 78, y: 68 },
    { x: 82, y: 55 },
    { x: 68, y: 43 },
    { x: 72, y: 30 },
    { x: 58, y: 18 },
    { x: 62, y: 7 },
  ],
  // caminho 3: cruza o centro da esquerda para direita
  [
    { x: 8, y: 40 },
    { x: 20, y: 32 },
    { x: 16, y: 22 },
    { x: 30, y: 15 },
    { x: 26, y: 6 },
    { x: 40, y: 12 },
    { x: 55, y: 8 },
  ],
  // caminho 4: entra pelo centro baixo, sobe levemente ondulado
  [
    { x: 40, y: 90 },
    { x: 48, y: 78 },
    { x: 42, y: 65 },
    { x: 52, y: 52 },
    { x: 46, y: 40 },
    { x: 56, y: 28 },
    { x: 50, y: 15 },
  ],
];

// Alterna pé esquerdo/direito: rotação leve para simular passada
const STEP_ROTS = [-15, 15]; // graus alternados

function runPawPath(canvas, path) {
  const size = 44 + Math.random() * 16; // 44–60px — bem visíveis
  const lifetime = 2800; // ms cada patinha fica visível
  const stepDelay = 520; // ms entre cada passo

  path.forEach((pos, i) => {
    setTimeout(() => {
      if (!canvas.isConnected) return;
      const el = document.createElement("div");
      el.className = "paw";
      const rot = STEP_ROTS[i % 2];
      el.style.cssText = `left:${pos.x}%;top:${pos.y}%;--rot:${rot}deg;animation-duration:${lifetime}ms;`;
      el.innerHTML = pawSVG(size, PAW_COLOR);
      canvas.appendChild(el);
      setTimeout(() => el.remove(), lifetime + 200);
    }, i * stepDelay);
  });
}

function startPaws() {
  const canvases = document.querySelectorAll(".paw-canvas");
  if (!canvases.length) return;

  let pathIdx = 0;

  function spawnNextPath() {
    const canvas = canvases[pathIdx % canvases.length];
    const path = PAW_PATHS[pathIdx % PAW_PATHS.length];
    runPawPath(canvas, path);
    pathIdx++;

    // próximo caminho começa enquanto o atual ainda está andando
    const totalDuration = path.length * 520 + 2800;
    // inicia o próximo no meio do atual
    setTimeout(spawnNextPath, totalDuration * 0.55);
  }

  // pequeno delay inicial para a página carregar
  setTimeout(spawnNextPath, 800);
}

document.addEventListener("DOMContentLoaded", startPaws);
