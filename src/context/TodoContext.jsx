import { createContext, useContext, useState, useEffect } from 'react';
import { loadTodos, saveTodos, loadFolders, saveFolders } from '../utils/localStorage';

const TodoContext = createContext();

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within TodoProvider');
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedTab, setSelectedTab] = useState('today'); // 'today', 'week', 'later'
  const [selectedFolder, setSelectedFolder] = useState(null); // null이면 전체 보기

  // 초기 데이터 로드
  useEffect(() => {
    const loadedTodos = loadTodos();
    const loadedFolders = loadFolders();
    setTodos(loadedTodos);
    setFolders(loadedFolders);
  }, []);

  // 할일 목록 변경 시 저장
  useEffect(() => {
    if (todos.length >= 0) {
      saveTodos(todos);
    }
  }, [todos]);

  // 폴더 목록 변경 시 저장
  useEffect(() => {
    if (folders.length > 0) {
      saveFolders(folders);
    }
  }, [folders]);

  // 할일 추가
  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now().toString(),
      title: todoData.title,
      memo: todoData.memo || '',
      dueDate: todoData.dueDate || '',
      dueTime: todoData.dueTime || '',
      folderId: todoData.folderId || null,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([...todos, newTodo]);
  };

  // 할일 수정
  const updateTodo = (id, updatedData) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, ...updatedData } : todo
    ));
  };

  // 할일 삭제
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 할일 완료 토글
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 폴더 추가
  const addFolder = (folderData) => {
    const newFolder = {
      id: Date.now().toString(),
      name: folderData.name,
      color: folderData.color
    };
    setFolders([...folders, newFolder]);
  };

  // 폴더 수정
  const updateFolder = (id, updatedData) => {
    setFolders(folders.map(folder =>
      folder.id === id ? { ...folder, ...updatedData } : folder
    ));
  };

  // 폴더 삭제
  const deleteFolder = (id) => {
    // 해당 폴더의 할일들의 folderId를 null로 변경
    setTodos(todos.map(todo =>
      todo.folderId === id ? { ...todo, folderId: null } : todo
    ));
    setFolders(folders.filter(folder => folder.id !== id));
  };

  const value = {
    todos,
    folders,
    selectedTab,
    selectedFolder,
    setSelectedTab,
    setSelectedFolder,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    addFolder,
    updateFolder,
    deleteFolder
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};
