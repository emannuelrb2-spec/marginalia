// parte de acessibilidade: paineis, aviso e botao de tema

// Dialogo = abre/fecha os paineis laterais (acessibilidade e sacola)
// o Tab fica preso dentro do painel, Esc fecha e o foco volta pro botao que abriu
const Dialogo = (() => {
  const fundo = document.getElementById("painel-fundo");
  let aberto = null;
  let origem = null;

  const focaveis = (el) =>
    [...el.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((n) => !n.hidden && n.offsetParent !== null);

  function abrir(painel, botaoOrigem) {
    if (aberto) fechar();
    aberto = painel;
    origem = botaoOrigem || document.activeElement;
    painel.hidden = false;
    if (fundo) fundo.hidden = false;
    origem?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    focaveis(painel)[0]?.focus();
  }

  function fechar() {
    if (!aberto) return;
    aberto.hidden = true;
    if (fundo) fundo.hidden = true;
    document.body.style.overflow = "";
    origem?.setAttribute("aria-expanded", "false");
    origem?.focus();
    aberto = null;
  }

  document.addEventListener("keydown", (e) => {
    if (!aberto) return;
    if (e.key === "Escape") { fechar(); return; }
    if (e.key !== "Tab") return;
    const itens = focaveis(aberto);
    const primeiro = itens[0];
    const ultimo = itens[itens.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
  });

  fundo?.addEventListener("click", fechar);
  document.querySelectorAll("[data-fechar]").forEach((b) => b.addEventListener("click", fechar));

  return { abrir, fechar };
})();

/* ---------- Aviso rápido (lido por leitores de tela via role="status") ---------- */
function mostrarAviso(texto) {
  const aviso = document.getElementById("aviso");
  if (!aviso) return;
  aviso.textContent = texto;
  aviso.classList.add("visivel");
  clearTimeout(mostrarAviso.timer);
  mostrarAviso.timer = setTimeout(() => aviso.classList.remove("visivel"), 2800);
}

/* ---------- Painel de acessibilidade ---------- */
function iniciarAcessibilidade() {
  let prefs = Prefs.carregar();
  const painel = document.getElementById("painel-a11y");
  const botaoTema = document.getElementById("tema-alternar");
  const ESCALAS = [0.9, 1, 1.15, 1.3, 1.5];

  function sincronizarInterface() {
    const tema = Prefs.temaEfetivo(prefs);
    document.querySelectorAll("[data-tema]").forEach((b) => {
      if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(b.dataset.tema === tema));
    });
    if (botaoTema) {
      botaoTema.setAttribute("aria-label", tema === "escuro" ? "Ativar modo claro" : "Ativar modo escuro");
    }
    const saida = document.getElementById("fonte-valor");
    if (saida) saida.textContent = `${Math.round(prefs.escala * 100)}%`;
    const marcar = (id, valor) => { const el = document.getElementById(id); if (el) el.checked = valor; };
    marcar("opt-dislexia", prefs.dislexia);
    marcar("opt-links", prefs.links);
    marcar("opt-movimento", prefs.semMovimento);
  }

  function mudar(mudancas, mensagem) {
    prefs = Prefs.atualizar(prefs, mudancas);
    sincronizarInterface();
    if (mensagem) mostrarAviso(mensagem);
  }

  function passoFonte(direcao) {
    const atual = ESCALAS.indexOf(prefs.escala);
    const indice = Math.min(ESCALAS.length - 1, Math.max(0, (atual === -1 ? 1 : atual) + direcao));
    mudar({ escala: ESCALAS[indice] }, `Texto em ${Math.round(ESCALAS[indice] * 100)}%`);
  }

  document.getElementById("a11y-abrir")?.addEventListener("click", (e) => Dialogo.abrir(painel, e.currentTarget));

  botaoTema?.addEventListener("click", () => {
    const novo = Prefs.temaEfetivo(prefs) === "escuro" ? "claro" : "escuro";
    mudar({ tema: novo }, novo === "escuro" ? "Modo escuro ativado" : "Modo claro ativado");
  });

  painel?.querySelectorAll("button[data-tema]").forEach((b) =>
    b.addEventListener("click", () => mudar({ tema: b.dataset.tema }, `Tema: ${b.textContent}`)));

  document.getElementById("fonte-mais")?.addEventListener("click", () => passoFonte(1));
  document.getElementById("fonte-menos")?.addEventListener("click", () => passoFonte(-1));
  document.getElementById("fonte-padrao")?.addEventListener("click", () => mudar({ escala: 1 }, "Texto no tamanho padrão"));

  document.getElementById("opt-dislexia")?.addEventListener("change", (e) => mudar({ dislexia: e.target.checked }));
  document.getElementById("opt-links")?.addEventListener("change", (e) => mudar({ links: e.target.checked }));
  document.getElementById("opt-movimento")?.addEventListener("change", (e) => {
    mudar({ semMovimento: e.target.checked });
    document.dispatchEvent(new CustomEvent("movimento-alterado", { detail: e.target.checked }));
  });

  document.getElementById("a11y-resetar")?.addEventListener("click", () => mudar({ ...Prefs.PADRAO }, "Preferências restauradas"));

  /* Se o usuário não escolheu tema, acompanha a troca do sistema em tempo real */
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (!prefs.tema) { Prefs.aplicar(prefs); sincronizarInterface(); }
  });

  sincronizarInterface();
  return { reduzirMovimento: () => prefs.semMovimento };
}
