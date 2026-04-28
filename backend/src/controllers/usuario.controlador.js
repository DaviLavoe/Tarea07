const Usuario = require('../models/Usuario');

const getUsuarios = async (req, res) => {
  try {
    if (req.user.rol !== 'admin') return res.status(403).json({ message: 'Acceso denegado. Solo administradores.' });
    const users = await Usuario.findAll({ attributes: { exclude: ['password'] } });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios.' });
  }
};

const deleteUsuario = async (req, res) => {
  try {
    if (req.user.rol !== 'admin') return res.status(403).json({ message: 'Acceso denegado. Solo administradores.' });
    const { id } = req.params;
    if (parseInt(id) === req.user.id) return res.status(400).json({ message: 'No puedes eliminarte a ti mismo.' });

    await Usuario.destroy({ where: { id } });
    res.status(200).json({ message: 'Usuario eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario.' });
  }
};

const updateUsuario = async (req, res) => {
  try {
    if (req.user.rol !== 'admin') return res.status(403).json({ message: 'Acceso denegado. Solo administradores.' });
    const { id } = req.params;
    const { email, rol, password } = req.body;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado.' });

    if (password && password.trim() !== "") {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      usuario.password = await bcrypt.hash(password, salt);
    }

    usuario.email = email || usuario.email;
    usuario.rol = rol || usuario.rol;

    await usuario.save();
    res.status(200).json({ message: 'Usuario actualizado correctamente.', user: { id: usuario.id, email: usuario.email, rol: usuario.rol } });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario.' });
  }
};

module.exports = {
  getUsuarios,
  deleteUsuario,
  updateUsuario
};
