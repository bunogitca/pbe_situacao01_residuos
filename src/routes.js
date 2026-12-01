const express = require('express');
const router = express.Router();
const usuarioController = require('./controllers/usuario');
const ocorrenciaController = require('./controllers/ocorrencia');

router.get('/usuario', usuarioController.listar);
router.post('/usuario', usuarioController.criar);
router.put('/usuario/:id', usuarioController.atualizar);
router.delete('/usuario/:id', usuarioController.deletar);

router.get('/ocorrencia', ocorrenciaController.listar);
router.post('/ocorrencia', ocorrenciaController.criar);
router.put('/ocorrencia/:id', ocorrenciaController.atualizar);
router.delete('/ocorrencia/:id', ocorrenciaController.deletar);

module.exports = router;