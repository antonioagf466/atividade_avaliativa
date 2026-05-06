const pedidoRepository = require('../repositories/pedidoRepository');
const validator = require('../validators/pedidoValidator');

const criarPedido = (req, res) => {
  const { clienteCpf, clienteNome, produtoNome, produtoPreco } = req.body;

  const resultado = validator.validarCriacaoPedido({ clienteCpf, clienteNome, produtoNome, produtoPreco });

  if (!resultado.valido) {
    return res.status(400).json({ erros: resultado.erros });
  }

  const novoPedido = pedidoRepository.criar({ clienteCpf, clienteNome, produtoNome, produtoPreco });

  return res.status(201).json({
    mensagem: 'Pedido feito com sucesso!',
    pedido: novoPedido
  });
};

function listarPedidos(req, res) {
  const { situacao } = req.query;

  if (situacao) {
    const resultado = validator.validarFiltroSituacao(situacao);
    if (!resultado.valido) {
      return res.status(400).json({ erros: resultado.erros });
    }
  }

  const pedidos = pedidoRepository.listar(situacao);

  const resposta = pedidos.map(p => ({
    codigo: p.codigo,
    dataHora: p.dataHora,
    clienteNome: p.clienteNome,
    produtoNome: p.produtoNome,
    situacao: p.situacao,
    valorTotal: p.produtoPreco
  }));

  return res.status(200).json(resposta);
}

function consultarPedido(req, res) {
  const { codigo } = req.params;

  const resultado = validator.validarCodigoPedido(codigo);
  if (!resultado.valido) {
    return res.status(400).json({ erros: resultado.erros });
  }

  const pedido = pedidoRepository.buscarPorCodigo(Number(codigo));

  if (!pedido) {
    return res.status(404).json({ erro: `Pedido com código ${codigo} não encontrado.` });
  }

  const resposta = {
    codigo: pedido.codigo,
    dataHora: pedido.dataHora,
    clienteCpf: pedido.clienteCpf,
    clienteNome: pedido.clienteNome,
    produtoNome: pedido.produtoNome,
    situacao: pedido.situacao,
    valorTotal: pedido.produtoPreco
  };

  return res.status(200).json(resposta);
}

function atualizarSituacao(req, res) {
  const { codigo } = req.params;

  const resultadoCodigo = validator.validarCodigoPedido(codigo);
  if (!resultadoCodigo.valido) {
    return res.status(400).json({ erros: resultadoCodigo.erros });
  }

  const resultadoSituacao = validator.validarAtualizacaoSituacao(req.body);
  if (!resultadoSituacao.valido) {
    return res.status(400).json({ erros: resultadoSituacao.erros });
  }

  const pedidoAtualizado = pedidoRepository.atualizarSituacao(Number(codigo), req.body.situacao);

  if (!pedidoAtualizado) {
    return res.status(404).json({ erro: `Pedido com código ${codigo} não encontrado.` });
  }

  return res.status(200).json(pedidoAtualizado);
}

function deletarPedido(req, res) {
  const { codigo } = req.params;

  const resultado = validator.validarCodigoPedido(codigo);
  if (!resultado.valido) {
    return res.status(400).json({ erros: resultado.erros });
  }

  const deletou = pedidoRepository.deletar(Number(codigo));

  if (!deletou) {
    return res.status(404).json({ erro: `Pedido com código ${codigo} não encontrado.` });
  }

  return res.status(200).json({ mensagem: `Pedido ${codigo} removido com sucesso.` });
}

module.exports = { criarPedido, listarPedidos, consultarPedido, atualizarSituacao, deletarPedido };