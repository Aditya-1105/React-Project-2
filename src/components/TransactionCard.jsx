import React from 'react';
import { useCurrency } from '../hooks/useCurrency';
import { format } from 'date-fns';
import { FiTrash2 } from 'react-icons/fi';

const TransactionCard = ({ transaction, onDelete }) => {
  const { formatCurrency } = useCurrency();
  const isIncome = transaction.type === 'income';

  return (
    <div className="glass-card flex justify-between items-center mb-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-lg" style={{ margin: 0 }}>{transaction.title}</h3>
          {transaction.recurring && <span className="badge badge-recurring">Recurring</span>}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`}>{transaction.category}</span>
          <span>•</span>
          <span>{format(new Date(transaction.date), 'dd MMM yyyy')}</span>
        </div>
        {transaction.notes && <p className="text-sm mt-2 text-muted">{transaction.notes}</p>}
      </div>
      
      <div className="flex flex-col items-end gap-2">
        <span className={`text-lg font-bold ${isIncome ? 'text-success' : 'text-danger'}`}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>
        <button className="btn btn-danger" onClick={() => onDelete(transaction.id)} title="Delete transaction">
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default TransactionCard;
