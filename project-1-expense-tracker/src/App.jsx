import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import ExpenseForm from './components/ExpenseForm';
import FilterBar from './components/FilterBar';
import ExpenseList from './components/ExpenseList';
import { fetchMockExpenses } from './services/expenseApi';
import { CATEGORY_MAP } from './constants/categories';

const STORAGE_KEY = 'tasks_project_1_expenses_v1';

export default function App() {
  // useState for expenses, async fetch status, filters, and editing state
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [fetchTrigger, setFetchTrigger] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');
  const [editingExpense, setEditingExpense] = useState(null);

  // useRef for form field & search input focus management
  const titleInputRef = useRef(null);
  const searchInputRef = useRef(null);
  const shouldBypassCacheRef = useRef(false);

  // useEffect to fetch and display initial data from the mock API
  useEffect(() => {
    const controller = new AbortController();

    async function loadExpenses() {
      setIsLoading(true);
      setError('');

      if (!shouldBypassCacheRef.current) {
        try {
          const cached = localStorage.getItem(STORAGE_KEY);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setExpenses(parsed);
              setIsLoading(false);
              return;
            }
          }
        } catch {
          // Ignore invalid localStorage state and fall back to mock API
        }
      }

      try {
        const data = await fetchMockExpenses({ signal: controller.signal });
        setExpenses(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to fetch expenses from mock API.');
        }
      } finally {
        shouldBypassCacheRef.current = false;
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadExpenses();

    return () => controller.abort();
  }, [fetchTrigger]);

  // Persist user changes to localStorage
  useEffect(() => {
    if (!isLoading && !error) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [expenses, isLoading, error]);

  // Keyboard shortcut: press '/' to focus search when not typing in an input
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // useMemo to optimize filtering and sorting calculations
  const filteredExpenses = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = expenses.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;
      const titleMatch = item.title.toLowerCase().includes(normalizedQuery);
      const notesMatch = (item.notes || '').toLowerCase().includes(normalizedQuery);
      return titleMatch || notesMatch;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'date-desc':
        default:
          return b.date.localeCompare(a.date);
      }
    });
  }, [expenses, searchQuery, selectedCategory, sortBy]);

  // useMemo to compute summary KPIs and category breakdown
  const summaryStats = useMemo(() => {
    const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);
    const filteredAmount = filteredExpenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );
    const totalCount = expenses.length;
    const filteredCount = filteredExpenses.length;
    const averageAmount = totalCount > 0 ? totalAmount / totalCount : 0;

    let highestExpense = null;
    const totalsByCategory = {};

    for (const item of expenses) {
      if (!highestExpense || item.amount > highestExpense.amount) {
        highestExpense = item;
      }
      totalsByCategory[item.category] =
        (totalsByCategory[item.category] || 0) + item.amount;
    }

    const categoryBreakdown = Object.entries(totalsByCategory)
      .map(([category, total]) => ({
        category,
        label: CATEGORY_MAP[category]?.label || category,
        total,
        percentage: totalAmount > 0 ? (total / totalAmount) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total);

    return {
      totalAmount,
      filteredAmount,
      totalCount,
      filteredCount,
      averageAmount,
      highestExpense,
      categoryBreakdown,
    };
  }, [expenses, filteredExpenses]);

  const hasActiveFilter =
    searchQuery.trim().length > 0 || selectedCategory !== 'All';

  // useCallback handlers to preserve referential equality for memoized children
  const handleFocusAddForm = useCallback(() => {
    setEditingExpense(null);
    titleInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
    titleInputRef.current?.focus();
  }, []);

  const handleSubmitExpense = useCallback(
    (payload) => {
      if (editingExpense) {
        setExpenses((prev) =>
          prev.map((item) =>
            item.id === editingExpense.id ? { ...item, ...payload } : item
          )
        );
        setEditingExpense(null);
      } else {
        const newExpense = {
          id: `exp-${Date.now()}`,
          ...payload,
        };
        setExpenses((prev) => [newExpense, ...prev]);
      }
    },
    [editingExpense]
  );

  const handleStartEdit = useCallback((expense) => {
    setEditingExpense(expense);
    titleInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingExpense(null);
    titleInputRef.current?.focus();
  }, []);

  const handleDeleteExpense = useCallback(
    (id) => {
      setExpenses((prev) => prev.filter((item) => item.id !== id));
      if (editingExpense?.id === id) {
        setEditingExpense(null);
      }
    },
    [editingExpense]
  );

  const handleResetMockData = useCallback(() => {
    shouldBypassCacheRef.current = true;
    localStorage.removeItem(STORAGE_KEY);
    setEditingExpense(null);
    setSearchQuery('');
    setSelectedCategory('All');
    setFetchTrigger((prev) => prev + 1);
  }, []);

  const handleRetryFetch = useCallback(() => {
    shouldBypassCacheRef.current = true;
    setFetchTrigger((prev) => prev + 1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
  }, []);

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header
          onFocusAddForm={handleFocusAddForm}
          onResetMockData={handleResetMockData}
          isLoading={isLoading}
        />

        <SummaryCards
          stats={summaryStats}
          hasActiveFilter={hasActiveFilter}
        />

        <main className="workspace-grid">
          <ExpenseForm
            onSubmitExpense={handleSubmitExpense}
            editingExpense={editingExpense}
            onCancelEdit={handleCancelEdit}
            titleInputRef={titleInputRef}
          />

          <section className="transactions-panel" aria-label="Expense History">
            <div className="panel-header">
              <div>
                <h2 className="panel-title">Transactions</h2>
                <p className="panel-subtitle">
                  Showing {filteredExpenses.length} of {expenses.length}{' '}
                  {expenses.length === 1 ? 'expense' : 'expenses'}
                </p>
              </div>
            </div>

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              searchInputRef={searchInputRef}
            />

            <ExpenseList
              expenses={filteredExpenses}
              isLoading={isLoading}
              error={error}
              onRetry={handleRetryFetch}
              editingId={editingExpense?.id || null}
              onEditExpense={handleStartEdit}
              onDeleteExpense={handleDeleteExpense}
              hasActiveFilter={hasActiveFilter}
              onClearFilters={handleClearFilters}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
