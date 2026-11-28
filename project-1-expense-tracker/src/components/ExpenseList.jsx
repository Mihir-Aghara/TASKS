import React from 'react';
import { AlertCircle, Inbox, RefreshCw } from 'lucide-react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = React.memo(function ExpenseList({
  expenses,
  isLoading,
  error,
  onRetry,
  editingId,
  onEditExpense,
  onDeleteExpense,
  hasActiveFilter,
  onClearFilters,
}) {
  if (isLoading) {
    return (
      <div className="list-state" aria-busy="true" aria-label="Loading expenses">
        {[1, 2, 3, 4].map((skeleton) => (
          <div key={skeleton} className="skeleton-row">
            <div className="skeleton-pill" />
            <div className="skeleton-lines">
              <div className="skeleton-line skeleton-line--lg" />
              <div className="skeleton-line skeleton-line--sm" />
            </div>
            <div className="skeleton-amount" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state empty-state--error" role="alert">
        <AlertCircle size={32} className="empty-icon" />
        <h3>Unable to load mock API data</h3>
        <p>{error}</p>
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          <RefreshCw size={15} />
          <span>Retry Fetch</span>
        </button>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <Inbox size={34} className="empty-icon" />
        <h3>{hasActiveFilter ? 'No matching expenses' : 'No expenses recorded'}</h3>
        <p>
          {hasActiveFilter
            ? 'Try clearing your search query or switching category filters.'
            : 'Use the form to add your first expense or reload the mock API dataset.'}
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <ul className="expense-list">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          isEditing={expense.id === editingId}
          onEdit={onEditExpense}
          onDelete={onDeleteExpense}
        />
      ))}
    </ul>
  );
});

export default ExpenseList;
