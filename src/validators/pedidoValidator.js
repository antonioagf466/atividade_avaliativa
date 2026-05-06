const SITUACOES_VALIDAS = ['aberto', 'pago', 'finalizado'];


function validarCriacaoPedido(body) {
  const erros = [];


  if (!body.clienteCpf || String(body.clienteCpf).trim() === '') {
    erros.push('O CPF do cliente é obrigatório.');
  } else {
    const cpfLimpo = String(body.clienteCpf).trim();
    if (!/^\d{9}$/.test(cpfLimpo)) {
      erros.push('O CPF deve ser numérico e possuir 9 algarismos.');
    }
  }

  if (!body.clienteNome || String(body.clienteNome).trim() === '') {
    erros.push('O nome do cliente é obrigatório.');
  } else {

    if (String(body.clienteNome).trim().length < 5) {
      erros.push('O nome do cliente deve ter pelo menos 5 caracteres.');
    }
  }

  if (!body.produtoNome || String(body.produtoNome).trim() === '') {
    erros.push('O nome do produto é obrigatório.');
  } else {

    if (String(body.produtoNome).trim().length < 5) {
      erros.push('O nome do produto deve ter pelo menos 5 caracteres.');
    }
  }

  if (body.produtoPreco === undefined || body.produtoPreco === null || body.produtoPreco === '') {
    erros.push('O preço do produto é obrigatório.');
  } else {
    const preco = Number(body.produtoPreco);
    if (isNaN(preco) || preco <= 0) {
      erros.push('O preço do produto deve ser um número positivo.');
    }
  }

  return {
    valido: erros.length === 0,
    erros
  };
}

function validarFiltroSituacao(situacao) {
  const erros = [];

  if (situacao && !SITUACOES_VALIDAS.includes(situacao)) {
    erros.push(`Situação inválida. Valores permitidos: ${SITUACOES_VALIDAS.join(', ')}.`);
  }

  return {
    valido: erros.length === 0,
    erros
  };
}

function validarCodigoPedido(codigo) {
  const erros = [];

  if (codigo === undefined || codigo === null || codigo === '') {
    erros.push(' O código do pedido é obrigatório.');
  } else {

    const codigoNum = Number(codigo);
    if (isNaN(codigoNum) || !Number.isInteger(codigoNum)) {
      erros.push('O código do pedido deve ser um número inteiro.');
    }
  }

  return {
    valido: erros.length === 0,
    erros
  };
}

function validarAtualizacaoSituacao(body) {
  const erros = [];

  if (!body.situacao || String(body.situacao).trim() === '') {
    erros.push('A situação do pedido é obrigatória.');
  } else {
    if (!SITUACOES_VALIDAS.includes(body.situacao)) {
      erros.push(`Situação inválida. Valores permitidos: ${SITUACOES_VALIDAS.join(', ')}.`);
    }
  }

  return {
    valido: erros.length === 0,
    erros
  };
}

module.exports = {validarCriacaoPedido, validarFiltroSituacao, validarCodigoPedido, validarAtualizacaoSituacao};