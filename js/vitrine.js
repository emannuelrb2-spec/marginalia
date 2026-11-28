// vitrine: abas de categoria, busca, ordenar e os cartoes dos livros
// o estado (categoria, termo, ordem) eu troco por um objeto novo toda vez,
// e a lista original de livros nunca e alterada

const formatarPreco = (valor) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* Remove acentos para "machado" encontrar "Machado" e "memorias" encontrar "Memórias" */
const normalizar = (texto) => texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/* Escapa texto antes de inserir em HTML (evita XSS caso os dados venham de fora) */
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function filtrarLivros(livros, estado) {
  const termo = normalizar(estado.termo);
  const filtrados = livros.filter((l) =>
    (estado.categoria === "todos" || l.categoria === estado.categoria) &&
    (!termo || normalizar(`${l.titulo} ${l.autor}`).includes(termo)));

  const ordenadores = {
    relevancia: (a, b) => Number(Boolean(b.destaque)) - Number(Boolean(a.destaque)),
    menor: (a, b) => a.preco - b.preco,
    maior: (a, b) => b.preco - a.preco,
    titulo: (a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"),
  };
  return [...filtrados].sort(ordenadores[estado.ordem] || ordenadores.relevancia);
}

function cartaoLivro(livro) {
  const [fundo, texto] = livro.capa;
  return `
    <article class="cartao-livro">
      <div class="cartao-livro__capa" style="--capa-fundo:${fundo};--capa-texto:${texto}" aria-hidden="true">
        ${livro.destaque ? '<span class="selo">Indicação</span>' : ""}
        <strong>${escapar(livro.titulo)}</strong>
        <span>${escapar(livro.autor)}</span>
      </div>
      <div class="cartao-livro__corpo">
        <h3>${escapar(livro.titulo)}</h3>
        <p class="cartao-livro__autor">${escapar(livro.autor)} · ${livro.ano}</p>
        <div class="cartao-livro__rodape">
          <span class="preco">${formatarPreco(livro.preco)}</span>
          <button class="botao botao--pequeno" type="button" data-adicionar="${livro.id}"
            aria-label="Adicionar ${escapar(livro.titulo)} à sacola">Adicionar</button>
        </div>
      </div>
    </article>`;
}

function iniciarVitrine(livros, categorias, aoAdicionar) {
  const abas = document.getElementById("abas");
  const grade = document.getElementById("grade-livros");
  const info = document.getElementById("resultado-info");
  const campo = document.getElementById("campo-busca");
  const ordenar = document.getElementById("ordenar");
  if (!abas || !grade) return;

  let estado = Object.freeze({ categoria: "todos", termo: "", ordem: "relevancia" });

  abas.innerHTML = categorias.map((c, i) => `
    <button class="aba" type="button" role="tab" id="aba-${c.id}" data-categoria="${c.id}"
      aria-selected="${i === 0}" aria-controls="grade-livros" tabindex="${i === 0 ? 0 : -1}">${c.rotulo}</button>`).join("");
  const botoesAba = [...abas.querySelectorAll(".aba")];

  function renderizar() {
    const lista = filtrarLivros(livros, estado);
    grade.setAttribute("aria-labelledby", `aba-${estado.categoria}`);
    grade.innerHTML = lista.length
      ? lista.map(cartaoLivro).join("")
      : `<p class="vazio">Nenhum livro encontrado para “${escapar(estado.termo)}”. Tente outro termo ou <a href="#contato">peça para a gente encomendar</a>.</p>`;
    info.textContent = `${lista.length} ${lista.length === 1 ? "livro encontrado" : "livros encontrados"}`;
  }

  function mudar(mudancas) {
    estado = Object.freeze({ ...estado, ...mudancas });
    renderizar();
  }

  function selecionarAba(botao, focar = false) {
    botoesAba.forEach((b) => {
      const ativo = b === botao;
      b.setAttribute("aria-selected", String(ativo));
      b.tabIndex = ativo ? 0 : -1;
    });
    if (focar) botao.focus();
    mudar({ categoria: botao.dataset.categoria });
  }

  abas.addEventListener("click", (e) => {
    const botao = e.target.closest(".aba");
    if (botao) selecionarAba(botao);
  });

  /* Padrão ARIA de abas: setas movem entre abas, Home/End vão às pontas */
  abas.addEventListener("keydown", (e) => {
    const i = botoesAba.indexOf(document.activeElement);
    if (i === -1) return;
    const destinos = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: botoesAba.length - 1 };
    if (!(e.key in destinos)) return;
    e.preventDefault();
    const n = (destinos[e.key] + botoesAba.length) % botoesAba.length;
    selecionarAba(botoesAba[n], true);
  });

  /* Busca com debounce: espera o usuário parar de digitar 250 ms */
  let espera;
  campo.addEventListener("input", () => {
    clearTimeout(espera);
    espera = setTimeout(() => mudar({ termo: campo.value }), 250);
  });
  document.getElementById("form-busca").addEventListener("submit", (e) => {
    e.preventDefault();
    mudar({ termo: campo.value });
  });
  ordenar.addEventListener("change", () => mudar({ ordem: ordenar.value }));

  grade.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-adicionar]");
    if (!botao) return;
    const livro = livros.find((l) => l.id === Number(botao.dataset.adicionar));
    if (livro) aoAdicionar(livro);
  });

  renderizar();
}
