const express = require('express');
const router = express.Router();
const clienteControlador = require('../controllers/cliente.controlador');
const autenticacionMiddleware = require('../middlewares/autenticacion.middleware');

router.get('/', clienteControlador.getAllClients);
router.get('/:id', clienteControlador.getClientById);

router.post('/', autenticacionMiddleware, clienteControlador.createClient);
router.put('/:id', autenticacionMiddleware, clienteControlador.updateClient);
router.delete('/:id', autenticacionMiddleware, clienteControlador.deleteClient);

module.exports = router;
