// CAROUSEL HERO
let ci = 0,
  ct = 7,
  ctmr;

function initCarousel() {
  const dc = document.getElementById("cDots");
  if (!dc) return;
  for (let i = 0; i < ct; i++) {
    const d = document.createElement("button");
    d.className = "c-dot" + (i === 0 ? " on" : "");
    d.addEventListener("click", () => {
      clearInterval(ctmr);
      goC(i);
      startC();
    });
    dc.appendChild(d);
  }
  startC();
}

function goC(i) {
  ci = (i + ct) % ct;
  const t = document.getElementById("cTrack");
  if (t) t.style.transform = "translateX(-" + ci * 100 + "%)";
  document
    .querySelectorAll(".c-dot")
    .forEach((d, j) => d.classList.toggle("on", j === ci));
}

function moveC(dir) {
  clearInterval(ctmr);
  goC(ci + dir);
  startC();
}

function startC() {
  ctmr = setInterval(() => goC(ci + 1), 3800);
}

document.addEventListener("DOMContentLoaded", initCarousel);

// CAROUSEL DE FOTOS
let fi = 0,
  ft = 3,
  ftmr;

function initFotoCarousel() {
  const dc = document.getElementById("fcDots");
  if (!dc) return;
  for (let i = 0; i < ft; i++) {
    const d = document.createElement("button");
    d.className = "fc-dot" + (i === 0 ? " on" : "");
    d.addEventListener("click", () => {
      clearInterval(ftmr);
      goF(i);
      startF();
    });
    dc.appendChild(d);
  }
  startF();
}

function goF(i) {
  fi = (i + ft) % ft;
  const t = document.getElementById("fcTrack");
  if (t) t.style.transform = "translateX(-" + fi * 100 + "%)";
  document
    .querySelectorAll(".fc-dot")
    .forEach((d, j) => d.classList.toggle("on", j === fi));
}

function moveFc(dir) {
  clearInterval(ftmr);
  goF(fi + dir);
  startF();
}

function startF() {
  ftmr = setInterval(() => goF(fi + 1), 4500);
}

document.addEventListener("DOMContentLoaded", initFotoCarousel);
