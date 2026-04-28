const fs = require('fs');

const replaceInFile = (file, replacements) => {
  let content = fs.readFileSync(file, 'utf8');
  for (const [search, replace] of replacements) {
    content = content.split(search).join(replace);
  }
  fs.writeFileSync(file, content);
}

replaceInFile('backend/package.json', [['server.js', 'servidor.js']]);

replaceInFile('backend/src/models/Usuario.js', [
  ['../config/database', '../config/base_datos'],
  ["define('User'", "define('Usuario'"],
  ['const User =', 'const Usuario ='],
  ['module.exports = User', 'module.exports = Usuario']
]);

replaceInFile('backend/src/models/Cliente.js', [
  ['../config/database', '../config/base_datos'],
  ['./User', './Usuario'],
  ['const User ', 'const Usuario '],
  ["define('Client'", "define('Cliente'"],
  ['const Client ', 'const Cliente '],
  ['userId', 'usuarioId'],
  ["as: 'clients'", "as: 'clientes'"],
  ["as: 'user'", "as: 'usuario'"],
  ['User.hasMany(Client', 'Usuario.hasMany(Cliente'],
  ['Client.belongsTo(User', 'Cliente.belongsTo(Usuario'],
  ['module.exports = Client', 'module.exports = Cliente']
]);

replaceInFile('backend/src/controllers/autenticacion.controlador.js', [
  ['../models/User', '../models/Usuario'],
  ['const User =', 'const Usuario ='],
  ['User.findOne', 'Usuario.findOne'],
  ['User.create', 'Usuario.create']
]);

replaceInFile('backend/src/controllers/cliente.controlador.js', [
  ['../models/Client', '../models/Cliente'],
  ['const Client =', 'const Cliente ='],
  ['Client.findAll', 'Cliente.findAll'],
  ['Client.findByPk', 'Cliente.findByPk'],
  ['Client.create', 'Cliente.create'],
  ['userId', 'usuarioId']
]);

replaceInFile('backend/src/routes/autenticacion.rutas.js', [
  ['../controllers/auth.controller', '../controllers/autenticacion.controlador'],
  ['authController', 'autenticacionControlador']
]);

replaceInFile('backend/src/routes/cliente.rutas.js', [
  ['../controllers/client.controller', '../controllers/cliente.controlador'],
  ['../middlewares/auth.middleware', '../middlewares/autenticacion.middleware'],
  ['clientController', 'clienteControlador'],
  ['authMiddleware', 'autenticacionMiddleware']
]);

replaceInFile('backend/src/servidor.js', [
  ['./config/database', './config/base_datos'],
  ['./routes/auth.routes', './routes/autenticacion.rutas'],
  ['./routes/client.routes', './routes/cliente.rutas'],
  ['./models/User', './models/Usuario'],
  ['./models/Client', './models/Cliente'],
  ['authRoutes', 'autenticacionRutas'],
  ['clientRoutes', 'clienteRutas']
]);

console.log('Archivos actualizados correctamente.');
