import React from 'react';

export const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Other'];

const Filters = ({ category, setCategory, type, setType, sortOption, setSortOption }) => {
  return (
    <div className="glass-card mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label className="form-label">Category</label>
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="form-label">Type</label>
        <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div>
        <label className="form-label">Sort By</label>
        <select className="select" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
