import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { CATEGORY_MAP } from '../constants/categories';
import { formatCurrency, formatDate } from '../utils/formatters';

const ExpenseItem = React.memo(function ExpenseItem({
  expense,
  isEditing,
  onEdit,
  onDelete,
}) {
  const category = CATEGORY_MAP[expense.category] || CATEGORY_MAP.Other;

  return (
    <li className={`expense-item ${isEditing ? 'expense-item--editing' : ''}`}>
      <div className="expense-item-main">
        <span
          className="category-badge"
          style={{
            color: category.color,
            backgroundColor: category.bg,
          }}
        >
          <span
            className="cat-dot"
            style={{ backgroundColor: category.color }}
          />
          {expense.category}
        </span>

        <div className="expense-item-info">
          <div className="expense-item-title">{expense.title}</div>
          <div className="expense-item-meta">
            <span>{formatDate(expense.date)}</span>
            {expense.notes && (
              <>
                <span aria-hidden="true">•</span>
                <span className="expense-item-notes">{expense.notes}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="expense-item-right">
        <span className="expense-item-amount">
          {formatCurrency(expense.amount)}
        </span>

        <div className="expense-item-actions">
          <button
            type="button"
            className="btn-icon"
            onClick={() => onEdit(expense)}
            aria-label={`Edit ${expense.title}`}
            title="Edit expense"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="btn-icon btn-icon--danger"
            onClick={() => onDelete(expense.id)}
            aria-label={`Delete ${expense.title}`}
            title="Delete expense"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </li>
  );
});

export default ExpenseItem;
