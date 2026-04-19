import { useFinanceContext } from '../context/FinanceContext';

export const useBudget = () => {
  const { budget, updateBudget, transactions } = useFinanceContext();

  const totalSpent = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const remaining = budget.monthlyBudget > 0 ? budget.monthlyBudget - totalSpent : null;
  const percentage = budget.monthlyBudget > 0 ? (totalSpent / budget.monthlyBudget) * 100 : 0;

  return {
    budget,
    updateBudget,
    totalSpent,
    remaining,
    percentage,
  };
};
