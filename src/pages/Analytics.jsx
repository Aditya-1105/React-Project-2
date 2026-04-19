import React, { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { CategoryPieChart, TrendLineChart, IncomeExpenseBarChart } from '../components/Charts';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const Analytics = () => {
  const { transactions } = useFinanceContext();

  const pieData = useMemo(() => {
    const categoryTotals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });
    return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const lineData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const grouped = {};
    sorted.forEach(t => {
      const displayDate = format(new Date(t.date), 'dd MMM');
      if (!grouped[displayDate]) grouped[displayDate] = 0;
      if (t.type === 'expense') {
        grouped[displayDate] += Number(t.amount);
      }
    });
    return Object.entries(grouped).map(([date, amount]) => ({ date, amount }));
  }, [transactions]);

  const barData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const grouped = {};

    sorted.forEach(t => {
      const month = format(new Date(t.date), 'MMM yy');
      if (!grouped[month]) grouped[month] = { name: month, Income: 0, Expense: 0 };
      grouped[month][t.type === 'income' ? 'Income' : 'Expense'] += Number(t.amount);
    });

    return Object.values(grouped);
  }, [transactions]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="mb-6 text-2xl">Detailed Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="glass-card">
          <h3 className="mb-4">Spending by Category</h3>
          <p className="text-sm text-muted mb-6">Distribution of all recorded expenses across categories.</p>
          <CategoryPieChart data={pieData} />
        </div>

        <div className="glass-card">
          <h3 className="mb-4">Daily Spending Trend</h3>
          <p className="text-sm text-muted mb-6">Line chart tracking your expenses day by day.</p>
          <TrendLineChart data={lineData} />
        </div>
      </div>

      <div className="glass-card w-full">
        <h3 className="mb-4">Income vs Expense Summary</h3>
        <p className="text-sm text-muted mb-6">Monthly comparison of total incoming and outgoing money.</p>
        <IncomeExpenseBarChart data={barData} />
      </div>

    </motion.div>
  );
};

export default Analytics;
