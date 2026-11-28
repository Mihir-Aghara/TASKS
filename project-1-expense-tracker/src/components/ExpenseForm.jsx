import React, { useEffect, useRef, useState } from 'react';
import { Check, PlusCircle, X } from 'lucide-react';
import { CATEGORIES } from '../constants/categories';
import { getTodayISO } from '../utils/formatters';

const DEFAULT_FORM = {
  title: '',
  amount: '',
  category: 'Food',
  date: getTodayISO(),
  notes: '',
};

const ExpenseForm = React.memo(function ExpenseForm({
  onSubmitExpense,
  editingExpense,
  onCancelEdit,
  titleInputRef,
}) {
  const [formState, setFormState] = useState(DEFAULT_FORM);
  const [formError, setFormError] = useState('');
  const amountInputRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth >= 768) {
      titleInputRef.current?.focus();
    }
  }, [titleInputRef]);

  useEffect(() => {
    if (editingExpense) {
      setFormState({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date,
        notes: editingExpense.notes || '',
      });
      setFormError('');
      titleInputRef.current?.focus();
    } else {
      setFormState({
        ...DEFAULT_FORM,
        date: getTodayISO(),
      });
      setFormError('');
    }
  }, [editingExpense, titleInputRef]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = formState.title.trim();
    const parsedAmount = parseFloat(formState.amount);

    if (!trimmedTitle) {
      setFormError('Please enter an expense title.');
      titleInputRef.current?.focus();
      return;
    }

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setFormError('Please enter a valid amount greater than 0.');
      amountInputRef.current?.focus();
      return;
    }

    onSubmitExpense({
      title: trimmedTitle,
      amount: Math.round(parsedAmount * 100) / 100,
      category: formState.category,
      date: formState.date || getTodayISO(),
      notes: formState.notes.trim(),
    });

    if (!editingExpense) {
      setFormState({
        ...DEFAULT_FORM,
        category: formState.category,
        date: formState.date || getTodayISO(),
      });
      // Refocus title input via useRef for seamless consecutive entries
      titleInputRef.current?.focus();
    }
  };

  return (
    <aside className="form-card" aria-label={editingExpense ? 'Edit Expense' : 'Add Expense'}>
      <div className="form-card-header">
        <div>
          <h2 className="form-title">
            {editingExpense ? 'Edit Expense' : 'Add Expense'}
          </h2>
          <p className="form-subtitle">
            {editingExpense
              ? 'Update the selected transaction details.'
              : 'Log a new transaction. Title auto-focuses after submit.'}
          </p>
        </div>
        {editingExpense && (
          <button
            type="button"
            className="btn-icon"
            onClick={onCancelEdit}
            aria-label="Cancel editing"
            title="Cancel editing"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="expense-form" noValidate>
        {formError && (
          <div className="form-error" role="alert">
            {formError}
          </div>
        )}

        <div className="field">
          <label htmlFor="expense-title" className="field-label">
            Title <span className="required">*</span>
          </label>
          <input
            ref={titleInputRef}
            id="expense-title"
            name="title"
            type="text"
            className="input"
            placeholder="e.g., Coffee, Groceries, Flight ticket"
            value={formState.title}
            onChange={handleFieldChange}
            maxLength={80}
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="expense-amount" className="field-label">
              Amount ($) <span className="required">*</span>
            </label>
            <input
              ref={amountInputRef}
              id="expense-amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              className="input"
              placeholder="0.00"
              value={formState.amount}
              onChange={handleFieldChange}
            />
          </div>

          <div className="field">
            <label htmlFor="expense-date" className="field-label">
              Date
            </label>
            <input
              id="expense-date"
              name="date"
              type="date"
              className="input"
              value={formState.date}
              onChange={handleFieldChange}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="expense-category" className="field-label">
            Category
          </label>
          <select
            id="expense-category"
            name="category"
            className="input"
            value={formState.category}
            onChange={handleFieldChange}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="expense-notes" className="field-label">
            Notes <span className="optional">(optional)</span>
          </label>
          <input
            id="expense-notes"
            name="notes"
            type="text"
            className="input"
            placeholder="Add context or merchant name"
            value={formState.notes}
            onChange={handleFieldChange}
            maxLength={120}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary btn-full">
            {editingExpense ? (
              <>
                <Check size={17} />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <PlusCircle size={17} />
                <span>Add Expense</span>
              </>
            )}
          </button>

          {editingExpense && (
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </aside>
  );
});

export default ExpenseForm;
