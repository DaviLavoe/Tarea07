const { Op } = require('sequelize');
const Cliente = require('../models/Cliente');

const getAllClients = async (req, res) => {
  try {
    const { search, sortBy = 'createdAt', order = 'DESC' } = req.query;

    const whereClause = {};

    if (search) {
      whereClause.name = {
        [Op.like]: `%${search}%`
      };
    }

    const validSortFields = ['id', 'name', 'email', 'company', 'createdAt'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const clients = await Cliente.findAll({
      where: whereClause,
      order: [[sortField, sortOrder]],
      attributes: { exclude: ['deletedAt'] },
      include: [{
        model: require('../models/Usuario'),
        as: 'usuario',
        attributes: ['email', 'rol']
      }]
    });

    res.status(200).json(clients);
  } catch (error) {
    console.error('Error en getAllClients:', error);
    res.status(500).json({ message: 'Error al obtener los clientes.' });
  }
};

const getClientById = async (req, res) => {
  try {
    const { id } = req.params;
    const client = await Cliente.findByPk(id, {
      attributes: { exclude: ['deletedAt'] }
    });

    if (!client) {
      return res.status(404).json({ message: 'Cliente no encontrado.' });
    }

    res.status(200).json(client);
  } catch (error) {
    console.error('Error en getClientById:', error);
    res.status(500).json({ message: 'Error al obtener el cliente.' });
  }
};

// Crear un nuevo cliente (Solo autenticados)
const createClient = async (req, res) => {
  try {
    const { name, email, phone, company, status } = req.body;
    const usuarioId = req.user.id; // Obtenido del token JWT a través del middleware

    if (!name || !email) {
      return res.status(400).json({ message: 'El nombre y el email son obligatorios.' });
    }

    const newClient = await Cliente.create({
      name,
      email,
      phone,
      company,
      status,
      usuarioId
    });

    res.status(201).json({
      message: 'Cliente creado exitosamente.',
      client: newClient
    });
  } catch (error) {
    console.error('Error en createClient:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'El email del cliente ya está registrado.' });
    }
    res.status(500).json({ message: 'Error al crear el cliente.' });
  }
};

const updateClient = async (req, res) => {
  try {
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ message: 'Acceso denegado. Solo administradores pueden editar clientes.' });
    }
    const { id } = req.params;
    const { name, email, phone, company, status } = req.body;

    const client = await Cliente.findByPk(id);

    if (!client) {
      return res.status(404).json({ message: 'Cliente no encontrado.' });
    }


    await client.update({
      name: name || client.name,
      email: email || client.email,
      phone: phone !== undefined ? phone : client.phone,
      company: company !== undefined ? company : client.company,
      status: status || client.status
    });

    res.status(200).json({
      message: 'Cliente actualizado exitosamente.',
      client
    });
  } catch (error) {
    console.error('Error en updateClient:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'El email provisto ya está en uso por otro cliente.' });
    }
    res.status(500).json({ message: 'Error al actualizar el cliente.' });
  }
};

const deleteClient = async (req, res) => {
  try {
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ message: 'Acceso denegado. Solo administradores pueden eliminar clientes.' });
    }
    const { id } = req.params;
    const client = await Cliente.findByPk(id);

    if (!client) {
      return res.status(404).json({ message: 'Cliente no encontrado.' });
    }

    await client.destroy();

    res.status(200).json({ message: 'Cliente eliminado exitosamente (Soft Delete aplicado).' });
  } catch (error) {
    console.error('Error en deleteClient:', error);
    res.status(500).json({ message: 'Error al eliminar el cliente.' });
  }
};

module.exports = {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient
};
