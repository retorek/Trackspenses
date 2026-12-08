// Dashboard menu: chooses the panel to show and holds the account actions.
// On small screens it moves above the content.
import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiActivity,
  FiBarChart2,
  FiDollarSign,
  FiLogOut,
  FiMessageSquare,
  FiPieChart,
  FiPlusCircle,
  FiSettings,
  FiTrash2,
} from 'react-icons/fi';

// "id" must match the panels of ProfileMenuPage
const menu = [
  { id: 'addExpense', label: 'Add Expense', icon: FiPlusCircle },
  { id: 'updateBalance', label: 'Update Balance', icon: FiDollarSign },
  { id: 'categories', label: 'By Category', icon: FiPieChart },
  { id: 'monthlyReports', label: 'Monthly Reports', icon: FiBarChart2 },
  { id: 'analytics', label: 'Analytics', icon: FiActivity },
  { id: 'requests', label: 'My Requests', icon: FiMessageSquare },
];

export default function SideBar({ activePanel, onSelect, onLogout, onDeleteAccount }) {
  return (
    <aside className="sidebar">
      <nav className="sidebar-menu" aria-label="Dashboard">
        {menu.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`sidebar-item ${activePanel === id ? 'is-active' : ''}`}
            aria-current={activePanel === id ? 'page' : undefined}
            onClick={() => onSelect(id)}
          >
            <Icon /> {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-account">
        <Link to="/editprofile" className="sidebar-item">
          <FiSettings /> Edit Profile
        </Link>
        <button type="button" className="sidebar-item" onClick={onLogout}>
          <FiLogOut /> Log Out
        </button>
        <button type="button" className="sidebar-item is-danger" onClick={onDeleteAccount}>
          <FiTrash2 /> Delete Account
        </button>
      </div>
    </aside>
  );
}
