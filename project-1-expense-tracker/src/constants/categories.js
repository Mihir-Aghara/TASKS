export const CATEGORIES = [
  { id: 'Food', label: 'Food & Dining', color: '#EA580C', bg: '#FFF7ED' },
  { id: 'Transport', label: 'Transport', color: '#0284C7', bg: '#F0F9FF' },
  { id: 'Utilities', label: 'Utilities', color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'Entertainment', label: 'Entertainment', color: '#DB2777', bg: '#FDF2F8' },
  { id: 'Shopping', label: 'Shopping', color: '#059669', bg: '#ECFDF5' },
  { id: 'Health', label: 'Health', color: '#DC2626', bg: '#FEF2F2' },
  { id: 'Other', label: 'Other', color: '#475569', bg: '#F1F5F9' },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
);

export const SORT_OPTIONS = [
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
  { value: 'amount-desc', label: 'Highest Amount' },
  { value: 'amount-asc', label: 'Lowest Amount' },
];
