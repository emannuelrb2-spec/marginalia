// salva as preferencias (tema, tamanho da fonte...) no localStorage
// esse arquivo fica no <head> pra aplicar o tema antes da pagina aparecer,
// senao quem usa modo escuro ve a tela piscar branca

const Prefs = (() => {
  const CHAVE = "marginalia-prefs";
  const PADRAO = Object.freeze({
    tema: null,          // null = segue o sistema operacional
    escala: 1,           // 0.9 a 1.5
    dislexia: false,
    links: false,
    semMovimento: false,
  });

  function carregar() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) || "{}");
      return { ...PADRAO, ...salvo };
    } catch (erro) {
      return { ...PADRAO }; // JSON corrompido ou localStorage bloqueado
    }
  }

  function salvar(prefs) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(prefs));
    } catch (erro) {
      /* modo privado: as preferências valem só nesta visita */
    }
  }

  function temaEfetivo(prefs) {
    if (prefs.tema) return prefs.tema;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
  }

  function aplicar(prefs) {
    const raiz = document.documentElement;
    raiz.setAttribute("data-tema", temaEfetivo(prefs));
    raiz.style.setProperty("--escala-fonte", prefs.escala);
    raiz.classList.toggle("pref-dislexia", prefs.dislexia);
    raiz.classList.toggle("pref-links", prefs.links);
    raiz.classList.toggle("pref-sem-movimento", prefs.semMovimento);
  }

  /* Devolve um NOVO objeto (não altera o anterior), salva e aplica. */
  function atualizar(prefsAtual, mudancas) {
    const novo = { ...prefsAtual, ...mudancas };
    salvar(novo);
    aplicar(novo);
    return novo;
  }

  return { PADRAO, carregar, aplicar, atualizar, temaEfetivo };
})();

Prefs.aplicar(Prefs.carregar());
