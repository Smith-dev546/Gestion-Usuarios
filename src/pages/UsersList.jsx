import { useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { userService } from '../services/user.service';
import { formatDate, formatRole } from '../utils/helpers';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Table from '../components/common/Table';
import Modal from '../components/common/Modal';
import Alert from '../components/common/Alert';
import UserForm from '../components/users/UserForm';
import { HiOutlineSearch, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';
import './UsersList.css';

const UsersList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [alert, setAlert] = useState(null);

  const {
    data: usersData,
    loading,
    execute: fetchUsers
  } = useApi(userService.getAllUsers);

  const {
    loading: deleteLoading,
    execute: deleteUserExecute
  } = useApi(userService.deleteUser);

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (usersData?.data) {
      filterUsers(searchTerm);
    }
  }, [usersData, searchTerm]);

  const loadUsers = async () => {
    try {
      await fetchUsers();
    } catch (error) {
      showAlert('error', 'Error al cargar usuarios');
    }
  };

  const filterUsers = (term) => {
    // Laravel devuelve datos paginados en data.data
    const users = usersData?.data?.data || usersData?.data || [];
    if (!users.length) return;

    if (!term.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(term.toLowerCase()) ||
      user.email.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`¿Estás seguro de eliminar a ${user.name}?`)) {
      return;
    }

    try {
      await deleteUserExecute(user.id);
      showAlert('success', 'Usuario eliminado correctamente');
      loadUsers();
    } catch (error) {
      showAlert('error', error.message || 'Error al eliminar usuario');
    }
  };

  const handleFormSuccess = () => {
    setIsModalOpen(false);
    loadUsers();
    showAlert('success', selectedUser ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente');
  };

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  const columns = [
    {
      header: 'Nombre',
      accessor: 'name',
      width: '25%',
    },
    {
      header: 'Email',
      accessor: 'email',
      width: '25%',
    },
    {
      header: 'Rol',
      accessor: 'role',
      width: '15%',
      render: (user) => (
        <span className={`badge badge--${user.role}`}>
          {formatRole(user.role)}
        </span>
      ),
    },
    {
      header: 'Estado',
      accessor: 'isActive',
      width: '10%',
      render: (user) => (
        <span className={`badge ${user.isActive ? 'badge--success' : 'badge--danger'}`}>
          {user.isActive ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
    {
      header: 'Fecha Registro',
      accessor: 'created_at',
      width: '15%',
      render: (user) => formatDate(user.created_at),
    },
    {
      header: 'Acciones',
      accessor: 'actions',
      width: '10%',
      render: (user) => (
        <div className="table-actions">
          <button
            className="action-btn action-btn--edit"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(user);
            }}
            title="Editar"
          >
            <HiOutlinePencil />
          </button>
          <button
            className="action-btn action-btn--delete"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(user);
            }}
            title="Eliminar"
            disabled={deleteLoading}
          >
            <HiOutlineTrash />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="users-list">
      <div className="users-list__header">
        <div>
          <h1 className="users-list__title">Gestión de Usuarios</h1>
          <p className="users-list__subtitle">
            Administra todos los usuarios del sistema
          </p>
        </div>
        <Button variant="primary" onClick={handleCreate}>
          + Crear Usuario
        </Button>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      <Card>
        <div className="users-list__search">
          <input
            type="text"
            placeholder="Buscar por nombre o email..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
          <HiOutlineSearch className="search-icon" />
        </div>

        <Table
          columns={columns}
          data={filteredUsers}
          loading={loading}
          emptyMessage="No se encontraron usuarios"
        />

        {filteredUsers.length > 0 && (
          <div className="users-list__footer">
            <p className="users-count">
              Mostrando {filteredUsers.length} de {usersData?.data?.length || 0} usuarios
            </p>
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedUser ? 'Editar Usuario' : 'Crear Usuario'}
        size="large"
      >
        <UserForm
          user={selectedUser}
          onSuccess={handleFormSuccess}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default UsersList;
