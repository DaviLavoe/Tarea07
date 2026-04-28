const express = require('express');
const router = express.Router();
const usuarioControlador = require('../controllers/usuario.controlador');
const authMiddleware = require('../middlewares/autenticacion.middleware');

router.get('/', authMiddleware, usuarioControlador.getUsuarios);
router.delete('/:id', authMiddleware, usuarioControlador.deleteUsuario);
router.put('/:id', authMiddleware, usuarioControlador.updateUsuario);

module.exports = router;
