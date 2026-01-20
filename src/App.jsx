import { TodoProvider } from './context/TodoContext';
import Dashboard from './components/Dashboard/Dashboard';
import TabBar from './components/TabBar/TabBar';
import FolderList from './components/FolderList/FolderList';
import TodoList from './components/TodoList/TodoList';
import styles from './App.module.css';

function App() {
  return (
    <TodoProvider>
      <div className={styles.app}>
        <header className={styles.header}>
          <h1 className={styles.logo}>✅ 할일 관리</h1>
          <p className={styles.subtitle}>오늘도 생산적인 하루 되세요!</p>
        </header>

        <main className={styles.main}>
          <div className={styles.leftColumn}>
            <Dashboard />
            <FolderList />
          </div>

          <div className={styles.rightColumn}>
            <TabBar />
            <TodoList />
          </div>
        </main>
      </div>
    </TodoProvider>
  );
}

export default App;
