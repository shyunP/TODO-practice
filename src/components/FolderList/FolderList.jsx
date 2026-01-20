import { useState } from 'react';
import { useTodo } from '../../context/TodoContext';
import styles from './FolderList.module.css';

const FolderList = () => {
  const { folders, selectedFolder, setSelectedFolder, addFolder, deleteFolder } = useTodo();
  const [isAdding, setIsAdding] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState('#FFE4E4');

  const pastelColors = [
    '#FFD4D4', '#FFE4D4', '#FFF4D4', '#D4FFD4', '#D4FFE4',
    '#D4FFFF', '#D4E4FF', '#E4D4FF', '#FFD4FF', '#FFD4E4'
  ];

  const handleAddFolder = () => {
    if (newFolderName.trim()) {
      addFolder({ name: newFolderName, color: newFolderColor });
      setNewFolderName('');
      setNewFolderColor('#FFE4E4');
      setIsAdding(false);
    }
  };

  const handleDeleteFolder = (e, folderId) => {
    e.stopPropagation();
    if (window.confirm('이 폴더를 삭제하시겠습니까? (폴더 내 할일은 유지됩니다)')) {
      deleteFolder(folderId);
      if (selectedFolder === folderId) {
        setSelectedFolder(null);
      }
    }
  };

  return (
    <div className={styles.folderList}>
      <div className={styles.header}>
        <h3 className={styles.title}>폴더</h3>
        <button 
          className={styles.addButton}
          onClick={() => setIsAdding(!isAdding)}
        >
          {isAdding ? '−' : '+'}
        </button>
      </div>

      {isAdding && (
        <div className={styles.addForm}>
          <input
            type="text"
            className={styles.input}
            placeholder="폴더 이름"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddFolder()}
          />
          <div className={styles.colorPicker}>
            {pastelColors.map(color => (
              <button
                key={color}
                className={`${styles.colorOption} ${newFolderColor === color ? styles.selected : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setNewFolderColor(color)}
              />
            ))}
          </div>
          <button className={styles.saveButton} onClick={handleAddFolder}>
            저장
          </button>
        </div>
      )}

      <div className={styles.folders}>
        <button
          className={`${styles.folder} ${selectedFolder === null ? styles.active : ''}`}
          onClick={() => setSelectedFolder(null)}
        >
          <span className={styles.folderIcon}>📋</span>
          <span className={styles.folderName}>전체</span>
        </button>

        {folders.map(folder => (
          <button
            key={folder.id}
            className={`${styles.folder} ${selectedFolder === folder.id ? styles.active : ''}`}
            onClick={() => setSelectedFolder(folder.id)}
          >
            <span 
              className={styles.folderColor}
              style={{ backgroundColor: folder.color }}
            />
            <span className={styles.folderName}>{folder.name}</span>
            <button
              className={styles.deleteButton}
              onClick={(e) => handleDeleteFolder(e, folder.id)}
            >
              ×
            </button>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FolderList;
