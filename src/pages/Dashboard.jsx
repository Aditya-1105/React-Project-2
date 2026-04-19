import React, { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { useCurrency } from '../hooks/useCurrency';
import { TrendLineChart, CategoryPieChart } from '../components/Charts';
import { FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { transactions } = useFinanceContext();
  const { formatCurrency } = useCurrency();

  const metrics = useMemo(() => {
    let income = 0;
    let expense = 0;
    const categoryTotals = {};

    transactions.forEach(t => {
      const amount = Number(t.amount);
      if (t.type === 'income') {
        income += amount;
      } else {
        expense += amount;
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + amount;
      }
    });

    let topCategory = 'None';
    let maxSpent = 0;
    for (const [cat, amt] of Object.entries(categoryTotals)) {
      if (amt > maxSpent) {
        maxSpent = amt;
        topCategory = cat;
      }
    }

    return { income, expense, net: income - expense, topCategory };
  }, [transactions]);

  const pieData = useMemo(() => {
    const categoryTotals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });
    return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const lineData = useMemo(() => {
    const sorted = [...transactions].sort((a,b) => new Date(a.date) - new Date(b.date));
    const grouped = {};
    sorted.forEach(t => {
      const displayDate = format(new Date(t.date), 'MMM yy');
      if (!grouped[displayDate]) grouped[displayDate] = 0;
      if (t.type === 'expense') {
        grouped[displayDate] += Number(t.amount);
      }
    });
    return Object.entries(grouped).map(([date, amount]) => ({ date, amount }));
  }, [transactions]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="mb-6 text-2xl">Financial Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card">
          <div className="flex items-center gap-2 text-muted mb-2">
            <FiTrendingUp className="text-success" /> Total Income
          </div>
          <h2 className="text-3xl font-bold text-success">{formatCurrency(metrics.income)}</h2>
        </div>
        
        <div className="glass-card">
          <div className="flex items-center gap-2 text-muted mb-2">
            <FiTrendingDown className="text-danger" /> Total Expenses
          </div>
          <h2 className="text-3xl font-bold text-danger">{formatCurrency(metrics.expense)}</h2>
        </div>
        
        <div className="glass-card">
          <div className="flex items-center gap-2 text-muted mb-2">
            <FiDollarSign style={{ color: 'var(--accent-primary)' }} /> Net Balance
          </div>
          <h2 className="text-3xl font-bold">{formatCurrency(metrics.net)}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="m-0">Expenses by Category</h3>
            <span className="badge badge-expense">Top: {metrics.topCategory}</span>
          </div>
          <CategoryPieChart data={pieData} />
        </div>
        <div className="glass-card">
          <h3 className="mb-6">Monthly Spending Trend</h3>
          <TrendLineChart data={lineData} />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
