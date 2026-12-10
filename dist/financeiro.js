const financeForm = document.querySelector("#finance-form");
const financeTipo = document.querySelector("#finance-tipo");
const financeParametros = document.querySelector("#finance-parametros");
const financeToken = document.querySelector("#finance-token");
const financeMensagem = document.querySelector("#finance-mensagem");
const financeResultados = document.querySelector("#finance-resultados");

for (const [codigo, consulta] of Object.entries(financeiro)) {
  financeTipo.add(new Option(consulta.nome, codigo));
}

function mostrarFiltros() {
  financeParametros.replaceChildren();
  for (const parametro of financeiro[financeTipo.value].parametros) {
    const label = document.createElement("label");
    const campo = document.createElement(parametro.tipo === "boolean" ? "select" : "input");
    campo.id = "finance-" + parametro.nome;
    campo.name = parametro.nome;
    campo.required = parametro.obrigatorio;
    label.htmlFor = campo.id;
    label.textContent = parametro.rotulo + (campo.required ? " *" : "");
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
    financeParametros.append(label, campo);
  }
}

function mostrarRegistro(registro, indice) {
  const artigo = document.createElement("article");
  const titulo = document.createElement("h4");
  titulo.textContent = "Registro " + (indice + 1);
  const lista = document.createElement("dl");
  for (const [chave, valor] of Object.entries(registro)) {
    const grupo = document.createElement("div");
    const rotulo = document.createElement("dt");
    const descricao = document.createElement("dd");
    const texto = chave.replace(/([a-z])([A-Z])/g, "$1 $2");
    rotulo.textContent = texto[0].toUpperCase() + texto.slice(1);
    descricao.textContent = typeof valor === "boolean" ? (valor ? "Sim" : "Não") : valor;
    grupo.append(rotulo, descricao);
    lista.append(grupo);
  }
  artigo.append(titulo, lista);
  financeResultados.append(artigo);
}

financeTipo.addEventListener("change", mostrarFiltros);
mostrarFiltros();

financeForm.addEventListener("submit", async evento => {
  evento.preventDefault();
  const filtros = Object.fromEntries(new FormData(financeForm));
  const dados = {tipo:financeTipo.value, filtros, token:financeToken.value.trim()};
  financeToken.value = "";
  const controles = Array.from(financeForm.elements);
  controles.forEach(campo => { campo.disabled = true; });
  financeResultados.replaceChildren();
  financeMensagem.textContent = "Consultando o QuarkClinic…";
  try {
    const resposta = await fetch("/api/financeiro", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(dados)
    });
    const resultado = await resposta.json();
    if (!resposta.ok) {
      financeMensagem.textContent = resultado.erro;
      return;
    }
    financeMensagem.textContent = resultado.registros.length
      ? resultado.registros.length + " registro(s) nesta resposta."
      : "Nenhum registro encontrado.";
    resultado.registros.forEach(mostrarRegistro);
  } catch {
    financeMensagem.textContent = "Não foi possível concluir a consulta. Tente novamente.";
  } finally {
    controles.forEach(campo => { campo.disabled = false; });
  }
});
