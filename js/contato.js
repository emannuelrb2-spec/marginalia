// formulario de contato
// coloquei novalidate no html pra fazer a validacao aqui com mensagem em portugues
// o erro fica ligado no campo (aria-describedby) e o foco vai pro primeiro campo errado

const REGRAS_CONTATO = {
  nome: (v) => (v.trim().length >= 3 ? "" : "Digite seu nome (mínimo 3 letras)."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Digite um e-mail válido, como nome@exemplo.com."),
  mensagem: (v) => {
    const tamanho = v.trim().length;
    if (tamanho < 10) return "Escreva uma mensagem com pelo menos 10 caracteres.";
    if (tamanho > 500) return "A mensagem pode ter no máximo 500 caracteres.";
    return "";
  },
};

function validarCampo(campo, regra) {
  const erro = regra(campo.value);
  const saida = document.getElementById(`erro-${campo.id}`);
  campo.setAttribute("aria-invalid", String(Boolean(erro)));
  if (saida) saida.textContent = erro;
  return !erro;
}

function iniciarContato() {
  const form = document.getElementById("form-contato");
  if (!form) return;
  const status = document.getElementById("status-contato");
  const mensagem = document.getElementById("mensagem");
  const contador = document.getElementById("contador-mensagem");

  mensagem.addEventListener("input", () => { contador.textContent = mensagem.value.length; });

  /* Valida ao sair do campo (blur), não a cada tecla — menos interrupção */
  Object.keys(REGRAS_CONTATO).forEach((nome) => {
    const campo = form.elements[nome];
    campo.addEventListener("blur", () => { if (campo.value) validarCampo(campo, REGRAS_CONTATO[nome]); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const resultados = Object.entries(REGRAS_CONTATO).map(([nome, regra]) => ({
      campo: form.elements[nome],
      ok: validarCampo(form.elements[nome], regra),
    }));
    const primeiroErro = resultados.find((r) => !r.ok);

    if (primeiroErro) {
      status.className = "formulario__status erro";
      status.textContent = "Confira os campos destacados.";
      primeiroErro.campo.focus();
      return;
    }

    /* Projeto acadêmico: não há servidor. Simulamos o envio. */
    const botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.textContent = "Enviando…";
    setTimeout(() => {
      const nome = form.elements.nome.value.trim().split(" ")[0];
      form.reset();
      contador.textContent = "0";
      botao.disabled = false;
      botao.textContent = "Enviar mensagem";
      status.className = "formulario__status";
      status.textContent = `Obrigado, ${nome}! Respondemos em até 1 dia útil.`;
    }, 900);
  });
}
