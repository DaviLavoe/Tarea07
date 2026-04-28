require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/base_datos');

const autenticacionRutas = require('./routes/autenticacion.rutas');
const clienteRutas = require('./routes/cliente.rutas');
const usuarioRutas = require('./routes/usuario.rutas');

require('./models/Usuario');
require('./models/Cliente');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', autenticacionRutas);
app.use('/api/clients', clienteRutas);
app.use('/api/usuarios', usuarioRutas);

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos MySQL establecida correctamente.');

    await sequelize.sync({ alter: true });
    console.log('Modelos sincronizados con la base de datos.');

    const bcrypt = require('bcryptjs');
    const adminEmail = 'da783519@gmail.com';
    const adminExists = await sequelize.models.Usuario.findOne({ where: { email: adminEmail } });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Davi1412', salt);
      await sequelize.models.Usuario.create({
        email: adminEmail,
        password: hashedPassword,
        rol: 'admin'
      });
      console.log('Usuario Administrador creado exitosamente.');
    } else if (adminExists.rol !== 'admin') {
      await adminExists.update({ rol: 'admin' });
      console.log('El usuario ya existía y se actualizó a Administrador.');
    }

    app.listen(PORT, () => {
      console.log(`Servidor backend corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar con la base de datos o iniciar el servidor:', error);
    if (error.original && error.original.code === 'ER_BAD_DB_ERROR') {
      console.log('RECOMENDACIÓN: Abre phpMyAdmin y crea una base de datos vacía llamada "RClientes", luego vuelve a iniciar el servidor.');
    }
  }
};

startServer();
