import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate } from 'react-router-dom';
import { useFinanceContext } from '../context/FinanceContext';
import { CATEGORIES } from '../components/Filters';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

// Validation Schema
const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  amount: yup.number().typeError('Amount must be a number').positive('Amount must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  date: yup.date().required('Date is required').typeError('Invalid date'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  notes: yup.string(),
  recurring: yup.boolean()
});

const AddTransaction = () => {
  const { addTransaction } = useFinanceContext();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false,
      category: CATEGORIES[0]
    }
  });

  const onSubmit = (data) => {
    const newTransaction = {
      ...data,
      id: uuidv4(),
      date: new Date(data.date).toISOString()
    };
    
    addTransaction(newTransaction);
    toast.success('Transaction added successfully!');
    reset();
    navigate('/transactions');
  };

  return (
    <motion.div className="max-w-lg mx-auto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="glass-card mb-8">
        <h1 className="text-2xl mb-6">Add Transaction</h1>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          
          <div className="form-group">
            <label className="form-label">Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="expense" {...register('type')} />
                Expense
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="income" {...register('type')} />
                Income
              </label>
            </div>
            {errors.type && <p className="form-error">{errors.type.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Title</label>
            <input type="text" className="input" placeholder="e.g. Groceries" {...register('title')} />
            {errors.title && <p className="form-error">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-group">
              <label className="form-label">Amount</label>
              <input type="number" step="0.01" className="input" placeholder="0.00" {...register('amount')} />
              {errors.amount && <p className="form-error">{errors.amount.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="input" {...register('date')} />
              {errors.date && <p className="form-error">{errors.date.message}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="select" {...register('category')}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="form-error">{errors.category.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Notes (Optional)</label>
            <textarea className="textarea" rows="2" placeholder="Any additional details..." {...register('notes')}></textarea>
            {errors.notes && <p className="form-error">{errors.notes.message}</p>}
          </div>

          <div className="form-group">
            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input type="checkbox" {...register('recurring')} />
              Mark as recurring expense (e.g. monthly subscription)
            </label>
          </div>

          <div className="flex justify-end gap-4 mt-8">
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Transaction</button>
          </div>
          
        </form>
      </div>
    </motion.div>
  );
};

export default AddTransaction;
