const formulario = document.querySelector("#consulta");
const tipo = document.querySelector("#tipo");
const filtros = document.querySelector("#filtros");
const token = document.querySelector("#token");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const limpar = document.querySelector("#limpar");
const exemplo = document.querySelector("#exemplo");
const instrucao = mensagem.textContent;

const rotulosFinanceiros = {
  "deletadoPor": "Excluído por",
  "usuarioRemocao": "Removido por",
  "id": "ID",
  "nome": "Nome",
  "ativo": "Status",
  "clinicaId": "ID da clínica",
  "valorDesconto": "Valor do desconto",
  "valorAcrescimo": "Valor do acréscimo",
  "lancamentoId": "ID do lançamento",
  "descricao": "Descrição",
  "valorPagar": "Valor a pagar",
  "valorPago": "Valor pago",
  "referencia": "Referência",
  "numeroParcelas": "Número de parcelas",
  "dataPagar": "Data a pagar",
  "dataBaixa": "Data da baixa",
  "mesAnoCompetencia": "Competência",
  "dateCreated": "Data de criação",
  "dateDelete": "Data de exclusão",
  "contaRestante": "Conta restante",
  "contaComRepeticao": "Conta recorrente",
  "numeroReferencia": "Número de referência",
  "idItemPlanoConta": "ID do item do plano de contas",
  "statusSync": "Status de sincronização",
  "vendaId": "ID da venda",
  "dataConta": "Data da conta",
  "procedimentoId": "ID do procedimento",
  "quantidade": "Quantidade",
  "executado": "Executado",
  "usuarioCadastroNome": "Nome do usuário de cadastro",
  "numeroNota": "Número da nota",
  "orcamentoId": "ID do orçamento",
  "valorTotal": "Valor total",
  "tipoDesconto": "Tipo de desconto",
  "tipoAcrescimo": "Tipo de acréscimo",
  "descontoInformado": "Desconto informado",
  "acrescimoInformado": "Acréscimo informado",
  "estornada": "Estornada",
  "oberservacao": "Observação",
  "dataPagamento": "Data do pagamento",
  "marcacaoId": "ID da marcação",
  "tipoConta": "Tipo de conta",
  "dataPagamentoFormatada": "Data do pagamento formatada",
  "version": "Versão",
  "idExterno": "ID externo",
  "produtoId": "ID do produto",
  "valor": "Valor",
  "especialidadeId": "ID da especialidade",
  "codMerge": "Código de mesclagem",
  "movementId": "ID do movimento",
  "contaFaturamentoConvenioId": "ID da conta de faturamento do convênio",
  "valorDescontoFormaPagamento": "Desconto da forma de pagamento",
  "valorAcrescimoFormaPagamento": "Acréscimo da forma de pagamento",
  "idVendaRemocao": "ID da venda de remoção",
  "lastUpdated": "Última atualização",
  "ultimaAlteracaoItem": "Última alteração de item",
  "totalLiquido": "Total líquido",
  "valorLiquido": "Valor líquido"
};

const itemExemplo = {id:301, nome:"Serviço de demonstração", quantidade:1, valor:150};
const exemplosFinanceiros = {
  "4": [
    {id:"601", descricao:"Recebimento de consulta", valorReceber:150, dataRemocao:"10/12/26 14:30:00", ativo:false},
    {id:"602", descricao:"Recebimento de procedimento", valorReceber:85.5, dataRemocao:"10/12/26 15:10:32", ativo:false}
  ],
  "2": {id:401, descricao:"Despesa de demonstração", valorPagar:75, valorPago:0, dataPagar:"2026-12-10", deletadoPor:"Usuário de Demonstração"},
  "8": {id:101, descricao:"Venda de demonstração", valorTotal:150, ativo:true, dataConta:"10/12/26", dateCreated:"10/12/26 14:30:00", ultimaAlteracaoItem:"10/12/26 15:10:32", usuarioCadastroNome:"Usuário de Demonstração"},
  "9": {...itemExemplo, vendaId:101, valorTotal:150},
  "10": {...itemExemplo, lastUpdated:"10/12/26 15:10:32", usuarioRemocao:"Usuário de Demonstração"},
};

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
    if (itemFinanceiro?.tabela && parametro.nome === "page") {
      const ajuda = document.createElement("small");
      ajuda.id = "ajuda-pagina";
      ajuda.textContent = "Deixe em branco para listar todas as páginas do período.";
      campo.setAttribute("aria-describedby", ajuda.id);
      filtros.append(ajuda);
    }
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

const moeda = new Intl.NumberFormat("pt-BR", {style:"currency", currency:"BRL"});

function statusAtivo(valor) {
  if (valor === true) return "Ativo";
  if (valor === false) return "Inativo";
  return "—";
}

function tabelaContas(registros) {
  const area = document.createElement("div");
  area.className = "tabela-contas";
  const tabela = document.createElement("table");
  tabela.setAttribute("aria-label", "Contas a receber inativas");
  const cabecalho = tabela.createTHead().insertRow();
  for (const rotulo of ["ID da conta", "Descrição", "Valor", "Data da inativação", "Status", "Ação"]) {
    const coluna = document.createElement("th");
    coluna.scope = "col";
    coluna.textContent = rotulo;
    cabecalho.append(coluna);
  }
  const corpo = tabela.createTBody();
  for (const conta of registros) {
    const linha = corpo.insertRow();
    const id = linha.insertCell();
    id.textContent = conta.id;
    linha.insertCell().textContent = conta.descricao || "—";
    linha.insertCell().textContent = typeof conta.valorReceber === "number" ? moeda.format(conta.valorReceber) : "—";
    linha.insertCell().textContent = conta.dataRemocao || "—";
    linha.insertCell().textContent = statusAtivo(conta.ativo);
    const copiar = document.createElement("button");
    copiar.type = "button";
    copiar.textContent = "Copiar ID";
    copiar.setAttribute("aria-label", "Copiar ID da conta " + conta.id);
    copiar.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(conta.id);
        informar("ID " + conta.id + " copiado.");
      } catch {
        const selecao = window.getSelection();
        if (selecao) {
          selecao.removeAllRanges();
          const intervalo = document.createRange();
          intervalo.selectNodeContents(id);
          selecao.addRange(intervalo);
        }
        informar("Copie o ID diretamente da tabela.");
      }
    });
    linha.insertCell().append(copiar);
  }
  area.append(tabela);
  return area;
}

function mostrarFinanceiro(registros, demonstracao = false) {
  resultado.replaceChildren();
  const resumo = registros.length ? registros.length + " registro(s) nesta resposta." : "Nenhum registro encontrado.";
  informar(demonstracao ? "Demonstração · " + financeiro[tipo.value].nome + " · " + resumo : resumo);
  if (financeiro[tipo.value].tabela) {
    if (registros.length) resultado.append(tabelaContas(registros));
    limpar.hidden = false;
    return;
  }
  for (const [indice, registro] of registros.entries()) {
    const artigo = document.createElement("article");
    const titulo = document.createElement("h3");
    titulo.textContent = "Registro " + (indice + 1);
    const campos = financeiro[tipo.value].campos
      .filter(chave => Object.hasOwn(registro, chave))
      .map(chave => ({rotulo: rotulosFinanceiros[chave], valor: chave === "ativo" ? statusAtivo(registro[chave]) : registro[chave]}));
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
  token.value = "";
  if (Object.hasOwn(financeiro, tipo.value)) {
    const dados = exemplosFinanceiros[tipo.value];
    mostrarFinanceiro(Array.isArray(dados) ? dados : [dados], true);
    return;
  }
  filtros.querySelector("input").value = "101";
  mostrarRegistro("101", catalogo[tipo.value].campos, true);
});

limpar.addEventListener("click", () => {
  token.value = "";
  mostrarFiltros();
  (filtros.querySelector("input, select") ?? token).focus();
});
