import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './UserList.module.css';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newUserData, setNewUserData] = useState({ name: '', email: '' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get('http://localhost:5000/api/users')
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/api/users/${id}`)
      .then(() => fetchUsers())
      .catch(error => console.error('Error deleting user:', error));
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
  };

  const closeEditModal = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '' });
  };

  const handleEditChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    axios.put(`http://localhost:5000/api/users/${editingUser._id}`, formData)
      .then(() => {
        fetchUsers();
        closeEditModal();
      })
      .catch(error => console.error('Error updating user:', error));
  };

  const openCreateModal = () => {
    setShowCreateModal(true);
    setNewUserData({ name: '', email: '' });
  };

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setNewUserData({ name: '', email: '' });
  };

  const handleCreateChange = (e) => {
    setNewUserData({ ...newUserData, [e.target.name]: e.target.value });
  };

  const handleCreate = () => {
    axios.post('http://localhost:5000/api/users', newUserData)
      .then(() => {
        fetchUsers();
        closeCreateModal();
      })
      .catch(error => console.error('Error creating user:', error));
  };

  return (
    <div className={styles.container}>
      <button className={styles.addBtn} onClick={openCreateModal}>Add User</button>
      <div className={styles.cardGrid}>
        {users.map(user => (
          <div key={user._id} className={styles.card}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <div className={styles.actions}>
              <button className={styles.editBtn} onClick={() => openEditModal(user)}>Edit</button>
              <button className={styles.deleteBtn} onClick={() => handleDelete(user._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {editingUser && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Edit User</h3>
            <input type="text" name="name" value={formData.name} onChange={handleEditChange} placeholder="Name" />
            <input type="email" name="email" value={formData.email} onChange={handleEditChange} placeholder="Email" />
            <div className={styles.modalActions}>
              <button onClick={handleUpdate} className={styles.saveBtn}>Save</button>
              <button onClick={closeEditModal} className={styles.cancelBtn}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Create User</h3>
            <input type="text" name="name" value={newUserData.name} onChange={handleCreateChange} placeholder="Name" />
            <input type="email" name="email" value={newUserData.email} onChange={handleCreateChange} placeholder="Email" />
            <div className={styles.modalActions}>
              <button onClick={handleCreate} className={styles.saveBtn}>Create</button>
              <button onClick={closeCreateModal} className={styles.cancelBtn}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;