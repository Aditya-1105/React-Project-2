import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FinanceProvider } from './context/FinanceContext';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Budget from './pages/Budget';
import Analytics from './pages/Analytics';

import { FiHome, FiList, FiPlusCircle, FiPieChart, FiTarget } from 'react-icons/fi';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <FiPieChart style={{ color: 'var(--accent-primary)' }} />
        Finance Tracker
      </NavLink>
      <div className="nav-links">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-link active flex items-center gap-1" : "nav-link flex items-center gap-1"}><FiHome /> Dashboard</NavLink>
        <NavLink to="/transactions" className={({isActive}) => isActive ? "nav-link active flex items-center gap-1" : "nav-link flex items-center gap-1"}><FiList /> Transactions</NavLink>
        <NavLink to="/transactions/new" className={({isActive}) => isActive ? "nav-link active flex items-center gap-1" : "nav-link flex items-center gap-1"}><FiPlusCircle /> Add</NavLink>
        <NavLink to="/budget" className={({isActive}) => isActive ? "nav-link active flex items-center gap-1" : "nav-link flex items-center gap-1"}><FiTarget /> Budget</NavLink>
        <NavLink to="/analytics" className={({isActive}) => isActive ? "nav-link active flex items-center gap-1" : "nav-link flex items-center gap-1"}><FiPieChart /> Analytics</NavLink>
      </div>
    </nav>
  );
};

function App() {
  return (
    <FinanceProvider>
      <Router>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/transactions/new" element={<AddTransaction />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
        <ToastContainer position="bottom-right" theme="dark" />
      </Router>
    </FinanceProvider>
  );
}

export default App;
