// dados dos livros, categorias e slides
// deixei separado pra nao misturar com a logica (num site de verdade isso viria de uma API)

const CATEGORIAS = [
  { id: "todos", rotulo: "Todos" },
  { id: "brasileira", rotulo: "Literatura brasileira" },
  { id: "estrangeira", rotulo: "Literatura estrangeira" },
  { id: "poesia", rotulo: "Poesia" },
  { id: "ensaio", rotulo: "Ensaio e ideias" },
  { id: "infantil", rotulo: "Infantojuvenil" },
];

// capa = [cor do fundo, cor do texto] -> a capa e desenhada no CSS
const LIVROS = [
  { id: 1, titulo: "Grande Sertão: Veredas", autor: "João Guimarães Rosa", categoria: "brasileira", preco: 89.9, ano: 1956, capa: ["#3E4A2E", "#E2C891"], destaque: true },
  { id: 2, titulo: "A Hora da Estrela", autor: "Clarice Lispector", categoria: "brasileira", preco: 44.9, ano: 1977, capa: ["#7A2E1F", "#F0D9B5"] },
  { id: 3, titulo: "Torto Arado", autor: "Itamar Vieira Junior", categoria: "brasileira", preco: 64.9, ano: 2019, capa: ["#7A3F18", "#F0D29A"], destaque: true },
  { id: 4, titulo: "Memórias Póstumas de Brás Cubas", autor: "Machado de Assis", categoria: "brasileira", preco: 39.9, ano: 1881, capa: ["#1F2A44", "#D8CBB0"] },
  { id: 5, titulo: "Cem Anos de Solidão", autor: "Gabriel García Márquez", categoria: "estrangeira", preco: 79.9, ano: 1967, capa: ["#9E4627", "#F8EAD2"], destaque: true },
  { id: 6, titulo: "O Estrangeiro", autor: "Albert Camus", categoria: "estrangeira", preco: 49.9, ano: 1942, capa: ["#2B2B2B", "#E9D8A6"] },
  { id: 7, titulo: "Orgulho e Preconceito", autor: "Jane Austen", categoria: "estrangeira", preco: 54.9, ano: 1813, capa: ["#5B3A5E", "#F1E4D3"] },
  { id: 8, titulo: "Sentimento do Mundo", autor: "Carlos Drummond de Andrade", categoria: "poesia", preco: 42.9, ano: 1940, capa: ["#2F4F4F", "#E6DCC3"] },
  { id: 9, titulo: "Poemas Escolhidos", autor: "Cecília Meireles", categoria: "poesia", preco: 46.9, ano: 1960, capa: ["#4A6B8A", "#F3EBDD"] },
  { id: 10, titulo: "Ideias para Adiar o Fim do Mundo", autor: "Ailton Krenak", categoria: "ensaio", preco: 34.9, ano: 2019, capa: ["#556B2F", "#F0E6C8"], destaque: true },
  { id: 11, titulo: "Um Teto Todo Seu", autor: "Virginia Woolf", categoria: "ensaio", preco: 39.9, ano: 1929, capa: ["#6B4E3D", "#EFE3CF"] },
  { id: 12, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", categoria: "infantil", preco: 29.9, ano: 1943, capa: ["#1E4E79", "#F7D774"] },
  { id: 13, titulo: "Reinações de Narizinho", autor: "Monteiro Lobato", categoria: "infantil", preco: 37.9, ano: 1931, capa: ["#9C3D2E", "#F4E1B9"] },
];

const SLIDES = [
  {
    imagem: "assets/img/slide-clube.svg",
    alt: "Ilustração de três pessoas sentadas em roda conversando, com livros abertos sobre uma mesa",
    titulo: "Clube de leitura de novembro",
    texto: "Torto Arado, de Itamar Vieira Junior. Encontro presencial no dia 30, às 19h.",
    acao: { rotulo: "Quero participar", href: "#clube" },
  },
  {
    imagem: "assets/img/slide-estante.svg",
    alt: "Ilustração de uma estante de madeira com livros coloridos e uma planta",
    titulo: "Curadoria feita por gente",
    texto: "Cada livro da vitrine foi lido e indicado por alguém da nossa equipe.",
    acao: { rotulo: "Ver a vitrine", href: "#vitrine" },
  },
  {
    imagem: "assets/img/slide-cafe.svg",
    alt: "Ilustração de uma xícara de café fumegante ao lado de um livro aberto",
    titulo: "Café e leitura no mesmo lugar",
    texto: "Fique o tempo que quiser. A primeira xícara é por nossa conta para quem é do clube.",
    acao: { rotulo: "Como chegar", href: "#contato" },
  },
];
