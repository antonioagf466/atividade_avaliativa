const fs = require('fs');
const path = require('path');

const ARQUIVO_DADOS = path.join(__dirname, '..', 'data', 'pedido.json');


function lerTodos() {
  try {
    const conteudo = fs.readFileSync(ARQUIVO_DADOS, 'utf-8');
    return JSON.parse(conteudo);
  } catch (erro) {
    return [];
  }
}

function salvarTodos(pedidos) {
  fs.writeFileSync(ARQUIVO_DADOS, JSON.stringify(pedidos, null, 2), 'utf-8');
}


function gerarProximoCodigo() {
  const pedidos = lerTodos();

  if (pedidos.length === 0) return 1;

  const maiorCodigo = Math.max(...pedidos.map(p => p.codigo));
  return maiorCodigo + 1;
}

function criar(dadosPedido) {
  const pedidos = lerTodos();


  const novoPedido = {
    codigo: gerarProximoCodigo(),               
    dataHora: new Date().toISOString(),          
    clienteCpf: dadosPedido.clienteCpf,          
    clienteNome: dadosPedido.clienteNome,        
    produtoNome: dadosPedido.produtoNome,        
    produtoPreco: dadosPedido.produtoPreco,      
    situacao: 'aberto'                           
  };

  pedidos.push(novoPedido);
  salvarTodos(pedidos);

  return novoPedido;
}

function listar(filtroSituacao) {
  let pedidos = lerTodos();

  if (filtroSituacao) {
    pedidos = pedidos.filter(p => p.situacao === filtroSituacao);
  }

  return pedidos;
}

function buscarPorCodigo(codigo) {
  const pedidos = lerTodos();
  return pedidos.find(p => p.codigo === codigo);
}


function atualizarSituacao(codigo, novaSituacao) {
  const pedidos = lerTodos();

  const indice = pedidos.findIndex(p => p.codigo === codigo);

  if (indice === -1) return null;

  pedidos[indice].situacao = novaSituacao;
  salvarTodos(pedidos);

  return pedidos[indice];
}

function deletar(codigo) {
  const pedidos = lerTodos();

  const indice = pedidos.findIndex(p => p.codigo === codigo);

  if (indice === -1) return false;

  pedidos.splice(indice, 1);
  salvarTodos(pedidos);

  return true;
}


module.exports = {criar, listar, buscarPorCodigo, atualizarSituacao, deletar};