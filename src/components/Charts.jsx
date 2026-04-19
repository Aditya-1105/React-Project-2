import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend,
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

const COLORS = ['#829657', '#a3b182', '#c5cdb3', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155'];

export const CategoryPieChart = ({ data }) => {
  if (!data || data.length === 0) return <p className="text-muted text-center pt-8">No data available</p>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export const TrendLineChart = ({ data }) => {
  if (!data || data.length === 0) return <p className="text-muted text-center pt-8">No data available</p>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" vertical={false} />
        <XAxis dataKey="date" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
        <YAxis stroke="var(--text-secondary)" tick={{fontSize: 12}} />
        <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} />
        <Line type="monotone" dataKey="amount" stroke="var(--accent-primary)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const IncomeExpenseBarChart = ({ data }) => {
  if (!data || data.length === 0) return <p className="text-muted text-center pt-8">No data available</p>;
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" vertical={false} />
        <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
        <YAxis stroke="var(--text-secondary)" tick={{fontSize: 12}} />
        <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} cursor={{fill: 'rgba(130, 150, 87, 0.05)'}} />
        <Legend />
        <Bar dataKey="Income" fill="var(--success)" radius={[4, 4, 0, 0]} maxBarSize={50} />
        <Bar dataKey="Expense" fill="var(--danger)" radius={[4, 4, 0, 0]} maxBarSize={50} />
      </BarChart>
    </ResponsiveContainer>
  );
};
