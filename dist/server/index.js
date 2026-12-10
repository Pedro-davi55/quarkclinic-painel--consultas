const assets = {"/": ["text/html", "<!doctype html>\n<html lang=\"pt-BR\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Painel QuarkClinic</title>\n<link rel=\"stylesheet\" href=\"estilos.css\">\n<script defer src=\"catalogo.js\"></script>\n<script defer src=\"finance-catalogo.js\"></script>\n<script defer src=\"painel.js\"></script>\n</head>\n<body>\n<header><div class=\"marca\"><span aria-hidden=\"true\">Q</span><strong>QuarkClinic</strong></div><p>Consultas por ID</p></header>\n<main>\n<section class=\"intro\">\n  <p>Atendimento</p>\n  <h1>Painel de consultas</h1>\n  <p>Consulte registros de atendimento e do financeiro.</p>\n</section>\n<section class=\"bloco-consultas\" aria-label=\"Consultas do QuarkClinic\">\n  <div class=\"painel\">\n    <form id=\"consulta\">\n      <h2>Nova consulta</h2>\n      <label for=\"tipo\">Tipo de registro</label>\n      <select id=\"tipo\" required></select>\n      <div id=\"filtros\"></div>\n      <label for=\"token\">Token da organização</label>\n      <input id=\"token\" type=\"password\" maxlength=\"4096\" autocomplete=\"off\" spellcheck=\"false\" required>\n      <button class=\"principal\">Consultar</button>\n      <button id=\"exemplo\" type=\"button\" class=\"secundario\">Testar com dados fictícios</button>\n    </form>\n    <section class=\"resultado\" aria-labelledby=\"titulo-resultado\">\n      <div class=\"linha\"><h2 id=\"titulo-resultado\">Resultado</h2><button id=\"limpar\" type=\"button\" class=\"secundario\" hidden>Limpar</button></div>\n      <p id=\"mensagem\" role=\"status\">Selecione o tipo de consulta e preencha os campos.</p>\n      <div id=\"resultado\"></div>\n    </section>\n  </div>\n</section>\n</main>\n</body>\n</html>\n"], "/estilos.css": ["text/css", ":root{font-family:system-ui,sans-serif;color:#152d3c;background:#f2f6f8;line-height:1.5;color-scheme:light}\n*{box-sizing:border-box}\nbody{margin:0}\nheader{background:#102c3d;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:1rem max(1.25rem,calc((100% - 72rem)/2));gap:1rem}\nheader p{margin:0;padding:.25rem .75rem;border-radius:2rem;background:#28495a;color:#d0f4ed;font-size:.875rem}\n.marca{display:flex;align-items:center;gap:.75rem;font-size:1.125rem}\n.marca span{display:grid;place-items:center;border-radius:.625rem;width:2.5rem;height:2.5rem;background:#72e0ca;color:#102c3d;font-weight:800}\nmain{width:min(72rem,calc(100% - 2.5rem));margin:2rem auto 4rem}\n.intro{background:#15394a;color:#fff;padding:clamp(1.25rem,4vw,2.75rem);border-radius:1rem;margin-bottom:1.75rem}\n.intro p{margin:0;color:#d5e6eb}\n.intro p:first-child{color:#8fe4d1;font-weight:650}\nh1{font-size:clamp(2rem,5vw,3.25rem);line-height:1.08;margin:.5rem 0 .75rem;letter-spacing:-.045em}\nh2{font-size:1.125rem;margin:0 0 .75rem}\nbutton,input,select{font:inherit;border:1px solid #b5c8d1;border-radius:.55rem}\nbutton{cursor:pointer;background:#fff;color:#16394a;padding:.6rem .75rem;font-weight:650}\nbutton:hover,button[aria-pressed=true]{background:#e0f5ef;border-color:#198a76}\n:focus-visible{outline:3px solid #138772;outline-offset:3px}\n.painel{display:grid;grid-template-columns:minmax(17rem,1fr) minmax(0,1.65fr);gap:1rem;align-items:start}\nform,.resultado{background:white;border:1px solid #d5e1e7;border-radius:1rem;padding:1.25rem}\nlabel{display:block;margin-top:.85rem;font-weight:650;font-size:.9rem}\nselect,input{width:100%;padding:.625rem;margin-top:.25rem;background:white;color:#152d3c}\ndt{font-size:.875rem;color:#496472}\n.principal{background:#087665;color:white;border-color:#087665}\n.principal:hover{background:#065d51;color:white}\n.secundario{background:transparent;border-color:transparent;color:#086554}\n.linha{display:flex;justify-content:space-between;align-items:baseline;gap:.5rem}\n.resultado p{margin:.25rem 0 .5rem}\n.erro{color:#a22b24}\ndl{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;margin:.75rem 0 0}\ndl div{background:#f0f6f7;border-radius:.5rem;padding:.625rem;overflow-wrap:anywhere}\ndd{margin:.15rem 0 0;font-weight:650}\n[hidden]{display:none!important}\n@media(max-width:44rem){.painel{grid-template-columns:1fr}main{margin-top:1rem}}\n.bloco-consultas{background:white;border:1px solid #d5e1e7;border-radius:1rem;padding:clamp(.75rem,3vw,1.5rem)}\n.bloco-consultas form,.bloco-consultas .resultado{background:#f7fafb}\nform .principal, #exemplo{margin-top:1rem}\n#resultado article{margin-top:1rem;border-top:1px solid #d5e1e7;padding-top:.75rem}\n#resultado h3{margin:0;font-size:1rem}\n\n.tabela-contas{overflow-x:auto}\n.tabela-contas table{width:100%;border-collapse:collapse;text-align:left}\n.tabela-contas th,.tabela-contas td{padding:.65rem .5rem;border-bottom:1px solid #d5e1e7}\n.tabela-contas th{font-size:.9rem;background:#eef5f7}\n.tabela-contas td:nth-child(3),.tabela-contas button{white-space:nowrap}\n.tabela-contas button{padding:.35rem .55rem}\n#ajuda-pagina{display:block;margin-top:.25rem;color:#496472}\n"], "/catalogo.js": ["text/javascript", "const catalogo = {\"agendamento\": {\"nome\": \"Agendamento\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Status\", \"valor\": \"CONFIRMADO\"}, {\"rotulo\": \"Data do agendamento\", \"valor\": \"2026-11-18\"}, {\"rotulo\": \"Horário\", \"valor\": \"09:30\"}, {\"rotulo\": \"ID da agenda\", \"valor\": \"202\"}, {\"rotulo\": \"Clínica\", \"valor\": \"Clínica Exemplo\"}, {\"rotulo\": \"ID do profissional\", \"valor\": \"303\"}, {\"rotulo\": \"ID do procedimento\", \"valor\": \"404\"}, {\"rotulo\": \"Meio de agendamento\", \"valor\": \"Recepção\"}]}, \"agenda\": {\"nome\": \"Agenda\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Agenda Exemplo\"}, {\"rotulo\": \"Status\", \"valor\": \"Ativo\"}, {\"rotulo\": \"ID da clínica\", \"valor\": \"505\"}, {\"rotulo\": \"ID do profissional\", \"valor\": \"303\"}, {\"rotulo\": \"Abertura\", \"valor\": \"08:00\"}, {\"rotulo\": \"Fechamento\", \"valor\": \"17:00\"}, {\"rotulo\": \"Telemedicina\", \"valor\": false}, {\"rotulo\": \"Última atualização\", \"valor\": \"10/12/26 14:30:00\"}, {\"rotulo\": \"Última atualização\", \"valor\": \"10/12/26 14:30:00\"}]}, \"paciente\": {\"nome\": \"Paciente\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Paciente de Demonstração\"}, {\"rotulo\": \"ID da clínica de origem\", \"valor\": \"505\"}, {\"rotulo\": \"Cadastro criado em\", \"valor\": \"2026-11-03\"}, {\"rotulo\": \"Última atualização\", \"valor\": \"18/11/26\"}]}, \"procedimento\": {\"nome\": \"Procedimento\", \"limite\": \"2147483648\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Consulta de Demonstração\"}, {\"rotulo\": \"Status\", \"valor\": \"Ativo\"}, {\"rotulo\": \"Cadastro criado em\", \"valor\": \"2026-11-01\"}]}};\n"], "/painel.js": ["text/javascript", "const formulario = document.querySelector(\"#consulta\");\nconst tipo = document.querySelector(\"#tipo\");\nconst filtros = document.querySelector(\"#filtros\");\nconst token = document.querySelector(\"#token\");\nconst mensagem = document.querySelector(\"#mensagem\");\nconst resultado = document.querySelector(\"#resultado\");\nconst limpar = document.querySelector(\"#limpar\");\nconst exemplo = document.querySelector(\"#exemplo\");\nconst instrucao = mensagem.textContent;\n\nconst rotulosFinanceiros = {\n  \"deletadoPor\": \"Excluído por\",\n  \"usuarioRemocao\": \"Removido por\",\n  \"id\": \"ID\",\n  \"nome\": \"Nome\",\n  \"ativo\": \"Status\",\n  \"clinicaId\": \"ID da clínica\",\n  \"valorDesconto\": \"Valor do desconto\",\n  \"valorAcrescimo\": \"Valor do acréscimo\",\n  \"lancamentoId\": \"ID do lançamento\",\n  \"descricao\": \"Descrição\",\n  \"valorPagar\": \"Valor a pagar\",\n  \"valorPago\": \"Valor pago\",\n  \"referencia\": \"Referência\",\n  \"numeroParcelas\": \"Número de parcelas\",\n  \"dataPagar\": \"Data a pagar\",\n  \"dataBaixa\": \"Data da baixa\",\n  \"mesAnoCompetencia\": \"Competência\",\n  \"dateCreated\": \"Data de criação\",\n  \"dateDelete\": \"Data de exclusão\",\n  \"contaRestante\": \"Conta restante\",\n  \"contaComRepeticao\": \"Conta recorrente\",\n  \"numeroReferencia\": \"Número de referência\",\n  \"idItemPlanoConta\": \"ID do item do plano de contas\",\n  \"statusSync\": \"Status de sincronização\",\n  \"vendaId\": \"ID da venda\",\n  \"dataConta\": \"Data da conta\",\n  \"procedimentoId\": \"ID do procedimento\",\n  \"quantidade\": \"Quantidade\",\n  \"executado\": \"Executado\",\n  \"usuarioCadastroNome\": \"Nome do usuário de cadastro\",\n  \"numeroNota\": \"Número da nota\",\n  \"orcamentoId\": \"ID do orçamento\",\n  \"valorTotal\": \"Valor total\",\n  \"tipoDesconto\": \"Tipo de desconto\",\n  \"tipoAcrescimo\": \"Tipo de acréscimo\",\n  \"descontoInformado\": \"Desconto informado\",\n  \"acrescimoInformado\": \"Acréscimo informado\",\n  \"estornada\": \"Estornada\",\n  \"oberservacao\": \"Observação\",\n  \"dataPagamento\": \"Data do pagamento\",\n  \"marcacaoId\": \"ID da marcação\",\n  \"tipoConta\": \"Tipo de conta\",\n  \"dataPagamentoFormatada\": \"Data do pagamento formatada\",\n  \"version\": \"Versão\",\n  \"idExterno\": \"ID externo\",\n  \"produtoId\": \"ID do produto\",\n  \"valor\": \"Valor\",\n  \"especialidadeId\": \"ID da especialidade\",\n  \"codMerge\": \"Código de mesclagem\",\n  \"movementId\": \"ID do movimento\",\n  \"contaFaturamentoConvenioId\": \"ID da conta de faturamento do convênio\",\n  \"valorDescontoFormaPagamento\": \"Desconto da forma de pagamento\",\n  \"valorAcrescimoFormaPagamento\": \"Acréscimo da forma de pagamento\",\n  \"idVendaRemocao\": \"ID da venda de remoção\",\n  \"lastUpdated\": \"Última atualização\",\n  \"ultimaAlteracaoItem\": \"Última alteração de item\",\n  \"totalLiquido\": \"Total líquido\",\n  \"valorLiquido\": \"Valor líquido\"\n};\n\nconst itemExemplo = {id:301, nome:\"Serviço de demonstração\", quantidade:1, valor:150};\nconst exemplosFinanceiros = {\n  \"4\": [\n    {id:\"601\", descricao:\"Recebimento de consulta\", valorReceber:150, dataRemocao:\"10/12/26 14:30:00\", ativo:false},\n    {id:\"602\", descricao:\"Recebimento de procedimento\", valorReceber:85.5, dataRemocao:\"10/12/26 15:10:32\", ativo:false}\n  ],\n  \"2\": {id:401, descricao:\"Despesa de demonstração\", valorPagar:75, valorPago:0, dataPagar:\"2026-12-10\", deletadoPor:\"Usuário de Demonstração\"},\n  \"8\": {id:101, descricao:\"Venda de demonstração\", valorTotal:150, ativo:true, dataConta:\"10/12/26\", dateCreated:\"10/12/26 14:30:00\", ultimaAlteracaoItem:\"10/12/26 15:10:32\", usuarioCadastroNome:\"Usuário de Demonstração\"},\n  \"9\": {...itemExemplo, vendaId:101, valorTotal:150},\n  \"10\": {...itemExemplo, lastUpdated:\"10/12/26 15:10:32\", usuarioRemocao:\"Usuário de Demonstração\"},\n};\n\nfor (const [rotulo, opcoes] of [[\"Atendimento\", catalogo], [\"Financeiro\", financeiro]]) {\n  const grupo = document.createElement(\"optgroup\");\n  grupo.label = rotulo;\n  for (const [codigo, consulta] of Object.entries(opcoes)) {\n    grupo.append(new Option(consulta.nome, codigo));\n  }\n  tipo.append(grupo);\n}\n\nfunction informar(texto, erro = false) {\n  mensagem.textContent = texto;\n  mensagem.classList.toggle(\"erro\", erro);\n}\n\nfunction mostrarFiltros() {\n  const itemFinanceiro = financeiro[tipo.value];\n  filtros.replaceChildren();\n  const parametros = itemFinanceiro?.parametros ?? [\n    {nome:\"id\", rotulo:\"ID do registro\", tipo:\"integer\", obrigatorio:true}\n  ];\n  for (const parametro of parametros) {\n    const label = document.createElement(\"label\");\n    const campo = document.createElement(parametro.tipo === \"boolean\" ? \"select\" : \"input\");\n    campo.id = \"filtro-\" + parametro.nome;\n    campo.name = parametro.nome;\n    campo.required = parametro.obrigatorio;\n    label.htmlFor = campo.id;\n    label.textContent = parametro.rotulo;\n    if (parametro.tipo === \"boolean\") {\n      campo.add(new Option(\"Padrão da API\", \"\"));\n      campo.add(new Option(\"Sim\", \"true\"));\n      campo.add(new Option(\"Não\", \"false\"));\n    } else if (parametro.tipo === \"date\") {\n      campo.type = \"date\";\n    } else {\n      campo.inputMode = \"numeric\";\n      campo.pattern = \"[0-9]{1,19}\";\n      campo.maxLength = 19;\n    }\n    filtros.append(label, campo);\n    if (itemFinanceiro?.tabela && parametro.nome === \"page\") {\n      const ajuda = document.createElement(\"small\");\n      ajuda.id = \"ajuda-pagina\";\n      ajuda.textContent = \"Deixe em branco para listar todas as páginas do período.\";\n      campo.setAttribute(\"aria-describedby\", ajuda.id);\n      filtros.append(ajuda);\n    }\n  }\n  resultado.replaceChildren();\n  limpar.hidden = true;\n  informar(instrucao);\n}\n\nfunction criarLista(campos) {\n  const lista = document.createElement(\"dl\");\n  for (const {rotulo, valor} of campos) {\n    const bloco = document.createElement(\"div\");\n    const termo = document.createElement(\"dt\");\n    const descricao = document.createElement(\"dd\");\n    termo.textContent = rotulo;\n    descricao.textContent = typeof valor === \"boolean\" ? (valor ? \"Sim\" : \"Não\") : valor;\n    bloco.append(termo, descricao);\n    lista.append(bloco);\n  }\n  return lista;\n}\n\nfunction mostrarRegistro(id, campos, demo = false) {\n  informar(catalogo[tipo.value].nome + \" · ID \" + id + (demo ? \" · Demonstração\" : \"\"));\n  resultado.replaceChildren(criarLista([{rotulo:\"ID\", valor:id}, ...campos]));\n  limpar.hidden = false;\n}\n\nconst moeda = new Intl.NumberFormat(\"pt-BR\", {style:\"currency\", currency:\"BRL\"});\n\nfunction statusAtivo(valor) {\n  if (valor === true) return \"Ativo\";\n  if (valor === false) return \"Inativo\";\n  return \"—\";\n}\n\nfunction tabelaContas(registros) {\n  const area = document.createElement(\"div\");\n  area.className = \"tabela-contas\";\n  const tabela = document.createElement(\"table\");\n  tabela.setAttribute(\"aria-label\", \"Contas a receber inativas\");\n  const cabecalho = tabela.createTHead().insertRow();\n  for (const rotulo of [\"ID da conta\", \"Descrição\", \"Valor\", \"Data da inativação\", \"Status\", \"Ação\"]) {\n    const coluna = document.createElement(\"th\");\n    coluna.scope = \"col\";\n    coluna.textContent = rotulo;\n    cabecalho.append(coluna);\n  }\n  const corpo = tabela.createTBody();\n  for (const conta of registros) {\n    const linha = corpo.insertRow();\n    const id = linha.insertCell();\n    id.textContent = conta.id;\n    linha.insertCell().textContent = conta.descricao || \"—\";\n    linha.insertCell().textContent = typeof conta.valorReceber === \"number\" ? moeda.format(conta.valorReceber) : \"—\";\n    linha.insertCell().textContent = conta.dataRemocao || \"—\";\n    linha.insertCell().textContent = statusAtivo(conta.ativo);\n    const copiar = document.createElement(\"button\");\n    copiar.type = \"button\";\n    copiar.textContent = \"Copiar ID\";\n    copiar.setAttribute(\"aria-label\", \"Copiar ID da conta \" + conta.id);\n    copiar.addEventListener(\"click\", async () => {\n      try {\n        await navigator.clipboard.writeText(conta.id);\n        informar(\"ID \" + conta.id + \" copiado.\");\n      } catch {\n        const selecao = window.getSelection();\n        if (selecao) {\n          selecao.removeAllRanges();\n          const intervalo = document.createRange();\n          intervalo.selectNodeContents(id);\n          selecao.addRange(intervalo);\n        }\n        informar(\"Copie o ID diretamente da tabela.\");\n      }\n    });\n    linha.insertCell().append(copiar);\n  }\n  area.append(tabela);\n  return area;\n}\n\nfunction mostrarFinanceiro(registros, demonstracao = false) {\n  resultado.replaceChildren();\n  const resumo = registros.length ? registros.length + \" registro(s) nesta resposta.\" : \"Nenhum registro encontrado.\";\n  informar(demonstracao ? \"Demonstração · \" + financeiro[tipo.value].nome + \" · \" + resumo : resumo);\n  if (financeiro[tipo.value].tabela) {\n    if (registros.length) resultado.append(tabelaContas(registros));\n    limpar.hidden = false;\n    return;\n  }\n  for (const [indice, registro] of registros.entries()) {\n    const artigo = document.createElement(\"article\");\n    const titulo = document.createElement(\"h3\");\n    titulo.textContent = \"Registro \" + (indice + 1);\n    const campos = financeiro[tipo.value].campos\n      .filter(chave => Object.hasOwn(registro, chave))\n      .map(chave => ({rotulo: rotulosFinanceiros[chave], valor: chave === \"ativo\" ? statusAtivo(registro[chave]) : registro[chave]}));\n    artigo.append(titulo, criarLista(campos));\n    resultado.append(artigo);\n  }\n  limpar.hidden = false;\n}\n\ntipo.addEventListener(\"change\", mostrarFiltros);\nif (location.hash === \"#financeiro\") tipo.value = Object.keys(financeiro)[0];\nmostrarFiltros();\n\nformulario.addEventListener(\"submit\", async evento => {\n  evento.preventDefault();\n  const valores = Object.fromEntries(new FormData(formulario));\n  const codigo = tipo.value;\n  const modoFinanceiro = Object.hasOwn(financeiro, codigo);\n  const chave = token.value.trim();\n  if (!chave) {\n    informar(\"Informe o token da organização.\", true);\n    token.focus();\n    return;\n  }\n  const dados = modoFinanceiro\n    ? {tipo:codigo, filtros:valores, token:chave}\n    : {tipo:codigo, id:valores.id, token:chave};\n  token.value = \"\";\n  const controles = Array.from(formulario.elements);\n  controles.forEach(campo => { campo.disabled = true; });\n  resultado.replaceChildren();\n  limpar.hidden = true;\n  informar(\"Consultando o QuarkClinic…\");\n  try {\n    const resposta = await fetch(modoFinanceiro ? \"/api/financeiro\" : \"/api/consulta\", {\n      method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body:JSON.stringify(dados)\n    });\n    const conteudo = await resposta.json();\n    if (!resposta.ok) {\n      informar(conteudo.erro, true);\n      return;\n    }\n    if (modoFinanceiro) mostrarFinanceiro(conteudo.registros);\n    else mostrarRegistro(String(BigInt(valores.id)), conteudo.campos);\n  } catch {\n    informar(\"Não foi possível concluir a consulta. Tente novamente.\", true);\n  } finally {\n    controles.forEach(campo => { campo.disabled = false; });\n  }\n});\n\nexemplo.addEventListener(\"click\", () => {\n  token.value = \"\";\n  if (Object.hasOwn(financeiro, tipo.value)) {\n    const dados = exemplosFinanceiros[tipo.value];\n    mostrarFinanceiro(Array.isArray(dados) ? dados : [dados], true);\n    return;\n  }\n  filtros.querySelector(\"input\").value = \"101\";\n  mostrarRegistro(\"101\", catalogo[tipo.value].campos, true);\n});\n\nlimpar.addEventListener(\"click\", () => {\n  token.value = \"\";\n  mostrarFiltros();\n  (filtros.querySelector(\"input, select\") ?? token).focus();\n});\n"], "/finance-catalogo.js": ["text/javascript", "const financeiro = {\"10\": {\"campos\": [\"id\", \"version\", \"especialidadeId\", \"procedimentoId\", \"valor\", \"executado\", \"quantidade\", \"valorAcrescimo\", \"valorDesconto\", \"codMerge\", \"movementId\", \"acrescimoInformado\", \"descontoInformado\", \"contaFaturamentoConvenioId\", \"valorDescontoFormaPagamento\", \"valorAcrescimoFormaPagamento\", \"idVendaRemocao\", \"usuarioRemocao\", \"lastUpdated\", \"nome\", \"totalLiquido\", \"valorLiquido\"], \"nome\": \"Itens da venda (v1)\", \"parametros\": [{\"bits\": 32, \"caminho\": true, \"nome\": \"id\", \"obrigatorio\": true, \"rotulo\": \"ID da venda\", \"tipo\": \"integer\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"page\", \"obrigatorio\": false, \"rotulo\": \"Página\", \"tipo\": \"integer\"}], \"rota\": \"/v1/vendas/{id}/itens\"}, \"2\": {\"campos\": [\"id\", \"lancamentoId\", \"descricao\", \"valorPagar\", \"valorPago\", \"referencia\", \"numeroParcelas\", \"dataPagar\", \"dataBaixa\", \"mesAnoCompetencia\", \"dateCreated\", \"dateDelete\", \"deletadoPor\", \"contaRestante\", \"contaComRepeticao\", \"numeroReferencia\", \"idItemPlanoConta\", \"statusSync\"], \"nome\": \"Contas a pagar\", \"parametros\": [{\"bits\": 64, \"caminho\": false, \"nome\": \"clinica_id\", \"obrigatorio\": false, \"rotulo\": \"ID da clínica\", \"tipo\": \"integer\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataBaixaInicio\", \"obrigatorio\": false, \"rotulo\": \"Baixa inicial\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataInicio\", \"obrigatorio\": false, \"rotulo\": \"Data inicial\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataVencimentoInicio\", \"obrigatorio\": false, \"rotulo\": \"Vencimento inicial\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataBaixaFim\", \"obrigatorio\": false, \"rotulo\": \"Baixa final\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataFim\", \"obrigatorio\": false, \"rotulo\": \"Data final\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataVencimentoFim\", \"obrigatorio\": false, \"rotulo\": \"Vencimento final\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"page\", \"obrigatorio\": false, \"rotulo\": \"Página\", \"tipo\": \"integer\"}], \"rota\": \"/v1/contas/pagar\"}, \"4\": {\"campos\": [\"id\", \"descricao\", \"valorReceber\"], \"nome\": \"Contas a receber inativas\", \"parametros\": [{\"bits\": 32, \"caminho\": false, \"nome\": \"dataInicioRemocao\", \"obrigatorio\": true, \"rotulo\": \"Data inicial de inativação\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"dataFimRemocao\", \"obrigatorio\": true, \"rotulo\": \"Data final de inativação\", \"tipo\": \"date\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"page\", \"obrigatorio\": false, \"rotulo\": \"Página (opcional)\", \"tipo\": \"integer\"}], \"rota\": \"/v2/contas/receber/inativas\", \"tabela\": true}, \"8\": {\"campos\": [\"id\", \"version\", \"descricao\", \"numeroReferencia\", \"valorTotal\", \"tipoDesconto\", \"tipoAcrescimo\", \"tipoConta\", \"descontoInformado\", \"acrescimoInformado\", \"valorDesconto\", \"valorAcrescimo\", \"dataPagamento\", \"usuarioCadastroNome\", \"dataConta\", \"dateCreated\", \"ultimaAlteracaoItem\", \"ativo\", \"estornada\", \"idExterno\", \"numeroNota\", \"numeroParcelas\", \"oberservacao\", \"marcacaoId\", \"orcamentoId\", \"clinicaId\", \"dataPagamentoFormatada\"], \"nome\": \"Venda por ID\", \"parametros\": [{\"bits\": 32, \"caminho\": true, \"nome\": \"id\", \"obrigatorio\": true, \"rotulo\": \"ID da venda\", \"tipo\": \"integer\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"page\", \"obrigatorio\": false, \"rotulo\": \"Página\", \"tipo\": \"integer\"}], \"rota\": \"/v1/vendas/{id}\"}, \"9\": {\"campos\": [\"id\", \"vendaId\", \"procedimentoId\", \"produtoId\", \"nome\", \"quantidade\", \"executado\", \"acrescimoInformado\", \"descontoInformado\", \"valor\", \"valorTotal\"], \"nome\": \"Itens da venda (v2)\", \"parametros\": [{\"bits\": 64, \"caminho\": true, \"nome\": \"id\", \"obrigatorio\": true, \"rotulo\": \"ID da venda\", \"tipo\": \"integer\"}, {\"bits\": 32, \"caminho\": false, \"nome\": \"page\", \"obrigatorio\": false, \"rotulo\": \"Página\", \"tipo\": \"integer\"}], \"rota\": \"/v2/vendas/{id}/itens\"}};\n"]};
const financeiro = {"10": {"campos": ["id", "version", "especialidadeId", "procedimentoId", "valor", "executado", "quantidade", "valorAcrescimo", "valorDesconto", "codMerge", "movementId", "acrescimoInformado", "descontoInformado", "contaFaturamentoConvenioId", "valorDescontoFormaPagamento", "valorAcrescimoFormaPagamento", "idVendaRemocao", "usuarioRemocao", "lastUpdated", "nome", "totalLiquido", "valorLiquido"], "nome": "Itens da venda (v1)", "parametros": [{"bits": 32, "caminho": true, "nome": "id", "obrigatorio": true, "rotulo": "ID da venda", "tipo": "integer"}, {"bits": 32, "caminho": false, "nome": "page", "obrigatorio": false, "rotulo": "Página", "tipo": "integer"}], "rota": "/v1/vendas/{id}/itens"}, "2": {"campos": ["id", "lancamentoId", "descricao", "valorPagar", "valorPago", "referencia", "numeroParcelas", "dataPagar", "dataBaixa", "mesAnoCompetencia", "dateCreated", "dateDelete", "deletadoPor", "contaRestante", "contaComRepeticao", "numeroReferencia", "idItemPlanoConta", "statusSync"], "nome": "Contas a pagar", "parametros": [{"bits": 64, "caminho": false, "nome": "clinica_id", "obrigatorio": false, "rotulo": "ID da clínica", "tipo": "integer"}, {"bits": 32, "caminho": false, "nome": "dataBaixaInicio", "obrigatorio": false, "rotulo": "Baixa inicial", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "dataInicio", "obrigatorio": false, "rotulo": "Data inicial", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "dataVencimentoInicio", "obrigatorio": false, "rotulo": "Vencimento inicial", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "dataBaixaFim", "obrigatorio": false, "rotulo": "Baixa final", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "dataFim", "obrigatorio": false, "rotulo": "Data final", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "dataVencimentoFim", "obrigatorio": false, "rotulo": "Vencimento final", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "page", "obrigatorio": false, "rotulo": "Página", "tipo": "integer"}], "rota": "/v1/contas/pagar"}, "4": {"campos": ["id", "descricao", "valorReceber"], "nome": "Contas a receber inativas", "parametros": [{"bits": 32, "caminho": false, "nome": "dataInicioRemocao", "obrigatorio": true, "rotulo": "Data inicial de inativação", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "dataFimRemocao", "obrigatorio": true, "rotulo": "Data final de inativação", "tipo": "date"}, {"bits": 32, "caminho": false, "nome": "page", "obrigatorio": false, "rotulo": "Página (opcional)", "tipo": "integer"}], "rota": "/v2/contas/receber/inativas", "tabela": true}, "8": {"campos": ["id", "version", "descricao", "numeroReferencia", "valorTotal", "tipoDesconto", "tipoAcrescimo", "tipoConta", "descontoInformado", "acrescimoInformado", "valorDesconto", "valorAcrescimo", "dataPagamento", "usuarioCadastroNome", "dataConta", "dateCreated", "ultimaAlteracaoItem", "ativo", "estornada", "idExterno", "numeroNota", "numeroParcelas", "oberservacao", "marcacaoId", "orcamentoId", "clinicaId", "dataPagamentoFormatada"], "nome": "Venda por ID", "parametros": [{"bits": 32, "caminho": true, "nome": "id", "obrigatorio": true, "rotulo": "ID da venda", "tipo": "integer"}, {"bits": 32, "caminho": false, "nome": "page", "obrigatorio": false, "rotulo": "Página", "tipo": "integer"}], "rota": "/v1/vendas/{id}"}, "9": {"campos": ["id", "vendaId", "procedimentoId", "produtoId", "nome", "quantidade", "executado", "acrescimoInformado", "descontoInformado", "valor", "valorTotal"], "nome": "Itens da venda (v2)", "parametros": [{"bits": 64, "caminho": true, "nome": "id", "obrigatorio": true, "rotulo": "ID da venda", "tipo": "integer"}, {"bits": 32, "caminho": false, "nome": "page", "obrigatorio": false, "rotulo": "Página", "tipo": "integer"}], "rota": "/v2/vendas/{id}/itens"}};
const catalogo = {"agendamento": {"rota": "/v1/agendamentos/{id}", "limite": "9223372036854775808", "campos": {"statusMarcacao": "Status", "dataAgendamento": "Data do agendamento", "horaAgendamento": "Horário", "agendaId": "ID da agenda", "clinicaNome": "Clínica", "profissionalId": "ID do profissional", "procedimentoId": "ID do procedimento", "meioAgendamento": "Meio de agendamento"}}, "agenda": {"rota": "/v1/agendas/{id}", "limite": "9223372036854775808", "campos": {"nome": "Nome", "ativo": "Status", "clinicaId": "ID da clínica", "profissionalId": "ID do profissional", "horaAbertura": "Abertura", "horaFechamento": "Fechamento", "telemedicina": "Telemedicina", "lastUpdated": "Última atualização"}}, "paciente": {"rota": "/v2/pacientes/{id}", "limite": "9223372036854775808", "campos": {"nome": "Nome", "clinicaOrigemId": "ID da clínica de origem", "dataCriacao": "Cadastro criado em", "dataAtualizacao": "Última atualização"}}, "procedimento": {"rota": "/v1/procedimentos/{id}", "limite": "2147483648", "campos": {"nome": "Nome", "ativo": "Status", "tipoProcedimento": "Tipo", "dataCriacao": "Cadastro criado em"}}};

const origin = "https://quarkclinic-painel.stablebream68.chatgpt.site";
const api = "https://api.quark.tec.br/clinic/ext";
const headers = {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"};
const json = (body, status = 200) => Response.json(body, {status, headers});
const erro = (status, mensagem) => json({erro: mensagem}, status);

async function consultar(request, modoFinanceiro = false) {
  if (request.headers.get("Origin") !== origin ||
      request.headers.get("Content-Type")?.split(";")[0] !== "application/json") {
    return erro(403, "Faça a consulta pelo painel.");
  }
  const body = await request.text();
  if (body.length > 8192) return erro(400, "Dados da consulta inválidos.");
  let dados;
  try { dados = JSON.parse(body); }
  catch { return erro(400, "Dados da consulta inválidos."); }
  const {tipo, id, token} = dados ?? {};
  if (modoFinanceiro) {
    const consulta = typeof tipo === "string" && Object.hasOwn(financeiro, tipo) ? financeiro[tipo] : null;
    if (!consulta) return erro(400, "Selecione uma consulta financeira.");
    if (typeof token !== "string" || !/^[!-~]{1,4096}$/.test(token)) {
      return erro(400, "Informe um token válido, sem espaços.");
    }
    return consultarFinanceiro(dados, consulta, token);
  }
  const item = typeof tipo === "string" && Object.hasOwn(catalogo, tipo) ? catalogo[tipo] : null;
  if (!item || typeof id !== "string" || !/^[0-9]{1,19}$/.test(id) || BigInt(id) <= 0n || BigInt(id) >= BigInt(item.limite)) {
    return erro(400, "Selecione um tipo e informe um ID válido.");
  }
  if (typeof token !== "string" || !/^[!-~]{1,4096}$/.test(token)) {
    return erro(400, "Informe um token válido, sem espaços.");
  }
  try {
    const registro = await requisitarQuark(item.rota.replace("{id}", String(BigInt(id))), token);
    if (registro instanceof Response) return registro;
    if (registro === null) return erro(404, "Registro não encontrado para este token e ID.");
    if (typeof registro !== "object" || Array.isArray(registro)) return erro(502, "Formato de resposta inesperado.");
    const campos = [];
    for (const [chave, rotulo] of Object.entries(item.campos)) {
      const bruto = registro[chave];
      let valor = chave === "lastUpdated" || chave === "dataAtualizacao" ? formatarDataHora(bruto) : bruto;
      if (chave === "ativo" && typeof bruto === "boolean") valor = bruto ? "Ativo" : "Inativo";
      if ((typeof valor === "string" && valor !== "") || typeof valor === "number") {
        campos.push({rotulo, valor: String(valor)});
      }
    }
    return json({campos});
  } catch {
    return erro(502, "Falha de comunicação com o QuarkClinic.");
  }
}

async function requisitarQuark(rota, token, preservarIds = false) {
  const controle = new AbortController();
  const timeout = setTimeout(() => controle.abort(), 12000);
  try {
    const resposta = await fetch(api + rota, {
      headers: {"Auth-Token": token, "Accept": "application/json"},
      redirect: "manual",
      signal: controle.signal
    });
    if (resposta.status >= 300 && resposta.status < 400) {
      await resposta.body?.cancel();
      return erro(502, "O QuarkClinic respondeu com um redirecionamento inesperado.");
    }
    if (resposta.status === 401 || resposta.status === 403) return erro(resposta.status, "O QuarkClinic recusou o token ou o acesso a esta consulta.");
    if (resposta.status === 204) return null;
    if (resposta.status === 404) return erro(404, "Registro não encontrado para este token e ID.");
    if (resposta.status === 429) return erro(429, "Limite de consultas do QuarkClinic atingido. Tente novamente em instantes.");
    if (resposta.status === 500 && /^\/v1\/vendas\/[0-9]+(?:\?|$)/.test(rota)) {
      // Esta rota legada retorna 500 quando a busca por ID não encontra uma venda.
      const falha = await resposta.json().catch(() => null);
      if (typeof falha?.errorDetail === "string" &&
          /\b(?:javax\.persistence\.NoResultException|org\.springframework\.dao\.EmptyResultDataAccessException)\b/.test(falha.errorDetail)) {
        return erro(404, "Venda não encontrada para este ID e token da organização.");
      }
    }
    if (!resposta.ok) return erro(502, "O QuarkClinic não concluiu a consulta.");
    const dados = preservarIds
      ? JSON.parse(await resposta.text(), (chave, valor, contexto) => {
          if (chave !== "id" || typeof valor !== "number") return valor;
          if (Number.isSafeInteger(valor)) return String(valor);
          return contexto?.source;
        })
      : await resposta.json();
    if (dados?.status !== "OK" || !Object.hasOwn(dados, "response")) return erro(502, "O QuarkClinic retornou um erro. Confira o token e o ID.");
    return dados.response;
  } catch (falha) {
    if (controle.signal.aborted) return erro(504, "O QuarkClinic demorou para responder. Tente novamente.");
    console.error("Falha na chamada ao QuarkClinic", falha?.name ?? "Error");
    return erro(502, "Falha de comunicação com o QuarkClinic.");
  } finally {
    clearTimeout(timeout);
  }
}

function dataFinanceira(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null;
  const data = new Date(valor + "T00:00:00Z");
  if (!Number.isFinite(data.getTime()) || data.toISOString().slice(0, 10) !== valor) return null;
  return valor.split("-").reverse().join("-");
}

const camposDataVenda = new Set(["dataPagamento", "dataPagamentoFormatada", "dataConta", "dateCreated"]);
const dataBrasil = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric"
});

function formatarDataHora(valor) {
  if (typeof valor === "number") {
    const data = new Date(valor);
    if (Number.isFinite(data.getTime())) valor = data.toISOString();
  }
  if (typeof valor === "number") {
    const data = new Date(valor);
    if (Number.isFinite(data.getTime())) valor = data.toISOString();
  }
  if (typeof valor !== "string") return valor;
  const iso = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}:\d{2}:\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?$/.exec(valor);
  if (iso) {
    const [, ano, mes, dia, horario] = iso;
    return [dia, mes, ano.slice(-2)].join("/") + (horario ? " " + horario : "");
  }
  const local = /^(\d{2})[-/](\d{2})[-/](\d{4})(?: (\d{2}:\d{2}:\d{2}))?$/.exec(valor);
  if (local) {
    const [, dia, mes, ano, horario] = local;
    return [dia, mes, ano.slice(-2)].join("/") + (horario ? " " + horario : "");
  }
  return valor;
}

function formatarDataVenda(valor) {
  if (typeof valor === "string") {
    const iso = /^(\d{4})-(\d{2})-(\d{2})(?:$|[T ])/.exec(valor);
    if (iso) return iso[3] + "/" + iso[2] + "/" + iso[1];
    const local = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(valor);
    if (local) return local.slice(1).join("/");
  }
  if (typeof valor === "number" && Number.isFinite(new Date(valor).getTime())) {
    return dataBrasil.format(valor);
  }
  return valor;
}

async function ultimaAlteracaoItem(rota, token) {
  const resposta = await requisitarQuark(rota + "/itens", token);
  if (resposta instanceof Response) return "Indisponível";
  const itens = Array.isArray(resposta) ? resposta : [resposta];
  let maisRecente = null;
  let instanteMaisRecente = -Infinity;
  for (const item of itens) {
    const valor = item?.lastUpdated;
    const instante = typeof valor === "number" ? new Date(valor).getTime() : Date.parse(valor);
    if (Number.isFinite(instante) && instante > instanteMaisRecente) {
      instanteMaisRecente = instante;
      maisRecente = valor;
    }
  }
  if (maisRecente === null) return "Não informada";
  return formatarDataHora(maisRecente);
}

async function listarContasInativas(rota, parametros, token) {
  const paginaInformada = parametros.has("page");
  const registros = new Map();
  const limitePaginas = 50;
  for (let pagina = 1; pagina <= limitePaginas; pagina++) {
    if (!paginaInformada) parametros.set("page", String(pagina));
    const resposta = await requisitarQuark(rota + "?" + parametros, token, true);
    if (resposta instanceof Response) return resposta;
    const contas = resposta === null ? [] : resposta;
    if (!Array.isArray(contas)) return erro(502, "Formato inesperado na listagem do QuarkClinic.");
    if (!contas.length) return json({registros:[...registros.values()]});
    const anteriores = registros.size;
    for (const conta of contas) {
      if (typeof conta?.id !== "string" || !/^[0-9]+$/.test(conta.id)) {
        return erro(502, "O QuarkClinic retornou uma conta sem um ID válido.");
      }
      registros.set(conta.id, {
        id: conta.id,
        descricao: conta.descricao,
        valorReceber: conta.valorReceber,
        dataRemocao: formatarDataHora(conta.dataRemocao),
        ativo: typeof conta.ativo === "boolean" ? conta.ativo : undefined
      });
    }
    if (paginaInformada) return json({registros:[...registros.values()]});
    if (registros.size === anteriores) return erro(502, "O QuarkClinic repetiu uma página. Consulte um período menor ou informe a página.");
  }
  return erro(422, "A listagem excedeu o limite de 50 páginas. Consulte um período menor ou informe a página.");
}

async function consultarFinanceiro(dados, item, token) {
  const filtros = dados.filtros;
  if (!filtros || typeof filtros !== "object" || Array.isArray(filtros)) {
    return erro(400, "Informe os filtros da consulta.");
  }
  let rota = item.rota;
  const parametros = new URLSearchParams();
  for (const parametro of item.parametros) {
    const valor = filtros[parametro.nome];
    if (valor === undefined || valor === "") {
      if (parametro.obrigatorio) return erro(400, "Preencha " + parametro.rotulo + ".");
      continue;
    }
    let formatado = null;
    if (typeof valor === "string") {
      if (parametro.tipo === "date") formatado = dataFinanceira(valor);
      if (parametro.tipo === "boolean" && /^(true|false)$/.test(valor)) formatado = valor;
      if (parametro.tipo === "integer" && /^[0-9]{1,19}$/.test(valor)) {
        const numero = BigInt(valor);
        if (numero >= (parametro.nome === "page" ? 0n : 1n) && numero < 2n ** BigInt(parametro.bits - 1)) {
          formatado = String(numero);
        }
      }
    }
    if (formatado === null) return erro(400, "Valor inválido para " + parametro.rotulo + ".");
    if (parametro.caminho) rota = rota.replace("{id}", formatado);
    else parametros.set(parametro.nome, formatado);
  }
  if (item.rota === "/v1/contas/pagar") {
    const grupos = [["dataInicio","dataFim"],["dataBaixaInicio","dataBaixaFim"],["dataVencimentoInicio","dataVencimentoFim"]];
    if (grupos.filter(grupo => grupo.some(nome => parametros.has(nome))).length > 1) {
      return erro(400, "Escolha somente um período: data inicial, baixa ou vencimento.");
    }
  }
  if (item.tabela) {
    if (filtros.dataInicioRemocao > filtros.dataFimRemocao) {
      return erro(400, "A data inicial deve ser anterior ou igual à data final.");
    }
    return listarContasInativas(rota, parametros, token);
  }
  try {
    const resposta = await requisitarQuark(rota + (parametros.size ? "?" + parametros : ""), token);
    if (resposta instanceof Response) return resposta;
    const lista = Array.isArray(resposta) ? resposta : resposta === null ? [] : [resposta];
    const registros = [];
    const alteracaoItem = item.rota === "/v1/vendas/{id}" && lista.length
      ? await ultimaAlteracaoItem(rota, token)
      : null;
    for (const itemResposta of lista) {
      let registro = itemResposta;
      if (item.rota === "/v1/vendas/{id}" && registro &&
          !(typeof registro.usuarioCadastroNome === "string" && registro.usuarioCadastroNome.trim())) {
        const usuarioId = String(registro.usuarioCadastro ?? "");
        if (/^[1-9][0-9]{0,18}$/.test(usuarioId)) {
          const usuarios = await requisitarQuark("/v1/usuarios/" + usuarioId, token);
          const usuario = Array.isArray(usuarios) ? usuarios[0] : usuarios;
          if (typeof usuario?.nome === "string" && usuario.nome.trim()) {
            registro = {...registro, usuarioCadastroNome: usuario.nome};
          }
        }
      }
      const campos = Object.fromEntries(item.campos.flatMap(chave => {
        let valor = chave === "ultimaAlteracaoItem" ? alteracaoItem : registro?.[chave];
        if (chave === "deletadoPor" || chave === "usuarioRemocao") {
          const nome = valor?.nome;
          const id = valor?.id ?? valor;
          valor = typeof nome === "string" && nome.trim() ? nome
            : /^[1-9][0-9]*$/.test(String(id)) ? "ID " + id : undefined;
        }
        if (item.rota === "/v1/vendas/{id}" && camposDataVenda.has(chave)) {
          if (chave === "dataPagamento" && typeof valor === "number" &&
              /^\d{2}[-/]\d{2}[-/]\d{4}$/.test(registro.dataPagamentoFormatada ?? "")) {
            valor = registro.dataPagamentoFormatada;
          }
          valor = chave === "dataConta" || chave === "dateCreated"
            ? formatarDataHora(valor)
            : formatarDataVenda(valor);
        }
        if (chave === "lastUpdated") valor = formatarDataHora(valor);
        if (chave === "lastUpdated") valor = formatarDataHora(valor);
        if (chave === "usuarioCadastroNome" && (typeof valor !== "string" || !valor.trim())) return [];
        return ["string","number","boolean"].includes(typeof valor) ? [[chave,valor]] : [];
      }));
      if (Object.keys(campos).length) registros.push(campos);
    }
    return json({registros});
  } catch {
    return erro(502, "Falha de comunicação com o QuarkClinic.");
  }
}

export default {
  async fetch(request) {
    const rota = new URL(request.url).pathname;
    if (request.method === "POST" && rota === "/api/consulta") return consultar(request);
    if (request.method === "POST" && rota === "/api/financeiro") return consultar(request, true);
    if (request.method !== "GET" || !Object.hasOwn(assets, rota)) return erro(404, "Página não encontrada.");
    const [tipo, conteudo] = assets[rota];
    return new Response(conteudo, {headers: {...headers, "Content-Type": tipo + "; charset=utf-8",
      "Content-Security-Policy": "default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"}});
  }
};
