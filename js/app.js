// arquivo principal da index: chama tudo quando a pagina carrega

function iniciarMenu() {
  const botao = document.querySelector(".menu-botao");
  const menu = document.getElementById("menu-principal");
  if (!botao || !menu) return;

  const alternar = (abrir) => {
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.querySelector(".sr-only").textContent = abrir ? "Fechar menu" : "Abrir menu";
  };

  botao.addEventListener("click", () => alternar(!menu.classList.contains("aberto")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) alternar(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("aberto")) { alternar(false); botao.focus(); }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const a11y = iniciarAcessibilidade();
  iniciarMenu();
  iniciarCarrossel(SLIDES, { reduzirMovimento: a11y.reduzirMovimento });
  const adicionarNaSacola = iniciarSacola();
  iniciarVitrine(LIVROS, CATEGORIAS, adicionarNaSacola);
  iniciarContato();
});
