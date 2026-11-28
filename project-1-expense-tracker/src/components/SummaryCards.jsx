import React from 'react';
import { Receipt, TrendingUp, Layers, PieChart } from 'lucide-react';
import { CATEGORY_MAP } from '../constants/categories';
import { formatCurrency } from '../utils/formatters';

const SummaryCards = React.memo(function SummaryCards({ stats, hasActiveFilter }) {
  const {
    totalAmount,
    filteredAmount,
    totalCount,
    filteredCount,
    averageAmount,
    highestExpense,
    categoryBreakdown,
  } = stats;

  return (
    <section className="summary-section" aria-label="Expense Summary">
      <div className="kpi-grid">
        <article className="kpi-card kpi-card--primary">
          <div className="kpi-header">
            <span className="kpi-label">
              {hasActiveFilter ? 'Filtered Spend' : 'Total Spend'}
            </span>
            <span className="kpi-icon kpi-icon--primary">
              <TrendingUp size={18} />
            </span>
          </div>
          <div className="kpi-value">
            {formatCurrency(hasActiveFilter ? filteredAmount : totalAmount)}
          </div>
          <div className="kpi-meta">
            {hasActiveFilter
              ? `${filteredCount} of ${totalCount} expenses (${formatCurrency(totalAmount)} overall)`
              : `Across ${totalCount} recorded ${totalCount === 1 ? 'expense' : 'expenses'}`}
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Average Expense</span>
            <span className="kpi-icon">
              <Receipt size={18} />
            </span>
          </div>
          <div className="kpi-value">{formatCurrency(averageAmount)}</div>
          <div className="kpi-meta">
            {highestExpense
              ? `Peak: ${highestExpense.title} (${formatCurrency(highestExpense.amount)})`
              : 'No transactions yet'}
          </div>
        </article>

        <article className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Active Categories</span>
            <span className="kpi-icon">
              <Layers size={18} />
            </span>
          </div>
          <div className="kpi-value">{categoryBreakdown.length}</div>
          <div className="kpi-meta">
            {categoryBreakdown.length > 0
              ? `Top: ${categoryBreakdown[0].label} (${categoryBreakdown[0].percentage.toFixed(0)}%)`
              : 'Add expenses to see breakdown'}
          </div>
        </article>
      </div>

      {categoryBreakdown.length > 0 && (
        <div className="breakdown-card">
          <div className="breakdown-header">
            <div className="breakdown-title-wrap">
              <PieChart size={16} />
              <h2 className="breakdown-title">Category Breakdown</h2>
            </div>
            <span className="breakdown-subtitle">
              Memoized from {totalCount} {totalCount === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <div className="breakdown-bars">
            {categoryBreakdown.map((item) => {
              const cat = CATEGORY_MAP[item.category] || CATEGORY_MAP.Other;
              return (
                <div key={item.category} className="breakdown-row">
                  <div className="breakdown-row-meta">
                    <span className="breakdown-cat-name">
                      <span
                        className="cat-dot"
                        style={{ backgroundColor: cat.color }}
                      />
                      {cat.label}
                    </span>
                    <span className="breakdown-cat-amount">
                      {formatCurrency(item.total)}{' '}
                      <span className="breakdown-pct">
                        ({item.percentage.toFixed(1)}%)
                      </span>
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.max(item.percentage, 3)}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
});

export default SummaryCards;
