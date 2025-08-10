
import React from 'react';
import UserList from './pages/UserList';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>User Management</h1>
      </header>
      <main className={styles.main}>
        <UserList />
      </main>
    </div>
  );
}

export default App;
