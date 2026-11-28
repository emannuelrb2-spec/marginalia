// carrossel do topo
// tem botao de pausa por causa da WCAG 2.2.2 (coisa que mexe sozinha tem que poder parar)
// tambem funciona com as setas do teclado e arrastando no celular

function iniciarCarrossel(slides, opcoes = {}) {
  const trilho = document.getElementById("carrossel-trilho");
  const pontos = document.getElementById("carrossel-pontos");
  const botaoPausa = document.getElementById("carrossel-pausar");
  const raiz = trilho?.closest(".carrossel");
  if (!trilho || !slides.length) return;

  const INTERVALO = 6000;
  let atual = 0;
  let timer = null;
  let pausadoPeloUsuario = Boolean(opcoes.reduzirMovimento?.());

  trilho.innerHTML = slides.map((s, i) => `
    <div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${slides.length}" ${i ? 'aria-hidden="true"' : ""}>
      <img src="${s.imagem}" alt="${s.alt}" ${i ? 'loading="lazy"' : ""}>
      <div class="slide__texto container">
        <h2>${s.titulo}</h2>
        <p>${s.texto}</p>
        <a class="botao" href="${s.acao.href}" ${i ? 'tabindex="-1"' : ""}>${s.acao.rotulo}</a>
      </div>
    </div>`).join("");

  pontos.innerHTML = slides.map((s, i) =>
    `<button class="ponto" type="button" aria-label="Ir para o slide ${i + 1}: ${s.titulo}" ${i ? "" : 'aria-current="true"'}></button>`
  ).join("");

  const elementosSlide = [...trilho.children];
  const elementosPonto = [...pontos.children];

  function irPara(indice) {
    atual = (indice + slides.length) % slides.length;
    trilho.style.transform = `translateX(-${atual * 100}%)`;
    elementosSlide.forEach((el, i) => {
      const visivel = i === atual;
      el.setAttribute("aria-hidden", String(!visivel));
      el.querySelector("a").tabIndex = visivel ? 0 : -1; // links escondidos não recebem Tab
    });
    elementosPonto.forEach((p, i) => (i === atual ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current")));
  }

  function tocar() {
    parar();
    if (!pausadoPeloUsuario) timer = setInterval(() => irPara(atual + 1), INTERVALO);
  }
  function parar() { clearInterval(timer); timer = null; }

  function atualizarBotaoPausa() {
    botaoPausa.setAttribute("aria-label", pausadoPeloUsuario ? "Retomar rotação automática" : "Pausar rotação automática");
    botaoPausa.querySelector("path").setAttribute("d", pausadoPeloUsuario ? "M8 5v14l11-7z" : "M7 5h3v14H7zm7 0h3v14h-3z");
  }

  document.getElementById("carrossel-anterior").addEventListener("click", () => { irPara(atual - 1); tocar(); });
  document.getElementById("carrossel-proximo").addEventListener("click", () => { irPara(atual + 1); tocar(); });
  elementosPonto.forEach((p, i) => p.addEventListener("click", () => { irPara(i); tocar(); }));

  botaoPausa.addEventListener("click", () => {
    pausadoPeloUsuario = !pausadoPeloUsuario;
    atualizarBotaoPausa();
    tocar();
  });

  raiz.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { irPara(atual - 1); tocar(); }
    if (e.key === "ArrowRight") { irPara(atual + 1); tocar(); }
  });

  /* Pausa enquanto o usuário interage (mouse em cima ou foco dentro) */
  raiz.addEventListener("mouseenter", parar);
  raiz.addEventListener("mouseleave", tocar);
  raiz.addEventListener("focusin", parar);
  raiz.addEventListener("focusout", (e) => { if (!raiz.contains(e.relatedTarget)) tocar(); });

  /* Arrastar no celular */
  let inicioX = null;
  trilho.addEventListener("touchstart", (e) => { inicioX = e.touches[0].clientX; parar(); }, { passive: true });
  trilho.addEventListener("touchend", (e) => {
    if (inicioX === null) return;
    const delta = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(delta) > 50) irPara(atual + (delta < 0 ? 1 : -1));
    inicioX = null;
    tocar();
  });

  /* Preferência "reduzir animações" ligada no painel → pausa o carrossel */
  document.addEventListener("movimento-alterado", (e) => {
    pausadoPeloUsuario = e.detail;
    atualizarBotaoPausa();
    tocar();
  });

  atualizarBotaoPausa();
  irPara(0);
  tocar();
}
