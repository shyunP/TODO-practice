import { useTodo } from '../../context/TodoContext';
import styles from './TabBar.module.css';

const TabBar = () => {
  const { selectedTab, setSelectedTab } = useTodo();

  const tabs = [
    { id: 'today', label: '오늘' },
    { id: 'week', label: '이번주' },
    { id: 'later', label: '나중에' }
  ];

  return (
    <div className={styles.tabBar}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`${styles.tab} ${selectedTab === tab.id ? styles.active : ''}`}
          onClick={() => setSelectedTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabBar;
