import { useState, useEffect } from 'react';
import { useTodo } from '../../context/TodoContext';
import { getToday } from '../../utils/dateHelpers';
import styles from './TodoForm.module.css';

const TodoForm = ({ editingTodo, onClose }) => {
  const { folders, addTodo, updateTodo } = useTodo();
  
  const [title, setTitle] = useState('');
  const [memo, setMemo] = useState('');
  const [dueDate, setDueDate] = useState(getToday());
  const [dueTime, setDueTime] = useState('');
  const [folderId, setFolderId] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setMemo(editingTodo.memo || '');
      setDueDate(editingTodo.dueDate || getToday());
      setDueTime(editingTodo.dueTime || '');
      setFolderId(editingTodo.folderId || '');
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('제목을 입력해주세요!');
      return;
    }

    const todoData = {
      title: title.trim(),
      memo: memo.trim(),
      dueDate,
      dueTime,
      folderId: folderId || null
    };

    if (editingTodo) {
      updateTodo(editingTodo.id, todoData);
    } else {
      addTodo(todoData);
    }

    // 폼 초기화
    setTitle('');
    setMemo('');
    setDueDate(getToday());
    setDueTime('');
    setFolderId('');
    
    if (onClose) {
      onClose();
    }
  };

  const handleCancel = () => {
    setTitle('');
    setMemo('');
    setDueDate(getToday());
    setDueTime('');
    setFolderId('');
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className={styles.todoForm}>
      <h3 className={styles.formTitle}>
        {editingTodo ? '할일 수정' : '새 할일 추가'}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>제목 *</label>
          <input
            type="text"
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="할일 제목을 입력하세요"
            autoFocus
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>메모</label>
          <textarea
            className={styles.textarea}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="메모를 입력하세요 (선택사항)"
            rows={3}
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>날짜</label>
            <input
              type="date"
              className={styles.input}
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>시간</label>
            <input
              type="time"
              className={styles.input}
              value={dueTime}
              onChange={(e) => setDueTime(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>폴더</label>
          <select
            className={styles.select}
            value={folderId}
            onChange={(e) => setFolderId(e.target.value)}
          >
            <option value="">폴더 선택 안함</option>
            {folders.map(folder => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelButton} onClick={handleCancel}>
            취소
          </button>
          <button type="submit" className={styles.submitButton}>
            {editingTodo ? '수정' : '추가'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
