import React from 'react';
import './index.css';
import { AppProvider } from './context/AppContext';
import Budgets from './components/Budgets/Budgets';

function App() {
  return (
    <AppProvider>
      <div className="main-content">
        <header className="topbar">
          <div className="topbar-title">
            <h1>📊 Budget Categories</h1>
            <p>Track your spending by category</p>
          </div>
        </header>
        <main className="page-content">
          <Budgets />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;