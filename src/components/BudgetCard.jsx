import React from 'react';
import { useCurrency } from '../hooks/useCurrency';

const BudgetCard = ({ title, amount, highlight }) => {
  const { formatCurrency } = useCurrency();
  
  return (
    <div className="glass-card" style={highlight ? { borderColor: 'var(--accent-primary)', boxShadow: 'var(--shadow-glow)' } : {}}>
      <p className="text-muted text-sm mb-1">{title}</p>
      <h3 className="text-2xl font-bold">
        {formatCurrency(amount)}
      </h3>
    </div>
  );
};

export default BudgetCard;
