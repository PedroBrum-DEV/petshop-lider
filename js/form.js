// ADICIONAR LINHA DE ADICIONAL
const ADICS = [
  "Hidratação",
  "Desembolamento",
  "Banho Antipulga",
  "Higiene Bucal",
];
const MAX_ADICS = 4; // máximo = número de opções

function adicionarAdic() {
  const lista = document.getElementById("adicionais-lista");
  if (!lista) return;
  const atual = lista.querySelectorAll(".adic-row").length;
  if (atual >= MAX_ADICS) return; // já tem todos

  const row = document.createElement("div");
  row.className = "adic-row";
  row.style.cssText =
    "display:flex;align-items:center;gap:8px;margin-bottom:8px;";

  const sel = document.createElement("select");
  sel.className = "adic-select";
  sel.style.flex = "1";
  sel.innerHTML =
    '<option value="">Selecione...</option>' +
    ADICS.map((a) => `<option>${a}</option>`).join("");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.title = "Remover";
  btn.innerHTML = "&times;";
  btn.style.cssText =
    "width:36px;height:36px;border-radius:50%;background:rgba(192,57,43,.12);border:1px solid rgba(192,57,43,.25);color:#c0392b;font-size:20px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;line-height:1;transition:all .2s;";
  btn.onmouseover = () => (btn.style.background = "rgba(192,57,43,.22)");
  btn.onmouseout = () => (btn.style.background = "rgba(192,57,43,.12)");
  btn.onclick = () => {
    row.remove();
  };

  row.appendChild(sel);
  row.appendChild(btn);
  lista.appendChild(row);
}

// VALIDAÇÃO DE DATA
(function () {
  const inp = document.getElementById("dia");
  if (!inp) return;
  const t = new Date();
  inp.min =
    t.getFullYear() +
    "-" +
    String(t.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(t.getDate()).padStart(2, "0");
  inp.addEventListener("change", function () {
    const err = document.getElementById("errDia");
    const v = new Date(this.value + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (v < now) {
      err.textContent = "Não é possível agendar em data passada.";
      this.value = "";
      this.style.borderColor = "#c0392b";
    } else {
      err.textContent = "";
      this.style.borderColor = "";
    }
  });
})();

// ENVIAR PELO WHATSAPP
function enviarWapp() {
  const nome = document.getElementById("nome").value.trim();
  const pet = document.getElementById("petNome").value.trim();
  const raca = document.getElementById("raca").value.trim();
  const srv = document.getElementById("servico").value;
  const dia = document.getElementById("dia").value;
  const hora = document.getElementById("hora").value;
  const msg = document.getElementById("msg").value.trim();

  // Coleta todos os adicionais selecionados (ignora vazios e duplicatas)
  const adicSels = document.querySelectorAll(".adic-select");
  const adics = [
    ...new Set(
      [...adicSels]
        .map((s) => s.value)
        .filter((v) => v && v !== "Sem adicional")
    ),
  ];

  if (!nome) {
    alert("Por favor, informe seu nome.");
    return;
  }

  // Adicional exige serviço
  if (adics.length > 0 && !srv) {
    alert("Por favor, selecione um serviço antes de escolher um adicional.");
    if (document.getElementById("servico"))
      document.getElementById("servico").focus();
    return;
  }

  if (dia) {
    const v = new Date(dia + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (v < now) {
      document.getElementById("errDia").textContent = "Data inválida.";
      return;
    }
  }

  let txt = "Olá, Centro de Estética Pet Líder! 🐾\n\n";
  txt += "*Nome:* " + nome + "\n";
  if (pet) txt += "*Pet:* " + pet + "\n";
  if (raca) txt += "*Raça:* " + raca + "\n";
  if (srv) txt += "*Serviço:* " + srv + "\n";
  if (adics.length) txt += "*Adicionais:* " + adics.join(", ") + "\n";
  if (dia) {
    const [y, m, d] = dia.split("-");
    txt += "*Data:* " + d + "/" + m + "/" + y + "\n";
  }
  if (hora) txt += "*Horário:* " + hora + "\n";
  if (msg) txt += "*Observação:* " + msg;
  window.open(
    "https://wa.me/5511964944201?text=" + encodeURIComponent(txt),
    "_blank"
  );
}
