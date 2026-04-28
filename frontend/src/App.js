import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [userRol, setUserRol] = useState(localStorage.getItem('userRol') || '');
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || '');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [activeTab, setActiveTab] = useState('clientes');

  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newClient, setNewClient] = useState({ name: '', email: '', phone: '', company: '' });
  const [editingClientId, setEditingClientId] = useState(null);

  const [usersList, setUsersList] = useState([]);
  const [newUser, setNewUser] = useState({ email: '', password: '', rol: 'usuario' });
  const [editingUserId, setEditingUserId] = useState(null);

  useEffect(() => {
    if (token) {
      fetchClients();
      if (userRol === 'admin') fetchUsuarios();
    }
  }, [token, searchTerm, userRol]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        setToken(data.token);
        setUserRol(data.user.rol);
        setUserEmail(data.user.email);
        localStorage.setItem('token', data.token);
        localStorage.setItem('userRol', data.user.rol);
        localStorage.setItem('userEmail', data.user.email);
      } else {
        alert('ERROR: ' + data.message);
      }
    } catch {
      alert('ERROR: No se pudo conectar con el servidor.');
    }
  };

  const handleLogout = () => {
    setToken(''); setUserRol(''); setUserEmail('');
    localStorage.removeItem('token');
    localStorage.removeItem('userRol');
    localStorage.removeItem('userEmail');
  };

  const fetchClients = async () => {
    try {
      const url = searchTerm
        ? `${API_URL}/clients?search=${searchTerm}&sortBy=name&order=ASC`
        : `${API_URL}/clients?sortBy=name&order=ASC`;
      const res = await fetch(url);
      const data = await res.json();
      setClients(data);
    } catch (e) { console.error(e); }
  };

  const handleSaveClient = async (e) => {
    e.preventDefault();
    const isEditing = editingClientId !== null;
    const url = isEditing ? `${API_URL}/clients/${editingClientId}` : `${API_URL}/clients`;
    try {
      const res = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(newClient)
      });
      if (res.ok) {
        setNewClient({ name: '', email: '', phone: '', company: '' });
        setEditingClientId(null);
        fetchClients();
      } else {
        const err = await res.json();
        alert('ERROR: ' + err.message);
      }
    } catch { alert('ERROR: Fallo al guardar cliente.'); }
  };

  const handleDeleteClient = async (id) => {
    if (!window.confirm('CONFIRMAR ELIMINACION DE REGISTRO?')) return;
    try {
      await fetch(`${API_URL}/clients/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchClients();
    } catch { alert('ERROR: Fallo al eliminar.'); }
  };

  const startEditClient = (client) => {
    setNewClient({ name: client.name, email: client.email, phone: client.phone || '', company: client.company || '' });
    setEditingClientId(client.id);
  };

  const cancelEditClient = () => {
    setEditingClientId(null);
    setNewClient({ name: '', email: '', phone: '', company: '' });
  };

  const fetchUsuarios = async () => {
    try {
      const res = await fetch(`${API_URL}/usuarios`, { headers: { 'Authorization': `Bearer ${token}` } });
      if (res.ok) setUsersList(await res.json());
    } catch (e) { console.error(e); }
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    const isEditing = editingUserId !== null;
    const url = isEditing ? `${API_URL}/usuarios/${editingUserId}` : `${API_URL}/auth/register`;
    try {
      const res = await fetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(newUser)
      });
      if (res.ok) {
        setNewUser({ email: '', password: '', rol: 'usuario' });
        setEditingUserId(null);
        fetchUsuarios();
      } else {
        const err = await res.json();
        alert('ERROR: ' + err.message);
      }
    } catch { alert('ERROR: Fallo al guardar usuario.'); }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('REVOCAR ACCESO DE ESTE USUARIO?')) return;
    try {
      const res = await fetch(`${API_URL}/usuarios/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchUsuarios();
      else { const err = await res.json(); alert('ERROR: ' + err.message); }
    } catch { alert('ERROR: Fallo al eliminar usuario.'); }
  };

  const startEditUser = (user) => {
    setNewUser({ email: user.email, password: '', rol: user.rol });
    setEditingUserId(user.id);
  };

  const cancelEditUser = () => {
    setEditingUserId(null);
    setNewUser({ email: '', password: '', rol: 'usuario' });
  };

  if (!token) {
    return (
      <div className="app-container">
        <div className="auth-container">
          <div className="auth-logo">
            ╔══════════════════╗<br />
            ║  RC-SYSTEM v2.0  ║<br />
            ╚══════════════════╝
          </div>
          <h2 className="auth-title cursor-blink">INICIAR SESION</h2>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>// IDENTIFICADOR DE USUARIO</label>
              <input
                type="email" required placeholder="usuario@dominio.com"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>// CLAVE DE ACCESO</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'} required placeholder="••••••••••"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
            <button className="btn-primary full-width" type="submit" style={{ marginTop: '10px' }}>
              &gt;&gt; ACCEDER AL SISTEMA
            </button>
          </form>
        </div>
        <p className="retro-footer">REGISTRO DE CLIENTES // SISTEMA SEGURO // © 2026</p>
      </div>
    );
  }

  return (
    <div className="app-container">

      {/* HEADER */}
      <header className="dashboard-header">
        <div>
          <div className="header-title">PANEL DE CONTROL</div>
        </div>
        <div className="header-user-info">
          <span className="header-user-email">👤 {userEmail}</span>
          <span className="header-user-rol">
            <span className={`badge ${userRol === 'admin' ? 'badge-admin' : 'badge-user'}`}>
              {userRol.toUpperCase()}
            </span>
          </span>
        </div>
        <button className="btn-danger" onClick={handleLogout}>SALIR</button>
      </header>

      {/* NAVEGACIÓN */}
      {userRol === 'admin' && (
        <nav className="tab-nav">
          <button className={`tab-btn ${activeTab === 'clientes' ? 'active' : ''}`} onClick={() => setActiveTab('clientes')}>
            &gt; CLIENTES
          </button>
          <button className={`tab-btn ${activeTab === 'usuarios' ? 'active' : ''}`} onClick={() => setActiveTab('usuarios')}>
            &gt; USUARIOS [ADMIN]
          </button>
        </nav>
      )}

      {/* PESTAÑA: CLIENTES */}
      {activeTab === 'clientes' && (
        <>
          <div className="card">
            <div className="card-title">{editingClientId ? 'MODIFICAR REGISTRO' : 'NUEVO REGISTRO DE CLIENTE'}</div>
            <form onSubmit={handleSaveClient}>
              <div className="inline-form">
                <input placeholder="Nombre completo" required value={newClient.name} onChange={(e) => setNewClient({ ...newClient, name: e.target.value })} />
                <input type="email" placeholder="Correo electrónico" required value={newClient.email} onChange={(e) => setNewClient({ ...newClient, email: e.target.value })} />
                <input placeholder="Teléfono" value={newClient.phone} onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })} />
                <input placeholder="Empresa" value={newClient.company} onChange={(e) => setNewClient({ ...newClient, company: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button className="btn-primary" type="submit">
                  {editingClientId ? '>> ACTUALIZAR' : '>> GUARDAR'}
                </button>
                {editingClientId && (
                  <button type="button" className="btn-cancel" onClick={cancelEditClient}>CANCELAR</button>
                )}
              </div>
            </form>
          </div>

          <div className="card">
            <div className="card-title">BASE DE DATOS // CLIENTES REGISTRADOS [{clients.length}]</div>
            <input
              className="search-bar"
              type="text"
              placeholder=">> BUSCAR POR NOMBRE..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="client-list">
              {clients.length === 0 ? (
                <div className="empty-state">
                  [ SIN REGISTROS EN LA BASE DE DATOS ]<br />
                  [ INGRESE UN CLIENTE PARA COMENZAR ]
                </div>
              ) : clients.map(client => (
                <div key={client.id} className="client-item">
                  <div style={{ flex: 1 }}>
                    <div className="client-name">{client.name}</div>
                    <div className="client-detail">
                      @ {client.email} &nbsp;|&nbsp; ☎ {client.phone || 'N/A'} &nbsp;|&nbsp; ◈ {client.company || 'N/A'}
                    </div>
                    <div className="client-audit">
                      ► REG. POR: {client.usuario?.email || 'N/A'} [{client.usuario?.rol?.toUpperCase() || 'N/A'}] — {new Date(client.createdAt).toLocaleString()}
                    </div>
                  </div>
                  {userRol === 'admin' && (
                    <div className="client-actions">
                      <button className="btn-warning" onClick={() => startEditClient(client)}>EDITAR</button>
                      <button className="btn-danger" onClick={() => handleDeleteClient(client.id)}>BORRAR</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* PESTAÑA: USUARIOS */}
      {activeTab === 'usuarios' && userRol === 'admin' && (
        <>
          <div className="card">
            <div className="card-title">{editingUserId ? 'MODIFICAR USUARIO' : 'REGISTRAR NUEVO USUARIO'}</div>
            <form onSubmit={handleSaveUser}>
              <div className="inline-form">
                <input type="email" placeholder="Correo electrónico" required value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
                <input type="password" placeholder={editingUserId ? "Nueva clave (opcional)" : "Contraseña"} required={!editingUserId} value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
                <select value={newUser.rol} onChange={(e) => setNewUser({ ...newUser, rol: e.target.value })} style={{ flex: 1, padding: '10px 12px', background: '#000', border: '1px solid #1a4a1a', borderLeft: '3px solid var(--retro-green)', color: 'var(--retro-green)', fontFamily: 'VT323, monospace', fontSize: '18px', outline: 'none' }}>
                  <option value="usuario">USUARIO ESTANDAR</option>
                  <option value="admin">ADMINISTRADOR</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button className="btn-primary" type="submit">
                  {editingUserId ? '>> ACTUALIZAR' : '>> REGISTRAR'}
                </button>
                {editingUserId && (
                  <button type="button" className="btn-cancel" onClick={cancelEditUser}>CANCELAR</button>
                )}
              </div>
            </form>
          </div>

          <div className="card">
            <div className="card-title">DIRECTORIO DE USUARIOS [{usersList.length}]</div>
            <div className="client-list">
              {usersList.map(user => (
                <div key={user.id} className="client-item">
                  <div style={{ flex: 1 }}>
                    <div className="client-name">{user.email}</div>
                    <div className="client-detail">
                      <span className={`badge ${user.rol === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                        {user.rol.toUpperCase()}
                      </span>
                      &nbsp;&nbsp; REG: {new Date(user.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="client-actions">
                    <button className="btn-warning" onClick={() => startEditUser(user)}>EDITAR</button>
                    {user.rol !== 'admin' && (
                      <button className="btn-danger" onClick={() => handleDeleteUser(user.id)}>REVOCAR</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <p className="retro-footer">REGISTRO DE CLIENTES // SISTEMA SEGURO // © 2026</p>
    </div>
  );
}

export default App;
