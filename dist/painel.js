const formulario = document.querySelector("#consulta");
const tipo = document.querySelector("#tipo");
const filtros = document.querySelector("#filtros");
const token = document.querySelector("#token");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const limpar = document.querySelector("#limpar");
const exemplo = document.querySelector("#exemplo");
const instrucao = mensagem.textContent;

for (const [rotulo, opcoes] of [["Atendimento", catalogo], ["Financeiro", financeiro]]) {
  const grupo = document.createElement("optgroup");
  grupo.label = rotulo;
  for (const [codigo, consulta] of Object.entries(opcoes)) {
    grupo.append(new Option(consulta.nome, codigo));
  }
  tipo.append(grupo);
}

function informar(texto, erro = false) {
  mensagem.textContent = texto;
  mensagem.classList.toggle("erro", erro);
}

function mostrarFiltros() {
  const itemFinanceiro = financeiro[tipo.value];
  filtros.replaceChildren();
  exemplo.hidden = Boolean(itemFinanceiro);
  const parametros = itemFinanceiro?.parametros ?? [
    {nome:"id", rotulo:"ID do registro", tipo:"integer", obrigatorio:true}
  ];
  for (const parametro of parametros) {
    const label = document.createElement("label");
    const campo = document.createElement(parametro.tipo === "boolean" ? "select" : "input");
    campo.id = "filtro-" + parametro.nome;
    campo.name = parametro.nome;
    campo.required = parametro.obrigatorio;
    label.htmlFor = campo.id;
    label.textContent = parametro.rotulo;
    if (parametro.tipo === "boolean") {
      campo.add(new Option("Padrão da API", ""));
      campo.add(new Option("Sim", "true"));
      campo.add(new Option("Não", "false"));
    } else if (parametro.tipo === "date") {
      campo.type = "date";
    } else {
      campo.inputMode = "numeric";
      campo.pattern = "[0-9]{1,19}";
      campo.maxLength = 19;
    }
    filtros.append(label, campo);
  }
  resultado.replaceChildren();
  limpar.hidden = true;
  informar(instrucao);
}

function criarLista(campos) {
  const lista = document.createElement("dl");
  for (const {rotulo, valor} of campos) {
    const bloco = document.createElement("div");
    const termo = document.createElement("dt");
    const descricao = document.createElement("dd");
    termo.textContent = rotulo;
    descricao.textContent = typeof valor === "boolean" ? (valor ? "Sim" : "Não") : valor;
    bloco.append(termo, descricao);
    lista.append(bloco);
  }
  return lista;
}

function mostrarRegistro(id, campos, demo = false) {
  informar(catalogo[tipo.value].nome + " · ID " + id + (demo ? " · Demonstração" : ""));
  resultado.replaceChildren(criarLista([{rotulo:"ID", valor:id}, ...campos]));
  limpar.hidden = false;
}

function mostrarFinanceiro(registros) {
  informar(registros.length ? registros.length + " registro(s) nesta resposta." : "Nenhum registro encontrado.");
  for (const [indice, registro] of registros.entries()) {
    const artigo = document.createElement("article");
    const titulo = document.createElement("h3");
    titulo.textContent = "Registro " + (indice + 1);
    const campos = Object.entries(registro).map(([chave, valor]) => {
      const texto = chave.replace(/([a-z])([A-Z])/g, "$1 $2");
      const rotulo = chave === "usuarioCadastroNome" ? "Nome do usuário de cadastro" : texto.charAt(0).toUpperCase() + texto.slice(1);
      return {rotulo, valor};
    });
    artigo.append(titulo, criarLista(campos));
    resultado.append(artigo);
  }
  limpar.hidden = false;
}

tipo.addEventListener("change", mostrarFiltros);
if (location.hash === "#financeiro") tipo.value = Object.keys(financeiro)[0];
mostrarFiltros();

formulario.addEventListener("submit", async evento => {
  evento.preventDefault();
  const valores = Object.fromEntries(new FormData(formulario));
  const codigo = tipo.value;
  const modoFinanceiro = Object.hasOwn(financeiro, codigo);
  const chave = token.value.trim();
  if (!chave) {
    informar("Informe o token da organização.", true);
    token.focus();
    return;
  }
  const dados = modoFinanceiro
    ? {tipo:codigo, filtros:valores, token:chave}
    : {tipo:codigo, id:valores.id, token:chave};
  token.value = "";
  const controles = Array.from(formulario.elements);
  controles.forEach(campo => { campo.disabled = true; });
  resultado.replaceChildren();
  limpar.hidden = true;
  informar("Consultando o QuarkClinic…");
  try {
    const resposta = await fetch(modoFinanceiro ? "/api/financeiro" : "/api/consulta", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(dados)
    });
    const conteudo = await resposta.json();
    if (!resposta.ok) {
      informar(conteudo.erro, true);
      return;
    }
    if (modoFinanceiro) mostrarFinanceiro(conteudo.registros);
    else mostrarRegistro(String(BigInt(valores.id)), conteudo.campos);
  } catch {
    informar("Não foi possível concluir a consulta. Tente novamente.", true);
  } finally {
    controles.forEach(campo => { campo.disabled = false; });
  }
});

exemplo.addEventListener("click", () => {
  filtros.querySelector("input").value = "101";
  token.value = "";
  mostrarRegistro("101", catalogo[tipo.value].campos, true);
});

limpar.addEventListener("click", () => {
  token.value = "";
  mostrarFiltros();
  (filtros.querySelector("input, select") ?? token).focus();
});
