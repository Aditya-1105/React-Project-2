import React, { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import BudgetCard from '../components/BudgetCard';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Budget = () => {
  const { budget, updateBudget, totalSpent, remaining, percentage } = useBudget();
  const { formatCurrency } = useCurrency();
  const [budgetInput, setBudgetInput] = useState(budget.monthlyBudget || '');

  const handleSave = (e) => {
    e.preventDefault();
    const amount = Number(budgetInput);
    if (isNaN(amount) || amount < 0) {
      toast.error('Please enter a valid positive number');
      return;
    }
    updateBudget({ monthlyBudget: amount });
    toast.success('Budget updated successfully!');
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="mb-6 text-2xl">Monthly Budget Planning</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="glass-card mb-6">
            <h3 className="mb-4">Set Monthly Budget Limit</h3>
            <form onSubmit={handleSave} className="flex gap-4">
              <input 
                type="number" 
                className="input" 
                placeholder="e.g. 50000" 
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                min="0"
                step="100"
              />
              <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>Save</button>
            </form>
          </div>

          <div className="glass-card">
            <h3 className="mb-4">Budget Progress</h3>
            {budget.monthlyBudget > 0 ? (
              <div>
                <div className="flex justify-between text-sm mb-2 font-medium">
                  <span>{formatCurrency(totalSpent)} Spent</span>
                  <span className="text-muted">{formatCurrency(budget.monthlyBudget)} Total</span>
                </div>
                
                <div className="w-full h-4 mb-4 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${Math.min(percentage, 100)}%`, 
                      backgroundColor: percentage >= 100 ? 'var(--danger)' : percentage > 80 ? 'var(--warning)' : 'var(--success)'
                    }}
                  ></div>
                </div>

                <p className="text-center text-muted">
                  You have used <span className="font-bold text-[var(--text-primary)]">{percentage.toFixed(1)}%</span> of your budget.
                </p>
                {percentage >= 100 && <p className="text-danger text-center mt-2 font-bold">You have exceeded your budget!</p>}
              </div>
            ) : (
              <p className="text-muted text-center py-4">Please set a budget limit to track your spending progress.</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-muted font-normal text-sm uppercase tracking-wider">Budget Summary</h3>
          <div className="grid gap-4">
            <BudgetCard title="Monthly Budget Limit" amount={budget.monthlyBudget || 0} />
            <BudgetCard title="Total Spent This Month" amount={totalSpent} />
            <BudgetCard 
              title="Remaining Budget" 
              amount={Math.max(remaining || 0, 0)} 
              highlight={remaining > 0 && remaining < budget.monthlyBudget * 0.2} 
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Budget;
