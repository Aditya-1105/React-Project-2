import React, { useState, useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { motion, AnimatePresence } from 'framer-motion';

const Transactions = () => {
  const { transactions, deleteTransaction } = useFinanceContext();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [sortOption, setSortOption] = useState('date-desc');

  const filteredAndSorted = useMemo(() => {
    let result = [...transactions];

    if (debouncedSearch) {
      const lower = debouncedSearch.toLowerCase();
      result = result.filter(
        t => t.title.toLowerCase().includes(lower) || (t.notes && t.notes.toLowerCase().includes(lower))
      );
    }

    if (category !== 'All') {
      result = result.filter(t => t.category === category);
    }

    if (type !== 'All') {
      result = result.filter(t => t.type === type);
    }

    result.sort((a, b) => {
      switch (sortOption) {
        case 'date-desc': return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'date-asc': return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'amount-desc': return Number(b.amount) - Number(a.amount);
        case 'amount-asc': return Number(a.amount) - Number(b.amount);
        default: return 0;
      }
    });

    return result;
  }, [transactions, debouncedSearch, category, type, sortOption]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl m-0">Transactions List</h1>
      </div>
      
      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>
      
      <Filters 
        category={category} setCategory={setCategory}
        type={type} setType={setType}
        sortOption={sortOption} setSortOption={setSortOption}
      />

      <div className="mt-8">
        <h3 className="mb-4 text-muted font-normal text-sm">Found {filteredAndSorted.length} matching transactions</h3>
        <AnimatePresence>
          {filteredAndSorted.length > 0 ? (
            filteredAndSorted.map(t => (
              <motion.div 
                key={t.id} 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <TransactionCard transaction={t} onDelete={deleteTransaction} />
              </motion.div>
            ))
          ) : (
            <div className="glass-card text-center py-12">
              <p className="text-muted">No transactions match your criteria.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Transactions;
