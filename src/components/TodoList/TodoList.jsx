import { useState } from 'react';
import { useTodo } from '../../context/TodoContext';
import { isToday, isThisWeek, isLater } from '../../utils/dateHelpers';
import TodoItem from '../TodoItem/TodoItem';
import TodoForm from '../TodoForm/TodoForm';
import styles from './TodoList.module.css';

const TodoList = () => {
  const { todos, selectedTab, selectedFolder } = useTodo();
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // 탭에 따른 필터링
  const filterByTab = (todo) => {
    switch (selectedTab) {
      case 'today':
        return isToday(todo.dueDate);
      case 'week':
        return isThisWeek(todo.dueDate);
      case 'later':
        return isLater(todo.dueDate);
      default:
        return true;
    }
  };

  // 폴더에 따른 필터링
  const filterByFolder = (todo) => {
    if (selectedFolder === null) return true;
    return todo.folderId === selectedFolder;
  };

  // 필터링된 할일 목록
  const filteredTodos = todos
    .filter(filterByTab)
    .filter(filterByFolder)
    .sort((a, b) => {
      // 날짜순 정렬
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      
      const dateCompare = a.dueDate.localeCompare(b.dueDate);
      if (dateCompare !== 0) return dateCompare;
      
      // 같은 날짜면 시간순 정렬
      if (!a.dueTime && !b.dueTime) return 0;
      if (!a.dueTime) return 1;
      if (!b.dueTime) return -1;
      return a.dueTime.localeCompare(b.dueTime);
    });

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTodo(null);
  };

  const handleAddNew = () => {
    setEditingTodo(null);
    setShowForm(true);
  };

  const getTabLabel = () => {
    switch (selectedTab) {
      case 'today':
        return '오늘';
      case 'week':
        return '이번주';
      case 'later':
        return '나중에';
      default:
        return '전체';
    }
  };

  return (
    <div className={styles.todoList}>
      <div className={styles.header}>
        <h3 className={styles.title}>{getTabLabel()} 할일</h3>
        <button className={styles.addButton} onClick={handleAddNew}>
          + 할일 추가
        </button>
      </div>

      {showForm && (
        <div className={styles.formWrapper}>
          <TodoForm editingTodo={editingTodo} onClose={handleCloseForm} />
        </div>
      )}

      <div className={styles.list}>
        {filteredTodos.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyText}>할일이 없습니다 ✨</p>
            <p className={styles.emptySubtext}>새로운 할일을 추가해보세요!</p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onEdit={handleEdit} />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;
