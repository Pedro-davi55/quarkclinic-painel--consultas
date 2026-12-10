const formulario = document.querySelector("#consulta");
const tipo = document.querySelector("#tipo");
const registro = document.querySelector("#registro");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const limpar = document.querySelector("#limpar");
const atalhos = document.querySelector("#atalhos");
const instrucao = mensagem.textContent;

function destacarTipo() {
  for (const botao of atalhos.children) {
    botao.setAttribute("aria-pressed", String(botao.value === tipo.value));
  }
}

for (const [codigo, item] of Object.entries(catalogo)) {
  tipo.add(new Option(item.nome, codigo));
  const botao = document.createElement("button");
  botao.type = "button";
  botao.value = codigo;
  botao.textContent = item.nome;
  botao.addEventListener("click", () => {
    tipo.value = codigo;
    destacarTipo();
    registro.focus();
  });
  atalhos.append(botao);
}
destacarTipo();
tipo.addEventListener("change", destacarTipo);

function informar(texto, erro = false) {
  mensagem.textContent = texto;
  mensagem.classList.toggle("erro", erro);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const item = catalogo[tipo.value];
  const numero = BigInt(registro.value);
  resultado.replaceChildren();
  resultado.hidden = true;
  limpar.hidden = false;
  if (numero <= 0n || numero >= BigInt(item.limite)) {
    informar("Informe um ID inteiro positivo dentro do limite da consulta.", true);
    registro.focus();
    return;
  }
  const id = String(numero);
  for (const campo of [{rotulo:"ID", valor:id}, ...item.campos]) {
    const bloco = document.createElement("div");
    const rotulo = document.createElement("dt");
    const valor = document.createElement("dd");
    rotulo.textContent = campo.rotulo;
    valor.textContent = campo.valor;
    bloco.append(rotulo, valor);
    resultado.append(bloco);
  }
  resultado.hidden = false;
  informar(item.nome + " · ID " + id);
});

document.querySelector("#exemplo").addEventListener("click", () => {
  registro.value = "101";
  formulario.requestSubmit();
});

limpar.addEventListener("click", () => {
  resultado.replaceChildren();
  resultado.hidden = true;
  limpar.hidden = true;
  informar(instrucao);
  registro.value = "";
  registro.focus();
});
