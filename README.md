# Marginália

Projeto final de Desenvolvimento de Interfaces (2/2026), prof. Felipe Batista da Silva.
Aluno: Emannuel Rufino Barrense, RA 22607618.

O Marginália é o site de uma livraria pequena (inventada) de Brasília que também tem um clube de leitura. Fiz com HTML, CSS e JavaScript puro, sem Bootstrap e sem nenhuma biblioteca.

## Como abrir

- Online: https://emannuelrb2-spec.github.io/marginalia/
- No computador: baixar o repositório e abrir o `index.html` no navegador.

Pra testar o login: `leitor@marginalia.com` e senha `livros123`.

## Pastas

```
marginalia/
├── index.html          pagina inicial
├── login.html          login e cadastro
├── css/style.css       todo o css (os 3 temas tambem)
├── js/
│   ├── preferencias.js salva tema e tamanho da fonte
│   ├── a11y.js         painel de acessibilidade e paineis laterais
│   ├── data.js         lista de livros, categorias e slides
│   ├── carrossel.js    carrossel
│   ├── vitrine.js      abas, busca e cartoes dos livros
│   ├── sacola.js       sacola de compras
│   ├── contato.js      formulario de contato
│   ├── login.js        tela de login
│   └── app.js          chama tudo na index
└── assets/img/         logo, icones e ilustracoes (svg)
```

## O que o professor pediu e onde está

| Pedido | Onde está no site |
|---|---|
| Cartões | Vitrine de livros |
| Cartões explicativos | Seção "Uma livraria pequena, de propósito" |
| Abas de pesquisa | Abas de categoria + busca + ordenar |
| Contato com formulário | Seção Contato |
| Carrossel | Topo da página |
| Imagens | Ilustrações em `assets/img` |
| Modo claro/escuro | Botão da lua e painel de acessibilidade |
| Rodapé | Final da página |
| Página de login | `login.html` |
| Aba de acessibilidade | Botão do bonequinho no topo |
| WCAG e contraste | Contraste calculado, está no relatório (Parte A) |

## Como eu fui construindo

### 1. Tema
Escolhi livraria porque dava pra encaixar tudo que foi pedido sem forçar. Os livros viram cartões, as categorias viram abas, o livro do mês vai pro carrossel e o clube precisa de cadastro. Pensei num público adulto que gosta de ler e de ir em encontro presencial.

### 2. Cores e fontes
Usei creme (`#F6F1E7`) no fundo, verde oliva (`#3E4F2A`) nos botões e terracota (`#A8471F`) nos links e detalhes. A ideia era lembrar papel e estante de madeira.
Nos títulos usei fonte com serifa (Georgia) pra parecer livro. No resto usei a fonte do sistema, que é mais fácil de ler na tela.
Coloquei todas as cores em variáveis do CSS. Assim, pro modo escuro e pro alto contraste, só troco os valores das variáveis e não preciso mexer em cada componente.
Depois calculei o contraste de cada cor. A borda dos campos do formulário deu 1.42:1, que é muito pouco (o mínimo pra borda é 3:1). Criei a variável `--borda-campo` mais escura, que deu 3.76:1.

### 3. HTML
Usei as tags certas pra cada coisa (header, nav, main, section, article, footer). A página tem um h1 só e os títulos estão em ordem. O primeiro link da página é o "Pular para o conteúdo", que ajuda quem navega pelo teclado. Também coloquei `lang="pt-BR"` pro leitor de tela ler em português.

### 4. CSS
Fiz o layout com grid e flexbox. No celular (menos de 760px) o menu vira aquele botão de três risquinhos. Os botões têm no mínimo 44x44px pra dar pra clicar com o dedo. Quando a pessoa navega pelo teclado, aparece uma borda grossa em volta do que está selecionado. Se o computador estiver com "reduzir movimento" ligado, as animações param.

### 5. JavaScript
Separei em vários arquivos, um pra cada parte:

1. `preferencias.js` fica no head e aplica o tema salvo antes da página aparecer. Sem isso a tela piscava branca no modo escuro.
2. `a11y.js` tem o painel de acessibilidade. Quando abre um painel, o Tab fica preso dentro dele e o Esc fecha. Também tem os avisos que aparecem embaixo da tela.
3. `carrossel.js` troca os slides a cada 6 segundos. Tem anterior, próximo, as bolinhas e o botão de pausar. Também para sozinho quando o mouse está em cima.
4. `vitrine.js` faz as abas (dá pra trocar com as setas do teclado), a busca e a ordenação. A busca ignora acento, então "memorias" acha "Memórias", e só filtra quando a pessoa para de digitar.
5. `sacola.js` guarda os livros no localStorage, então se fechar a página eles continuam lá.
6. `contato.js` valida o formulário e mostra o erro embaixo de cada campo, em português.
7. `login.js` tem as abas de entrar e criar conta, o botão de mostrar a senha, a barrinha de força da senha e o "lembrar de mim". Depois de 5 tentativas erradas ele bloqueia.

### 6. Imagens
As ilustrações são em SVG e eu gerei com um script em Python (`_scripts/gerar_svgs.py`). Ficaram bem leves e sem problema de direito autoral. As imagens que mostram alguma coisa têm `alt` explicando o que é. As que são só enfeite têm `alt=""`.

### 7. Testes
- [x] Contraste de todas as cores calculado pela fórmula da WCAG
- [x] Esc fecha os painéis e o foco volta pro botão que abriu
- [x] Texto em 150% pelo painel sem quebrar o layout
- [x] Testado em tela de celular (390px)
- [x] Formulário enviado vazio pra ver as mensagens de erro

### 8. GitHub
Fui fazendo commits por etapa (estrutura, css, componentes, acessibilidade, documentação) e publiquei no GitHub Pages.

## O que não funciona de verdade
Como não tem servidor, o formulário de contato e o login são só simulação. Num site real a senha teria que ir pro servidor e lá ficaria guardado só o hash dela.
