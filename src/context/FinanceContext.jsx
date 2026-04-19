import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

const STARTER_TRANSACTIONS = [
  { id: '1', title: 'Monthly Salary', amount: 55000, category: 'Other', type: 'income', date: new Date().toISOString(), notes: 'Main salary', recurring: true },
  { id: '2', title: 'Apartment Rent', amount: 15000, category: 'Rent', type: 'expense', date: new Date(Date.now() - 2 * 86400000).toISOString(), notes: 'Monthly rent', recurring: true },
  { id: '3', title: 'Grocery Supermarket', amount: 4500, category: 'Food', type: 'expense', date: new Date(Date.now() - 4 * 86400000).toISOString(), notes: 'Weekly groceries', recurring: false },
  { id: '4', title: 'Netflix Subscription', amount: 649, category: 'Subscriptions', type: 'expense', date: new Date(Date.now() - 10 * 86400000).toISOString(), notes: '', recurring: true },
  { id: '5', title: 'Freelance Project', amount: 12000, category: 'Other', type: 'income', date: new Date(Date.now() - 15 * 86400000).toISOString(), notes: 'Web dev work', recurring: false },
  { id: '6', title: 'Electricity Bill', amount: 1800, category: 'Utilities', type: 'expense', date: new Date(Date.now() - 6 * 86400000).toISOString(), notes: '', recurring: false },
];

const STARTER_BUDGET = { monthlyBudget: 35000 };

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    if (!saved) return STARTER_TRANSACTIONS;
    const parsed = JSON.parse(saved);
    return parsed.length > 0 ? parsed : STARTER_TRANSACTIONS;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('finance_budget');
    if (!saved) return STARTER_BUDGET;
    const parsed = JSON.parse(saved);
    return parsed.monthlyBudget > 0 ? parsed : STARTER_BUDGET;
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_budget', JSON.stringify(budget));
  }, [budget]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };

  const updateTransaction = (id, updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTransaction } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateBudget = (newBudget) => {
    setBudget(newBudget);
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        budget,
        updateBudget,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinanceContext = () => useContext(FinanceContext);
