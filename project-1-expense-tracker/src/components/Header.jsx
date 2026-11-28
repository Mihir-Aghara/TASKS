import React from 'react';
import { Plus, RotateCcw, Wallet } from 'lucide-react';

const Header = React.memo(function Header({
  onFocusAddForm,
  onResetMockData,
  isLoading,
}) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-icon" aria-hidden="true">
          <Wallet size={22} strokeWidth={2.2} />
        </div>
        <div>
          <div className="brand-eyebrow">Project 1 • React Hooks Architecture</div>
          <h1 className="brand-title">Expense Tracker</h1>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetMockData}
          disabled={isLoading}
          title="Reload initial records from the mock API"
        >
          <RotateCcw size={16} />
          <span>Reset Mock API</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onFocusAddForm}
        >
          <Plus size={16} />
          <span>New Expense</span>
        </button>
      </div>
    </header>
  );
});

export default Header;
