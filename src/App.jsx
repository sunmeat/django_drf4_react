import { useState } from 'react';
import Header from './components/Header';
import Nav from './components/Nav';
import Sidebar from './components/Sidebar';
import DetailPane from './components/DetailPane';
import styles from './App.module.css';

const TABS = ['artists', 'albums', 'tracks'];

export default function App() {
  const [tab, setTab] = useState('artists');
  const [selectedId, setSelectedId] = useState(null);

  function handleTabChange(newTab) {
    setTab(newTab);
    setSelectedId(null);
  }

  return (
    <div className={styles.app}>
      <Header />
      <Nav tab={tab} tabs={TABS} onChange={handleTabChange} />
      <div className={styles.layout}>
        <Sidebar tab={tab} selectedId={selectedId} onSelect={setSelectedId} />
        <DetailPane tab={tab} selectedId={selectedId} />
      </div>
    </div>
  );
}