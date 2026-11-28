// sacola de compras (fica salva no localStorage)
// cada funcao devolve uma lista nova em vez de mexer na antiga

const Sacola = (() => {
  const CHAVE = "marginalia-sacola";

  function ler() {
    try {
      const itens = JSON.parse(localStorage.getItem(CHAVE) || "[]");
      return Array.isArray(itens) ? itens : [];
    } catch (erro) {
      return [];
    }
  }

  function gravar(itens) {
    try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (erro) { /* ignora em modo privado */ }
    return itens;
  }

  function adicionar(itens, livro) {
    const existe = itens.some((i) => i.id === livro.id);
    return existe
      ? itens.map((i) => (i.id === livro.id ? { ...i, qtd: i.qtd + 1 } : i))
      : [...itens, { id: livro.id, titulo: livro.titulo, preco: livro.preco, qtd: 1 }];
  }

  const remover = (itens, id) => itens.filter((i) => i.id !== id);
  const total = (itens) => itens.reduce((soma, i) => soma + i.preco * i.qtd, 0);
  const quantidade = (itens) => itens.reduce((soma, i) => soma + i.qtd, 0);

  return { ler, gravar, adicionar, remover, total, quantidade };
})();

function iniciarSacola() {
  let itens = Sacola.ler();
  const painel = document.getElementById("painel-sacola");
  const lista = document.getElementById("sacola-lista");
  const botao = document.getElementById("sacola-abrir");

  function renderizar() {
    const qtd = Sacola.quantidade(itens);
    botao.querySelector(".sacola__contador").textContent = qtd;
    botao.setAttribute("aria-label", `Sacola, ${qtd} ${qtd === 1 ? "item" : "itens"}`);
    document.getElementById("sacola-total").textContent = formatarPreco(Sacola.total(itens));
    lista.innerHTML = itens.length
      ? itens.map((i) => `
          <li class="sacola__item">
            <span>${escapar(i.titulo)}</span>
            <strong>${formatarPreco(i.preco * i.qtd)}</strong>
            <small>Quantidade: ${i.qtd}</small>
            <button type="button" class="botao botao--contorno botao--pequeno" data-remover="${i.id}"
              aria-label="Remover ${escapar(i.titulo)}">Remover</button>
          </li>`).join("")
      : "<li>Sua sacola está vazia. Que tal uma indicação da vitrine?</li>";
  }

  function atualizar(novosItens) {
    itens = Sacola.gravar(novosItens);
    renderizar();
  }

  botao.addEventListener("click", (e) => Dialogo.abrir(painel, e.currentTarget));
  lista.addEventListener("click", (e) => {
    const alvo = e.target.closest("[data-remover]");
    if (!alvo) return;
    atualizar(Sacola.remover(itens, Number(alvo.dataset.remover)));
    mostrarAviso("Item removido da sacola");
    painel.querySelector("[data-fechar]").focus();
  });

  renderizar();

  return function adicionarLivro(livro) {
    atualizar(Sacola.adicionar(itens, livro));
    mostrarAviso(`“${livro.titulo}” foi para a sacola`);
  };
}
