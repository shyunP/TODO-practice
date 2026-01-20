import { useTodo } from '../../context/TodoContext';
import { formatDisplayDate } from '../../utils/dateHelpers';
import styles from './TodoItem.module.css';

const TodoItem = ({ todo, onEdit }) => {
  const { folders, toggleTodo, deleteTodo } = useTodo();

  const folder = folders.find(f => f.id === todo.folderId);

  const handleDelete = () => {
    if (window.confirm('이 할일을 삭제하시겠습니까?')) {
      deleteTodo(todo.id);
    }
  };

  return (
    <div 
      className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
      style={{ borderLeftColor: folder?.color || '#E0E0E0' }}
    >
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      <div className={styles.content}>
        <h4 className={styles.title}>{todo.title}</h4>
        {todo.memo && <p className={styles.memo}>{todo.memo}</p>}
        <div className={styles.meta}>
          {todo.dueDate && (
            <span className={styles.date}>
              📅 {formatDisplayDate(todo.dueDate, todo.dueTime)}
            </span>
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

      <div className={styles.actions}>
        <button 
          className={styles.editButton}
          onClick={() => onEdit(todo)}
        >
          ✏️
        </button>
        <button 
          className={styles.deleteButton}
          onClick={handleDelete}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
