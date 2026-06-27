/**
 * API service stubs. All functions return empty/null data after a short delay.
 * Replace these implementations with real fetch/axios calls to the backend.
 *
 * Endpoint map (planned):
 *  POST /auth/register
 *  POST /auth/login
 *  POST /auth/forgot-password
 *  GET  /dashboard
 *  GET  /transactions     POST /transactions    PUT /transactions/:id   DELETE /transactions/:id
 *  GET  /budgets          POST /budgets
 *  GET  /goals            POST /goals
 *  GET  /analytics
 *  GET  /reports
 *  GET  /profile          PUT /profile
 */
import type {
  Budget,
  DashboardSummary,
  Paginated,
  SavingsGoal,
  Transaction,
  UserProfile,
} from "@/types/finance";

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export interface TransactionQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  type?: string;
  category?: string;
  from?: string;
  to?: string;
}

export const api = {
  // auth
  async login(_: { email: string; password: string }) {
    await delay();
    return { token: null as string | null };
  },
  async register(_: { name: string; email: string; password: string }) {
    await delay();
    return { token: null as string | null };
  },
  async forgotPassword(_: { email: string }) {
    await delay();
    return { ok: true };
  },

  // dashboard
  async getDashboard(): Promise<DashboardSummary | null> {
    await delay();
    return null;
  },

  // transactions
  async getTransactions(_q: TransactionQuery = {}): Promise<Paginated<Transaction>> {
    await delay();
    return { items: [], total: 0, page: _q.page ?? 1, pageSize: _q.pageSize ?? 10 };
  },
  async createTransaction(_t: Omit<Transaction, "id">): Promise<Transaction | null> {
    await delay();
    return null;
  },
  async updateTransaction(_id: string, _t: Partial<Transaction>): Promise<Transaction | null> {
    await delay();
    return null;
  },
  async deleteTransaction(_id: string): Promise<{ ok: boolean }> {
    await delay();
    return { ok: true };
  },

  // recent for dashboard
  async getRecentTransactions(): Promise<Transaction[]> {
    await delay();
    return [];
  },

  // budgets
  async getBudgets(): Promise<Budget[]> {
    await delay();
    return [];
  },
  async createBudget(_b: Omit<Budget, "id" | "spent">): Promise<Budget | null> {
    await delay();
    return null;
  },

  // goals
  async getGoals(): Promise<SavingsGoal[]> {
    await delay();
    return [];
  },
  async createGoal(_g: Omit<SavingsGoal, "id">): Promise<SavingsGoal | null> {
    await delay();
    return null;
  },

  // analytics
  async getAnalytics(): Promise<{
    incomeVsExpense: { month: string; income: number; expense: number }[];
    spendingTrend: { month: string; amount: number }[];
    expenseByCategory: { category: string; amount: number }[];
    savingsTrend: { month: string; amount: number }[];
    budgetUtilization: { name: string; used: number; total: number }[];
    topCategories: { category: string; amount: number }[];
  }> {
    await delay();
    return {
      incomeVsExpense: [],
      spendingTrend: [],
      expenseByCategory: [],
      savingsTrend: [],
      budgetUtilization: [],
      topCategories: [],
    };
  },

  // profile
  async getProfile(): Promise<UserProfile | null> {
    await delay();
    return null;
  },
  async updateProfile(_p: Partial<UserProfile>): Promise<UserProfile | null> {
    await delay();
    return null;
  },
};
