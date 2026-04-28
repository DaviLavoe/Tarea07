const express = require('express');
const router = express.Router();
const autenticacionControlador = require('../controllers/autenticacion.controlador');

router.post('/register', autenticacionControlador.register);
router.post('/login', autenticacionControlador.login);

module.exports = router;
