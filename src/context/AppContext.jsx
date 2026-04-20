
import React, { createContext, useState, useCallback, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();


const initialBudgets = [
  { id: uuidv4(), category: 'Food', budget: 300, icon: '🍔', color: '#ef4444' },
  { id: uuidv4(), category: 'Transportation', budget: 150, icon: '🚗', color: '#3b82f6' },
  { id: uuidv4(), category: 'Housing', budget: 1000, icon: '🏠', color: '#f59e0b' },
  { id: uuidv4(), category: 'Entertainment', budget: 100, icon: '🎬', color: '#10b981' },
  { id: uuidv4(), category: 'Shopping', budget: 200, icon: '🛍️', color: '#8b5cf6' },
];



export const AppProvider = ({ children }) => {
 
  const [budgets, setBudgets] = useState(initialBudgets);
  const [transactions] = useState([]);

  const [activeTab, setActiveTab] = useState('budgets');



  const addBudget = useCallback((b) => {
    setBudgets(prev => [...prev, { ...b, id: uuidv4() }]);
  }, []);

  const deleteBudget = useCallback((id) => {
    setBudgets(prev => prev.filter(b => b.id !== id));
  }, []);

  const getSpentByCategory = useCallback((category) => {
    return transactions
      .filter(tx => tx.type === 'expense' && tx.category === category)
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [transactions]);

 
  const exportData = useCallback(() => {
    const data = {
      budgets,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'expense-tracker-data.json';
    link.click();
    URL.revokeObjectURL(url);
  }, [budgets]);

  return (
    <AppContext.Provider value={{
      budgets, 
      activeTab, setActiveTab,
      addBudget, deleteBudget,
      getSpentByCategory,


      exportData,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

