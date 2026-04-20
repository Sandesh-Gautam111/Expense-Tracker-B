import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const COLORS = ['#ef4444','#3b82f6','#f59e0b','#10b981','#8b5cf6','#06b6d4','#f97316','#ec4899'];

const AddBudgetModal = ({ onClose }) => {
  const { addBudget } = useApp();
  const [form, setForm] = useState({ category: '', budget: '', icon: '💰', color: '#3b82f6' });
  const set = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>Add Budget Category</h2>
        <div className="form-group">
          <label>Category Name</label>
          <input name="category" className="form-input" value={form.category} onChange={set} placeholder="e.g. Groceries" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Budget Amount ($)</label>
            <input name="budget" type="number" className="form-input" value={form.budget} onChange={set} placeholder="0.00" />
          </div>
          <div className="form-group">
            <label>Icon (emoji)</label>
            <input name="icon" className="form-input" value={form.icon} onChange={set} />
          </div>
        </div>
        <div className="form-group">
          <label>Color</label>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {COLORS.map(c => (
              <button key={c} onClick={() => setForm(p => ({ ...p, color: c }))}
                style={{ width:28, height:28, borderRadius:'50%', background:c, border:'none', cursor:'pointer',
                  outline: form.color === c ? '3px solid white' : 'none' }} />
            ))}
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => {
            if (!form.category || !form.budget) return;
            addBudget({ ...form, budget: parseFloat(form.budget) });
            onClose();
          }}>Add Category</button>
        </div>
      </div>
    </div>
  );
};

const BudgetCard = ({ budget }) => {
  const { getSpentByCategory, deleteBudget } = useApp();
  const spent = getSpentByCategory(budget.category);
  const remaining = budget.budget - spent;
  const pct = Math.min((spent / budget.budget) * 100, 100);
  const over = spent > budget.budget;

  return (
    <div className="budget-card">
      <div className="budget-card-header">
        <div className="budget-icon" style={{ background: `${budget.color}22` }}>{budget.icon}</div>
        <div>
          <h3>{budget.category}</h3>
          <p>Budget: ${budget.budget.toFixed(2)}</p>
        </div>
        <button className="delete-btn" style={{ marginLeft:'auto' }} onClick={() => deleteBudget(budget.id)}>
          <Trash2 size={14} />
        </button>
      </div>
      <div className="budget-amounts">
        Spent: ${spent.toFixed(2)} / Remaining:{' '}
        <span style={{ color: over ? '#ef4444' : 'inherit' }}>
          ${Math.abs(remaining).toFixed(2)}{over ? ' (over!)' : ''}
        </span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{
          width: `${pct}%`,
          background: over ? '#ef4444' : pct > 75 ? '#f59e0b' : budget.color
        }} />
      </div>
      <div className="progress-labels">
        <span>{Math.round(pct)}% of budget</span>
        <span>${Math.max(remaining, 0).toFixed(2)} left</span>
      </div>
    </div>
  );
};

const Budgets = () => {
  const { budgets } = useApp();
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <div className="budgets-header">
        <h2 className="section-title" style={{ margin:0 }}>Budget Categories</h2>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          <Plus size={14} /> Add Category
        </button>
      </div>
      <div className="budgets-grid">
        {budgets.map(b => <BudgetCard key={b.id} budget={b} />)}
      </div>
      {showModal && <AddBudgetModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

export default Budgets;