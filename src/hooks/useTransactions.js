import { useFinanceContext } from '../context/FinanceContext';

export const useTransactions = () => {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinanceContext();

  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
};
