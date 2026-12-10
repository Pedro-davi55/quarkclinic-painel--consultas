const assets = {"/": ["text/html", "<!doctype html>\n<html lang=\"pt-BR\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Painel QuarkClinic</title>\n<link rel=\"stylesheet\" href=\"estilos.css\">\n<script defer src=\"catalogo.js\"></script>\n<script defer src=\"finance-catalogo.js\"></script>\n<script defer src=\"painel.js\"></script>\n</head>\n<body>\n<header><div class=\"marca\"><span aria-hidden=\"true\">Q</span><strong>QuarkClinic</strong></div><p>Consultas por ID</p></header>\n<main>\n<section class=\"intro\">\n  <p>Atendimento</p>\n  <h1>Painel de consultas</h1>\n  <p>Consulte registros de atendimento e do financeiro.</p>\n</section>\n<section class=\"bloco-consultas\" aria-label=\"Consultas do QuarkClinic\">\n  <div class=\"painel\">\n    <form id=\"consulta\">\n      <h2>Nova consulta</h2>\n      <label for=\"tipo\">Tipo de registro</label>\n      <select id=\"tipo\" required></select>\n      <div id=\"filtros\"></div>\n      <label for=\"token\">Token da organização</label>\n      <input id=\"token\" type=\"password\" maxlength=\"4096\" autocomplete=\"off\" spellcheck=\"false\" required>\n      <button class=\"principal\">Consultar</button>\n      <button id=\"exemplo\" type=\"button\" class=\"secundario\">Testar com ID 101</button>\n    </form>\n    <section class=\"resultado\" aria-labelledby=\"titulo-resultado\">\n      <div class=\"linha\"><h2 id=\"titulo-resultado\">Resultado</h2><button id=\"limpar\" type=\"button\" class=\"secundario\" hidden>Limpar</button></div>\n      <p id=\"mensagem\" role=\"status\">Selecione o tipo de consulta e preencha os campos.</p>\n      <div id=\"resultado\"></div>\n    </section>\n  </div>\n</section>\n</main>\n</body>\n</html>\n"], "/estilos.css": ["text/css", ":root{font-family:system-ui,sans-serif;color:#152d3c;background:#f2f6f8;line-height:1.5;color-scheme:light}\n*{box-sizing:border-box}\nbody{margin:0}\nheader{background:#102c3d;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:1rem max(1.25rem,calc((100% - 72rem)/2));gap:1rem}\nheader p{margin:0;padding:.25rem .75rem;border-radius:2rem;background:#28495a;color:#d0f4ed;font-size:.875rem}\n.marca{display:flex;align-items:center;gap:.75rem;font-size:1.125rem}\n.marca span{display:grid;place-items:center;border-radius:.625rem;width:2.5rem;height:2.5rem;background:#72e0ca;color:#102c3d;font-weight:800}\nmain{width:min(72rem,calc(100% - 2.5rem));margin:2rem auto 4rem}\n.intro{background:#15394a;color:#fff;padding:clamp(1.25rem,4vw,2.75rem);border-radius:1rem;margin-bottom:1.75rem}\n.intro p{margin:0;color:#d5e6eb}\n.intro p:first-child{color:#8fe4d1;font-weight:650}\nh1{font-size:clamp(2rem,5vw,3.25rem);line-height:1.08;margin:.5rem 0 .75rem;letter-spacing:-.045em}\nh2{font-size:1.125rem;margin:0 0 .75rem}\nbutton,input,select{font:inherit;border:1px solid #b5c8d1;border-radius:.55rem}\nbutton{cursor:pointer;background:#fff;color:#16394a;padding:.6rem .75rem;font-weight:650}\nbutton:hover,button[aria-pressed=true]{background:#e0f5ef;border-color:#198a76}\n:focus-visible{outline:3px solid #138772;outline-offset:3px}\n.painel{display:grid;grid-template-columns:minmax(17rem,1fr) minmax(0,1.65fr);gap:1rem;align-items:start}\nform,.resultado{background:white;border:1px solid #d5e1e7;border-radius:1rem;padding:1.25rem}\nlabel{display:block;margin-top:.85rem;font-weight:650;font-size:.9rem}\nselect,input{width:100%;padding:.625rem;margin-top:.25rem;background:white;color:#152d3c}\ndt{font-size:.875rem;color:#496472}\n.principal{background:#087665;color:white;border-color:#087665}\n.principal:hover{background:#065d51;color:white}\n.secundario{background:transparent;border-color:transparent;color:#086554}\n.linha{display:flex;justify-content:space-between;align-items:baseline;gap:.5rem}\n.resultado p{margin:.25rem 0 .5rem}\n.erro{color:#a22b24}\ndl{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));gap:.5rem;margin:.75rem 0 0}\ndl div{background:#f0f6f7;border-radius:.5rem;padding:.625rem;overflow-wrap:anywhere}\ndd{margin:.15rem 0 0;font-weight:650}\n[hidden]{display:none!important}\n@media(max-width:44rem){.painel{grid-template-columns:1fr}main{margin-top:1rem}}\n.bloco-consultas{background:white;border:1px solid #d5e1e7;border-radius:1rem;padding:clamp(.75rem,3vw,1.5rem)}\n.bloco-consultas form,.bloco-consultas .resultado{background:#f7fafb}\nform .principal, #exemplo{margin-top:1rem}\n#resultado article{margin-top:1rem;border-top:1px solid #d5e1e7;padding-top:.75rem}\n#resultado h3{margin:0;font-size:1rem}\n"], "/catalogo.js": ["text/javascript", "const catalogo = {\"agendamento\": {\"nome\": \"Agendamento\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Status\", \"valor\": \"CONFIRMADO\"}, {\"rotulo\": \"Data do agendamento\", \"valor\": \"2026-11-18\"}, {\"rotulo\": \"Horário\", \"valor\": \"09:30\"}, {\"rotulo\": \"ID da agenda\", \"valor\": \"202\"}, {\"rotulo\": \"Clínica\", \"valor\": \"Clínica Exemplo\"}, {\"rotulo\": \"ID do profissional\", \"valor\": \"303\"}, {\"rotulo\": \"ID do procedimento\", \"valor\": \"404\"}, {\"rotulo\": \"Meio de agendamento\", \"valor\": \"Recepção\"}]}, \"agenda\": {\"nome\": \"Agenda\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Agenda Exemplo\"}, {\"rotulo\": \"Agenda ativa\", \"valor\": true}, {\"rotulo\": \"ID da clínica\", \"valor\": \"505\"}, {\"rotulo\": \"ID do profissional\", \"valor\": \"303\"}, {\"rotulo\": \"Abertura\", \"valor\": \"08:00\"}, {\"rotulo\": \"Fechamento\", \"valor\": \"17:00\"}, {\"rotulo\": \"Telemedicina\", \"valor\": false}]}, \"paciente\": {\"nome\": \"Paciente\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Paciente de Demonstração\"}, {\"rotulo\": \"ID da clínica de origem\", \"valor\": \"505\"}, {\"rotulo\": \"Cadastro criado em\", \"valor\": \"2026-11-03\"}, {\"rotulo\": \"Última atualização\", \"valor\": \"2026-11-18\"}]}, \"profissional\": {\"nome\": \"Profissional\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Profissional de Demonstração\"}, {\"rotulo\": \"Cadastro ativo\", \"valor\": true}, {\"rotulo\": \"Estado\", \"valor\": \"RN\"}]}, \"procedimento\": {\"nome\": \"Procedimento\", \"limite\": \"2147483648\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Consulta de Demonstração\"}, {\"rotulo\": \"Cadastro ativo\", \"valor\": true}, {\"rotulo\": \"Cadastro criado em\", \"valor\": \"2026-11-01\"}]}, \"clinica\": {\"nome\": \"Clínica\", \"limite\": \"2147483648\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Clínica Exemplo\"}, {\"rotulo\": \"Cidade\", \"valor\": \"Natal\"}, {\"rotulo\": \"Bairro\", \"valor\": \"Centro\"}, {\"rotulo\": \"Estado\", \"valor\": \"RN\"}]}, \"convenio\": {\"nome\": \"Convênio\", \"limite\": \"2147483648\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Convênio Exemplo\"}]}, \"produto\": {\"nome\": \"Produto\", \"limite\": \"9223372036854775808\", \"campos\": [{\"rotulo\": \"Nome\", \"valor\": \"Produto de Demonstração\"}, {\"rotulo\": \"Cadastro ativo\", \"valor\": true}, {\"rotulo\": \"Código\", \"valor\": \"DEMO\"}, {\"rotulo\": \"Marca\", \"valor\": \"Exemplo\"}, {\"rotulo\": \"Saldo em estoque\", \"valor\": 12}]}};\n"], "/painel.js": ["text/javascript", "const formulario = document.querySelector(\"#consulta\");\nconst tipo = document.querySelector(\"#tipo\");\nconst filtros = document.querySelector(\"#filtros\");\nconst token = document.querySelector(\"#token\");\nconst mensagem = document.querySelector(\"#mensagem\");\nconst resultado = document.querySelector(\"#resultado\");\nconst limpar = document.querySelector(\"#limpar\");\nconst exemplo = document.querySelector(\"#exemplo\");\nconst instrucao = mensagem.textContent;\n\nfor (const [rotulo, opcoes] of [[\"Atendimento\", catalogo], [\"Financeiro\", financeiro]]) {\n  const grupo = document.createElement(\"optgroup\");\n  grupo.label = rotulo;\n  for (const [codigo, consulta] of Object.entries(opcoes)) {\n    grupo.append(new Option(consulta.nome, codigo));\n  }\n  tipo.append(grupo);\n}\n\nfunction informar(texto, erro = false) {\n  mensagem.textContent = texto;\n  mensagem.classList.toggle(\"erro\", erro);\n}\n\nfunction mostrarFiltros() {\n  const itemFinanceiro = financeiro[tipo.value];\n  filtros.replaceChildren();\n  exemplo.hidden = Boolean(itemFinanceiro);\n  const parametros = itemFinanceiro?.parametros ?? [\n    {nome:\"id\", rotulo:\"ID do registro\", tipo:\"integer\", obrigatorio:true}\n  ];\n  for (const parametro of parametros) {\n    const label = document.createElement(\"label\");\n    const campo = document.createElement(parametro.tipo === \"boolean\" ? \"select\" : \"input\");\n    campo.id = \"filtro-\" + parametro.nome;\n    campo.name = parametro.nome;\n    campo.required = parametro.obrigatorio;\n    label.htmlFor = campo.id;\n    label.textContent = parametro.rotulo;\n    if (parametro.tipo === \"boolean\") {\n      campo.add(new Option(\"Padrão da API\", \"\"));\n      campo.add(new Option(\"Sim\", \"true\"));\n      campo.add(new Option(\"Não\", \"false\"));\n    } else if (parametro.tipo === \"date\") {\n      campo.type = \"date\";\n    } else {\n      campo.inputMode = \"numeric\";\n      campo.pattern = \"[0-9]{1,19}\";\n      campo.maxLength = 19;\n    }\n    filtros.append(label, campo);\n  }\n  resultado.replaceChildren();\n  limpar.hidden = true;\n  informar(instrucao);\n}\n\nfunction criarLista(campos) {\n  const lista = document.createElement(\"dl\");\n  for (const {rotulo, valor} of campos) {\n    const bloco = document.createElement(\"div\");\n    const termo = document.createElement(\"dt\");\n    const descricao = document.createElement(\"dd\");\n    termo.textContent = rotulo;\n    descricao.textContent = typeof valor === \"boolean\" ? (valor ? \"Sim\" : \"Não\") : valor;\n    bloco.append(termo, descricao);\n    lista.append(bloco);\n  }\n  return lista;\n}\n\nfunction mostrarRegistro(id, campos, demo = false) {\n  informar(catalogo[tipo.value].nome + \" · ID \" + id + (demo ? \" · Demonstração\" : \"\"));\n  resultado.replaceChildren(criarLista([{rotulo:\"ID\", valor:id}, ...campos]));\n  limpar.hidden = false;\n}\n\nfunction mostrarFinanceiro(registros) {\n  informar(registros.length ? registros.length + \" registro(s) nesta resposta.\" : \"Nenhum registro encontrado.\");\n  for (const [indice, registro] of registros.entries()) {\n    const artigo = document.createElement(\"article\");\n    const titulo = document.createElement(\"h3\");\n    titulo.textContent = \"Registro \" + (indice + 1);\n    const campos = Object.entries(registro).map(([chave, valor]) => {\n      const texto = chave.replace(/([a-z])([A-Z])/g, \"$1 $2\");\n      const rotulo = chave === \"usuarioCadastroNome\" ? \"Nome do usuário de cadastro\" : texto.charAt(0).toUpperCase() + texto.slice(1);\n      return {rotulo, valor};\n    });\n    artigo.append(titulo, criarLista(campos));\n    resultado.append(artigo);\n  }\n  limpar.hidden = false;\n}\n\ntipo.addEventListener(\"change\", mostrarFiltros);\nif (location.hash === \"#financeiro\") tipo.value = Object.keys(financeiro)[0];\nmostrarFiltros();\n\nformulario.addEventListener(\"submit\", async evento => {\n  evento.preventDefault();\n  const valores = Object.fromEntries(new FormData(formulario));\n  const codigo = tipo.value;\n  const modoFinanceiro = Object.hasOwn(financeiro, codigo);\n  const chave = token.value.trim();\n  if (!chave) {\n    informar(\"Informe o token da organização.\", true);\n    token.focus();\n    return;\n  }\n  const dados = modoFinanceiro\n    ? {tipo:codigo, filtros:valores, token:chave}\n    : {tipo:codigo, id:valores.id, token:chave};\n  token.value = \"\";\n  const controles = Array.from(formulario.elements);\n  controles.forEach(campo => { campo.disabled = true; });\n  resultado.replaceChildren();\n  limpar.hidden = true;\n  informar(\"Consultando o QuarkClinic…\");\n  try {\n    const resposta = await fetch(modoFinanceiro ? \"/api/financeiro\" : \"/api/consulta\", {\n      method:\"POST\", headers:{\"Content-Type\":\"application/json\"}, body:JSON.stringify(dados)\n    });\n    const conteudo = await resposta.json();\n    if (!resposta.ok) {\n      informar(conteudo.erro, true);\n      return;\n    }\n    if (modoFinanceiro) mostrarFinanceiro(conteudo.registros);\n    else mostrarRegistro(String(BigInt(valores.id)), conteudo.campos);\n  } catch {\n    informar(\"Não foi possível concluir a consulta. Tente novamente.\", true);\n  } finally {\n    controles.forEach(campo => { campo.disabled = false; });\n  }\n});\n\nexemplo.addEventListener(\"click\", () => {\n  filtros.querySelector(\"input\").value = \"101\";\n  token.value = \"\";\n  mostrarRegistro(\"101\", catalogo[tipo.value].campos, true);\n});\n\nlimpar.addEventListener(\"click\", () => {\n  token.value = \"\";\n  mostrarFiltros();\n  (filtros.querySelector(\"input, select\") ?? token).focus();\n});\n"], "/finance-catalogo.js": ["text/javascript", "const financeiro = {\"0\": {\"nome\": \"Formas de pagamento\", \"rota\": \"/v1/financeiro/formas-pagamento\", \"parametros\": [{\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"nome\", \"aceitaParcelamento\"]}, \"1\": {\"nome\": \"Formas de recebimento\", \"rota\": \"/v1/financeiro/formas-recebimento\", \"parametros\": [{\"nome\": \"clinica_id\", \"rotulo\": \"ID da clínica\", \"tipo\": \"integer\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 64}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"nome\", \"ativo\", \"formaPagamentoId\", \"formaPagamentoNome\", \"clinicaId\", \"clinicaNome\", \"contaBancariaId\", \"contaBancariaNome\", \"baixaAutomatica\", \"numeroMinimoParcelas\", \"numeroMaximoParcelas\", \"percentualDesconto\", \"percentualAcrescimo\", \"valorDesconto\", \"valorAcrescimo\"]}, \"2\": {\"nome\": \"Contas a pagar\", \"rota\": \"/v1/contas/pagar\", \"parametros\": [{\"nome\": \"clinica_id\", \"rotulo\": \"ID da clínica\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 64}, {\"nome\": \"dataBaixaInicio\", \"rotulo\": \"Baixa inicial\", \"tipo\": \"date\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataInicio\", \"rotulo\": \"Data inicial\", \"tipo\": \"date\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataVencimentoInicio\", \"rotulo\": \"Vencimento inicial\", \"tipo\": \"date\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataBaixaFim\", \"rotulo\": \"Baixa final\", \"tipo\": \"date\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataFim\", \"rotulo\": \"Data final\", \"tipo\": \"date\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataVencimentoFim\", \"rotulo\": \"Vencimento final\", \"tipo\": \"date\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"lancamentoId\", \"descricao\", \"valorPagar\", \"valorPago\", \"referencia\", \"numeroParcelas\", \"dataPagar\", \"dataBaixa\", \"mesAnoCompetencia\", \"dateCreated\", \"dateDelete\", \"contaRestante\", \"contaComRepeticao\", \"numeroReferencia\", \"idItemPlanoConta\", \"statusSync\"]}, \"3\": {\"nome\": \"Contas a receber por período\", \"rota\": \"/v2/contas/receber\", \"parametros\": [{\"nome\": \"apenasAtivos\", \"rotulo\": \"Apenas contas ativas\", \"tipo\": \"boolean\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataInicio\", \"rotulo\": \"Data inicial\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataFim\", \"rotulo\": \"Data final\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"vendaId\", \"deletado\", \"descricao\", \"contaBancariaId\", \"contaBancariaNome\", \"centroCustoId\", \"centroCustoNome\", \"dataRemocao\", \"mesAnoCompetencia\", \"dataReceber\", \"dataBaixa\", \"valorReceber\", \"valorRecebido\", \"pessoaId\", \"pessoaNome\", \"ativo\"]}, \"4\": {\"nome\": \"Contas a receber inativas\", \"rota\": \"/v2/contas/receber/inativas\", \"parametros\": [{\"nome\": \"dataInicioRemocao\", \"rotulo\": \"Remoção inicial\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataFimRemocao\", \"rotulo\": \"Remoção final\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"vendaId\", \"deletado\", \"descricao\", \"contaBancariaId\", \"contaBancariaNome\", \"centroCustoId\", \"centroCustoNome\", \"dataRemocao\", \"mesAnoCompetencia\", \"dataReceber\", \"dataBaixa\", \"valorReceber\", \"valorRecebido\", \"pessoaId\", \"pessoaNome\", \"ativo\"]}, \"5\": {\"nome\": \"Contas a receber por dia\", \"rota\": \"/v1/contas/receber\", \"parametros\": [{\"nome\": \"data\", \"rotulo\": \"Data\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"vendaId\", \"dataConta\", \"pacienteId\", \"pacienteNome\", \"clinicaId\", \"clinicaNome\", \"agendamentoId\", \"procedimentoId\", \"quantidade\", \"valorProcedimento\", \"valorAcrescimo\", \"valorDesconto\", \"valorTotalLiquido\", \"executado\", \"dataExecucao\", \"profissionalExecutanteId\", \"valorVenda\", \"ativo\", \"usuarioCadastroId\", \"usuarioCadastroNome\", \"numeroNota\", \"orcamentoId\", \"usuarioId\"]}, \"6\": {\"nome\": \"Vendas por período (v2)\", \"rota\": \"/v2/vendas\", \"parametros\": [{\"nome\": \"dataInicio\", \"rotulo\": \"Data inicial\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataFim\", \"rotulo\": \"Data final\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"descricao\", \"numeroReferencia\", \"valorTotal\", \"tipoDesconto\", \"tipoAcrescimo\", \"descontoInformado\", \"acrescimoInformado\", \"valorDesconto\", \"valorAcrescimo\", \"dataConta\", \"dateCreated\", \"ativo\", \"estornada\", \"numeroNota\", \"numeroParcelas\", \"pessoaId\", \"pessoaNome\", \"oberservacao\", \"dataPagamento\", \"usuarioCadastroId\", \"usuarioCadastroNome\", \"marcacaoId\", \"orcamentoId\", \"clinicaId\", \"statusSync\", \"tipoConta\", \"dataPagamentoFormatada\"]}, \"7\": {\"nome\": \"Vendas por período (v1)\", \"rota\": \"/v1/vendas\", \"parametros\": [{\"nome\": \"dataInicio\", \"rotulo\": \"Data inicial\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"dataFim\", \"rotulo\": \"Data final\", \"tipo\": \"date\", \"obrigatorio\": true, \"caminho\": false, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"version\", \"descricao\", \"numeroReferencia\", \"valorTotal\", \"tipoDesconto\", \"tipoAcrescimo\", \"tipoConta\", \"descontoInformado\", \"acrescimoInformado\", \"valorDesconto\", \"valorAcrescimo\", \"dataPagamento\", \"usuarioCadastro\", \"dataConta\", \"dateCreated\", \"ativo\", \"estornada\", \"idExterno\", \"numeroNota\", \"numeroParcelas\", \"oberservacao\", \"marcacaoId\", \"orcamentoId\", \"clinicaId\", \"dataPagamentoFormatada\"]}, \"8\": {\"nome\": \"Venda por ID\", \"rota\": \"/v1/vendas/{id}\", \"parametros\": [{\"nome\": \"id\", \"rotulo\": \"ID da venda\", \"tipo\": \"integer\", \"obrigatorio\": true, \"caminho\": true, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"version\", \"descricao\", \"numeroReferencia\", \"valorTotal\", \"tipoDesconto\", \"tipoAcrescimo\", \"tipoConta\", \"descontoInformado\", \"acrescimoInformado\", \"valorDesconto\", \"valorAcrescimo\", \"dataPagamento\", \"usuarioCadastroNome\", \"dataConta\", \"dateCreated\", \"ativo\", \"estornada\", \"idExterno\", \"numeroNota\", \"numeroParcelas\", \"oberservacao\", \"marcacaoId\", \"orcamentoId\", \"clinicaId\", \"dataPagamentoFormatada\"]}, \"9\": {\"nome\": \"Itens da venda (v2)\", \"rota\": \"/v2/vendas/{id}/itens\", \"parametros\": [{\"nome\": \"id\", \"rotulo\": \"ID da venda\", \"tipo\": \"integer\", \"obrigatorio\": true, \"caminho\": true, \"bits\": 64}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"vendaId\", \"procedimentoId\", \"produtoId\", \"nome\", \"quantidade\", \"executado\", \"acrescimoInformado\", \"descontoInformado\", \"valor\", \"valorTotal\"]}, \"10\": {\"nome\": \"Itens da venda (v1)\", \"rota\": \"/v1/vendas/{id}/itens\", \"parametros\": [{\"nome\": \"id\", \"rotulo\": \"ID da venda\", \"tipo\": \"integer\", \"obrigatorio\": true, \"caminho\": true, \"bits\": 32}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"version\", \"especialidadeId\", \"procedimentoId\", \"valor\", \"executado\", \"quantidade\", \"valorAcrescimo\", \"valorDesconto\", \"codMerge\", \"movementId\", \"acrescimoInformado\", \"descontoInformado\", \"contaFaturamentoConvenioId\", \"valorDescontoFormaPagamento\", \"valorAcrescimoFormaPagamento\", \"idVendaRemocao\", \"lastUpdated\", \"nome\", \"totalLiquido\", \"valorLiquido\"]}, \"11\": {\"nome\": \"Pagamentos da venda\", \"rota\": \"/v1/vendas/{id}/formasPgto\", \"parametros\": [{\"nome\": \"id\", \"rotulo\": \"ID da venda\", \"tipo\": \"integer\", \"obrigatorio\": true, \"caminho\": true, \"bits\": 64}, {\"nome\": \"page\", \"rotulo\": \"Página\", \"tipo\": \"integer\", \"obrigatorio\": false, \"caminho\": false, \"bits\": 32}], \"campos\": [\"id\", \"condicaoRecebimento\", \"formaPagamento\", \"bandeiraCartao\", \"numeroParcelas\", \"acrescimos\", \"descontos\", \"valor\"]}};\n"]};
const financeiro = {"0": {"nome": "Formas de pagamento", "rota": "/v1/financeiro/formas-pagamento", "parametros": [{"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "nome", "aceitaParcelamento"]}, "1": {"nome": "Formas de recebimento", "rota": "/v1/financeiro/formas-recebimento", "parametros": [{"nome": "clinica_id", "rotulo": "ID da clínica", "tipo": "integer", "obrigatorio": true, "caminho": false, "bits": 64}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "nome", "ativo", "formaPagamentoId", "formaPagamentoNome", "clinicaId", "clinicaNome", "contaBancariaId", "contaBancariaNome", "baixaAutomatica", "numeroMinimoParcelas", "numeroMaximoParcelas", "percentualDesconto", "percentualAcrescimo", "valorDesconto", "valorAcrescimo"]}, "2": {"nome": "Contas a pagar", "rota": "/v1/contas/pagar", "parametros": [{"nome": "clinica_id", "rotulo": "ID da clínica", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 64}, {"nome": "dataBaixaInicio", "rotulo": "Baixa inicial", "tipo": "date", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "dataInicio", "rotulo": "Data inicial", "tipo": "date", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "dataVencimentoInicio", "rotulo": "Vencimento inicial", "tipo": "date", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "dataBaixaFim", "rotulo": "Baixa final", "tipo": "date", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "dataFim", "rotulo": "Data final", "tipo": "date", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "dataVencimentoFim", "rotulo": "Vencimento final", "tipo": "date", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "lancamentoId", "descricao", "valorPagar", "valorPago", "referencia", "numeroParcelas", "dataPagar", "dataBaixa", "mesAnoCompetencia", "dateCreated", "dateDelete", "contaRestante", "contaComRepeticao", "numeroReferencia", "idItemPlanoConta", "statusSync"]}, "3": {"nome": "Contas a receber por período", "rota": "/v2/contas/receber", "parametros": [{"nome": "apenasAtivos", "rotulo": "Apenas contas ativas", "tipo": "boolean", "obrigatorio": false, "caminho": false, "bits": 32}, {"nome": "dataInicio", "rotulo": "Data inicial", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "dataFim", "rotulo": "Data final", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "vendaId", "deletado", "descricao", "contaBancariaId", "contaBancariaNome", "centroCustoId", "centroCustoNome", "dataRemocao", "mesAnoCompetencia", "dataReceber", "dataBaixa", "valorReceber", "valorRecebido", "pessoaId", "pessoaNome", "ativo"]}, "4": {"nome": "Contas a receber inativas", "rota": "/v2/contas/receber/inativas", "parametros": [{"nome": "dataInicioRemocao", "rotulo": "Remoção inicial", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "dataFimRemocao", "rotulo": "Remoção final", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "vendaId", "deletado", "descricao", "contaBancariaId", "contaBancariaNome", "centroCustoId", "centroCustoNome", "dataRemocao", "mesAnoCompetencia", "dataReceber", "dataBaixa", "valorReceber", "valorRecebido", "pessoaId", "pessoaNome", "ativo"]}, "5": {"nome": "Contas a receber por dia", "rota": "/v1/contas/receber", "parametros": [{"nome": "data", "rotulo": "Data", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["vendaId", "dataConta", "pacienteId", "pacienteNome", "clinicaId", "clinicaNome", "agendamentoId", "procedimentoId", "quantidade", "valorProcedimento", "valorAcrescimo", "valorDesconto", "valorTotalLiquido", "executado", "dataExecucao", "profissionalExecutanteId", "valorVenda", "ativo", "usuarioCadastroId", "usuarioCadastroNome", "numeroNota", "orcamentoId", "usuarioId"]}, "6": {"nome": "Vendas por período (v2)", "rota": "/v2/vendas", "parametros": [{"nome": "dataInicio", "rotulo": "Data inicial", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "dataFim", "rotulo": "Data final", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "descricao", "numeroReferencia", "valorTotal", "tipoDesconto", "tipoAcrescimo", "descontoInformado", "acrescimoInformado", "valorDesconto", "valorAcrescimo", "dataConta", "dateCreated", "ativo", "estornada", "numeroNota", "numeroParcelas", "pessoaId", "pessoaNome", "oberservacao", "dataPagamento", "usuarioCadastroId", "usuarioCadastroNome", "marcacaoId", "orcamentoId", "clinicaId", "statusSync", "tipoConta", "dataPagamentoFormatada"]}, "7": {"nome": "Vendas por período (v1)", "rota": "/v1/vendas", "parametros": [{"nome": "dataInicio", "rotulo": "Data inicial", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "dataFim", "rotulo": "Data final", "tipo": "date", "obrigatorio": true, "caminho": false, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "version", "descricao", "numeroReferencia", "valorTotal", "tipoDesconto", "tipoAcrescimo", "tipoConta", "descontoInformado", "acrescimoInformado", "valorDesconto", "valorAcrescimo", "dataPagamento", "usuarioCadastro", "dataConta", "dateCreated", "ativo", "estornada", "idExterno", "numeroNota", "numeroParcelas", "oberservacao", "marcacaoId", "orcamentoId", "clinicaId", "dataPagamentoFormatada"]}, "8": {"nome": "Venda por ID", "rota": "/v1/vendas/{id}", "parametros": [{"nome": "id", "rotulo": "ID da venda", "tipo": "integer", "obrigatorio": true, "caminho": true, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "version", "descricao", "numeroReferencia", "valorTotal", "tipoDesconto", "tipoAcrescimo", "tipoConta", "descontoInformado", "acrescimoInformado", "valorDesconto", "valorAcrescimo", "dataPagamento", "usuarioCadastroNome", "dataConta", "dateCreated", "ativo", "estornada", "idExterno", "numeroNota", "numeroParcelas", "oberservacao", "marcacaoId", "orcamentoId", "clinicaId", "dataPagamentoFormatada"]}, "9": {"nome": "Itens da venda (v2)", "rota": "/v2/vendas/{id}/itens", "parametros": [{"nome": "id", "rotulo": "ID da venda", "tipo": "integer", "obrigatorio": true, "caminho": true, "bits": 64}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "vendaId", "procedimentoId", "produtoId", "nome", "quantidade", "executado", "acrescimoInformado", "descontoInformado", "valor", "valorTotal"]}, "10": {"nome": "Itens da venda (v1)", "rota": "/v1/vendas/{id}/itens", "parametros": [{"nome": "id", "rotulo": "ID da venda", "tipo": "integer", "obrigatorio": true, "caminho": true, "bits": 32}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "version", "especialidadeId", "procedimentoId", "valor", "executado", "quantidade", "valorAcrescimo", "valorDesconto", "codMerge", "movementId", "acrescimoInformado", "descontoInformado", "contaFaturamentoConvenioId", "valorDescontoFormaPagamento", "valorAcrescimoFormaPagamento", "idVendaRemocao", "lastUpdated", "nome", "totalLiquido", "valorLiquido"]}, "11": {"nome": "Pagamentos da venda", "rota": "/v1/vendas/{id}/formasPgto", "parametros": [{"nome": "id", "rotulo": "ID da venda", "tipo": "integer", "obrigatorio": true, "caminho": true, "bits": 64}, {"nome": "page", "rotulo": "Página", "tipo": "integer", "obrigatorio": false, "caminho": false, "bits": 32}], "campos": ["id", "condicaoRecebimento", "formaPagamento", "bandeiraCartao", "numeroParcelas", "acrescimos", "descontos", "valor"]}};
const catalogo = {"agendamento": {"rota": "/v1/agendamentos/{id}", "limite": "9223372036854775808", "campos": {"statusMarcacao": "Status", "dataAgendamento": "Data do agendamento", "horaAgendamento": "Horário", "agendaId": "ID da agenda", "clinicaNome": "Clínica", "profissionalId": "ID do profissional", "procedimentoId": "ID do procedimento", "meioAgendamento": "Meio de agendamento"}}, "agenda": {"rota": "/v1/agendas/{id}", "limite": "9223372036854775808", "campos": {"nome": "Nome", "ativo": "Agenda ativa", "clinicaId": "ID da clínica", "profissionalId": "ID do profissional", "horaAbertura": "Abertura", "horaFechamento": "Fechamento", "telemedicina": "Telemedicina"}}, "paciente": {"rota": "/v2/pacientes/{id}", "limite": "9223372036854775808", "campos": {"nome": "Nome", "clinicaOrigemId": "ID da clínica de origem", "dataCriacao": "Cadastro criado em", "dataAtualizacao": "Última atualização"}}, "profissional": {"rota": "/v1/profissionais/{id}", "limite": "9223372036854775808", "campos": {"nome": "Nome", "ativo": "Cadastro ativo", "estado": "Estado"}}, "procedimento": {"rota": "/v1/procedimentos/{id}", "limite": "2147483648", "campos": {"nome": "Nome", "ativo": "Cadastro ativo", "tipoProcedimento": "Tipo", "dataCriacao": "Cadastro criado em"}}, "clinica": {"rota": "/v1/clinicas/{id}", "limite": "2147483648", "campos": {"nome": "Nome", "cidade": "Cidade", "bairro": "Bairro", "estado": "Estado"}}, "convenio": {"rota": "/v1/convenio/{id}", "limite": "2147483648", "campos": {"nome": "Nome"}}, "produto": {"rota": "/v1/produtos/{id}", "limite": "9223372036854775808", "campos": {"nome": "Nome", "ativo": "Cadastro ativo", "codigo": "Código", "marca": "Marca", "saldoEstoque": "Saldo em estoque"}}};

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
      const valor = registro[chave];
      if ((typeof valor === "string" && valor !== "") || typeof valor === "number") {
        campos.push({rotulo, valor: String(valor)});
      }
    }
    return json({campos});
  } catch {
    return erro(502, "Falha de comunicação com o QuarkClinic.");
  }
}

async function requisitarQuark(rota, token) {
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
    const dados = await resposta.json();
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

function formatarDataHoraVenda(valor) {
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
  try {
    const resposta = await requisitarQuark(rota + (parametros.size ? "?" + parametros : ""), token);
    if (resposta instanceof Response) return resposta;
    const lista = Array.isArray(resposta) ? resposta : resposta === null ? [] : [resposta];
    const registros = [];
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
        let valor = registro?.[chave];
        if (item.rota === "/v1/vendas/{id}" && camposDataVenda.has(chave)) {
          if (chave === "dataPagamento" && typeof valor === "number" &&
              /^\d{2}[-/]\d{2}[-/]\d{4}$/.test(registro.dataPagamentoFormatada ?? "")) {
            valor = registro.dataPagamentoFormatada;
          }
          valor = chave === "dataConta" || chave === "dateCreated"
            ? formatarDataHoraVenda(valor)
            : formatarDataVenda(valor);
        }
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
