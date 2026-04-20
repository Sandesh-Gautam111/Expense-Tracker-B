import React from 'react';
import './index.css';
import { AppProvider } from './context/AppContext';
import Topbar from './components/Layout/Topbar';
import Budgets from './components/Budgets/Budgets';

function App() {
  return (
    <AppProvider>
      <div className="main-content">
        <Topbar />
        <main className="page-content">
          <Budgets />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;