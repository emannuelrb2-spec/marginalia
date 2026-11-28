// login e cadastro
// OBS: o login e de mentira, so pro trabalho. num site real a senha nao fica no
// javascript, ela vai pro servidor e la so fica guardado o hash

const CONTA_DEMO = Object.freeze({ email: "leitor@marginalia.com", senha: "livros123", nome: "Leitor" });
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function definirErro(campo, mensagem) {
  const saida = document.getElementById(`erro-${campo.id}`);
  campo.setAttribute("aria-invalid", String(Boolean(mensagem)));
  if (saida) saida.textContent = mensagem;
  return !mensagem;
}

function forcaDaSenha(senha) {
  let pontos = 0;
  if (senha.length >= 8) pontos++;
  if (/[a-z]/i.test(senha) && /\d/.test(senha)) pontos++;
  if (/[^a-z0-9]/i.test(senha) || senha.length >= 12) pontos++;
  return [
    { rotulo: "Muito fraca", cor: "#A3241B", largura: "15%" },
    { rotulo: "Fraca", cor: "#C2571B", largura: "40%" },
    { rotulo: "Boa", cor: "#8A7A12", largura: "70%" },
    { rotulo: "Forte", cor: "#2F6B34", largura: "100%" },
  ][pontos];
}

function iniciarAbasLogin() {
  const abas = [...document.querySelectorAll('[role="tab"]')];

  function ativar(aba, focar = false) {
    abas.forEach((a) => {
      const ativo = a === aba;
      a.setAttribute("aria-selected", String(ativo));
      a.tabIndex = ativo ? 0 : -1;
      document.getElementById(a.getAttribute("aria-controls")).hidden = !ativo;
    });
    if (focar) aba.focus();
    document.querySelector("h1").textContent = aba.id === "aba-cadastro" ? "Crie sua conta" : "Bem-vindo de volta";
  }

  abas.forEach((aba) => aba.addEventListener("click", () => ativar(aba)));
  document.querySelector('[role="tablist"]').addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = abas.indexOf(document.activeElement);
    ativar(abas[(i + (e.key === "ArrowRight" ? 1 : -1) + abas.length) % abas.length], true);
  });

  /* login.html#cadastro abre direto na aba de cadastro (link "Assinar" da home) */
  if (location.hash === "#cadastro") ativar(document.getElementById("aba-cadastro"));
}

function iniciarMostrarSenha() {
  document.querySelectorAll(".mostrar-senha").forEach((botao) => {
    botao.addEventListener("click", () => {
      const campo = document.getElementById(botao.dataset.alvo);
      const mostrar = campo.type === "password";
      campo.type = mostrar ? "text" : "password";
      botao.textContent = mostrar ? "Ocultar" : "Mostrar";
      botao.setAttribute("aria-pressed", String(mostrar));
      botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
    });
  });
}

function iniciarFormLogin() {
  const form = document.getElementById("form-login");
  const email = document.getElementById("login-email");
  const senha = document.getElementById("login-senha");
  const status = document.getElementById("status-login");
  let tentativas = 0;

  const lembrado = localStorage.getItem("marginalia-email");
  if (lembrado) { email.value = lembrado; document.getElementById("lembrar").checked = true; }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailOk = definirErro(email, EMAIL_VALIDO.test(email.value.trim()) ? "" : "Digite um e-mail válido.");
    const senhaOk = definirErro(senha, senha.value ? "" : "Digite sua senha.");
    if (!emailOk) { email.focus(); return; }
    if (!senhaOk) { senha.focus(); return; }

    if (tentativas >= 5) {
      status.className = "formulario__status erro";
      status.textContent = "Muitas tentativas. Aguarde alguns minutos ou redefina sua senha.";
      return;
    }

    const confere = email.value.trim().toLowerCase() === CONTA_DEMO.email && senha.value === CONTA_DEMO.senha;
    if (!confere) {
      tentativas++;
      status.className = "formulario__status erro";
      /* Mensagem genérica: não revela se o e-mail existe (boa prática de segurança) */
      status.textContent = "E-mail ou senha incorretos.";
      senha.value = "";
      senha.focus();
      return;
    }

    if (document.getElementById("lembrar").checked) localStorage.setItem("marginalia-email", email.value.trim());
    else localStorage.removeItem("marginalia-email");

    status.className = "formulario__status";
    status.textContent = `Olá, ${CONTA_DEMO.nome}! Redirecionando para a loja…`;
    setTimeout(() => { location.href = "index.html"; }, 1200);
  });

  document.getElementById("esqueci").addEventListener("click", (e) => {
    e.preventDefault();
    mostrarAviso("Se o e-mail estiver cadastrado, enviaremos um link de redefinição.");
  });
}

function iniciarFormCadastro() {
  const form = document.getElementById("form-cadastro");
  const nome = document.getElementById("cad-nome");
  const email = document.getElementById("cad-email");
  const senha = document.getElementById("cad-senha");
  const barra = document.getElementById("forca-barra");
  const textoForca = document.getElementById("forca-texto");

  senha.addEventListener("input", () => {
    if (!senha.value) {
      barra.style.width = "0";
      textoForca.textContent = "Use 8 ou mais caracteres, com letras e números.";
      return;
    }
    const forca = forcaDaSenha(senha.value);
    barra.style.width = forca.largura;
    barra.style.background = forca.cor;
    textoForca.textContent = `Força da senha: ${forca.rotulo}`;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const checagens = [
      [nome, nome.value.trim().split(/\s+/).length >= 2 ? "" : "Digite nome e sobrenome."],
      [email, EMAIL_VALIDO.test(email.value.trim()) ? "" : "Digite um e-mail válido."],
      [senha, senha.value.length >= 8 && /[a-z]/i.test(senha.value) && /\d/.test(senha.value)
        ? "" : "A senha precisa ter 8+ caracteres, com letras e números."],
    ];
    const invalido = checagens.map(([campo, msg]) => ({ campo, ok: definirErro(campo, msg) })).find((r) => !r.ok);
    if (invalido) { invalido.campo.focus(); return; }

    const status = document.getElementById("status-cadastro");
    const clube = document.getElementById("cad-clube").checked;
    status.className = "formulario__status";
    status.textContent = `Conta criada, ${nome.value.trim().split(" ")[0]}!${clube ? " Bem-vindo ao clube." : ""}`;
    form.reset();
    barra.style.width = "0";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarAcessibilidade();
  iniciarAbasLogin();
  iniciarMostrarSenha();
  iniciarFormLogin();
  iniciarFormCadastro();
});
