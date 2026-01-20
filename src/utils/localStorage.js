// 로컬 스토리지 키
const TODOS_KEY = 'todos';
const FOLDERS_KEY = 'folders';

// 할일 목록 불러오기
export const loadTodos = () => {
  try {
    const data = localStorage.getItem(TODOS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('할일 목록을 불러오는데 실패했습니다:', error);
    return [];
  }
};

// 할일 목록 저장하기
export const saveTodos = (todos) => {
  try {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('할일 목록을 저장하는데 실패했습니다:', error);
  }
};

// 폴더 목록 불러오기
export const loadFolders = () => {
  try {
    const data = localStorage.getItem(FOLDERS_KEY);
    if (data) {
      return JSON.parse(data);
    }
    // 기본 폴더 반환
    return [
      { id: 'work', name: '업무', color: '#FFD4D4' },
      { id: 'personal', name: '개인', color: '#D4E4FF' },
      { id: 'study', name: '공부', color: '#D4FFD4' }
    ];
  } catch (error) {
    console.error('폴더 목록을 불러오는데 실패했습니다:', error);
    return [
      { id: 'work', name: '업무', color: '#FFD4D4' },
      { id: 'personal', name: '개인', color: '#D4E4FF' },
      { id: 'study', name: '공부', color: '#D4FFD4' }
    ];
  }
};

// 폴더 목록 저장하기
export const saveFolders = (folders) => {
  try {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  } catch (error) {
    console.error('폴더 목록을 저장하는데 실패했습니다:', error);
  }
};
