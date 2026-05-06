

const express = require('express');

const router = express.Router();

const pedidoController = require('../controllers/pedidoController');

router.post('/', pedidoController.criarPedido);

router.get('/', pedidoController.listarPedidos);

router.get('/:codigo', pedidoController.consultarPedido);

router.patch('/:codigo', pedidoController.atualizarSituacao);


router.delete('/:codigo', pedidoController.deletarPedido);

module.exports = router;