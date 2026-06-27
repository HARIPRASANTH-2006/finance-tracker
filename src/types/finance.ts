export type TransactionType = "income" | "expense";

export type PaymentMethod = "cash" | "card" | "bank_transfer" | "upi" | "other";

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  description: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}

export interface Budget {
  id: string;
  name: string;
  category: string;
  amount: number;
  spent: number;
  period: "weekly" | "monthly" | "yearly";
  startDate: string;
  endDate: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  status: "active" | "completed" | "paused";
}

export interface DashboardSummary {
  balance: number;
  income: number;
  expense: number;
  savings: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  currency: string;
  theme: "light" | "dark" | "system";
  language: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
