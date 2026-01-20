import { useTodo } from '../../context/TodoContext';
import { isToday } from '../../utils/dateHelpers';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  const { todos, folders } = useTodo();

  // 오늘의 할일만 필터링
  const todayTodos = todos.filter(todo => isToday(todo.dueDate));
  
  // 완료된 할일 개수
  const completedCount = todayTodos.filter(todo => todo.completed).length;
  const totalCount = todayTodos.length;
  
  // 완료율 계산
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // 폴더 ID로 폴더 찾기
  const getFolderById = (folderId) => {
    return folders.find(folder => folder.id === folderId);
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h2 className={styles.title}>오늘의 일정</h2>
        <div className={styles.stats}>
          <span className={styles.statsText}>
            {completedCount} / {totalCount} 완료
          </span>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <span className={styles.percentage}>{completionRate}%</span>
        </div>
      </div>

      <div className={styles.todoList}>
        {todayTodos.length === 0 ? (
          <p className={styles.emptyMessage}>오늘 예정된 할일이 없습니다 ✨</p>
        ) : (
          todayTodos.map(todo => {
            const folder = getFolderById(todo.folderId);
            return (
              <div 
                key={todo.id} 
                className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
                style={{ borderLeftColor: folder?.color || '#E0E0E0' }}
              >
                <div className={styles.todoContent}>
                  <h4 className={styles.todoTitle}>{todo.title}</h4>
                  {todo.memo && <p className={styles.todoMemo}>{todo.memo}</p>}
                  <div className={styles.todoMeta}>
                    {todo.dueTime && (
                      <span className={styles.time}>⏰ {todo.dueTime}</span>
                    )}
                    {folder && (
                      <span 
                        className={styles.folder}
                        style={{ backgroundColor: folder.color }}
                      >
                        {folder.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Dashboard;
