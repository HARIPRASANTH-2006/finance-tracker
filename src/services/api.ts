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

const BASE_URL = "http://localhost:5000/api";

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
  // async login(_: { email: string; password: string }) {
  //   await delay();
  //   return { token: null as string | null };
  // },
  async login(data: { email: string; password: string }) {

  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const result = await response.json();

  localStorage.setItem("token", result.token);

  return result;
},
  // async register(_: { name: string; email: string; password: string }) {
  //   await delay();
  //   return { token: null as string | null };
  // },
  async register(data: { name: string; email: string; password: string }) {

  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  return await response.json();

},

  async forgotPassword(_: { email: string }) {
    await delay();
    return { ok: true };
  },

  // dashboard
  // async getDashboard(): Promise<DashboardSummary | null> {
  //   await delay();
  //   return null;
  // },
  async getDashboard() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/dashboard`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Failed to load dashboard");
    }

    return await response.json();

},

  // transactions
  // async getTransactions(_q: TransactionQuery = {}): Promise<Paginated<Transaction>> {
  //   await delay();
  //   return { items: [], total: 0, page: _q.page ?? 1, pageSize: _q.pageSize ?? 10 };
  // },
//   async getTransactions() {

//     const token = localStorage.getItem("token");

//     const response = await fetch(`${BASE_URL}/transactions`, {
//         headers: {
//             Authorization: `Bearer ${token}`,
//         },
//     });

//     if (!response.ok) {
//         throw new Error("Failed to load transactions");
//     }

//     return await response.json();
// },
async getTransactions(params?: {
  from?: string;
  to?: string;
  pageSize?: number;
}) {

  const token = localStorage.getItem("token");

  const query = new URLSearchParams();

  if (params?.from) query.append("from", params.from);
  if (params?.to) query.append("to", params.to);
  if (params?.pageSize)
    query.append("pageSize", String(params.pageSize));

  const response = await fetch(
    `${BASE_URL}/transactions?${query.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to load transactions");
  }

  return await response.json();
},
  // async createTransaction(_t: Omit<Transaction, "id">): Promise<Transaction | null> {
  //   await delay();
  //   return null;
  // },
  async createTransaction(data: Omit<Transaction, "id">) {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
    type: data.type,
    amount: data.amount,
    category: data.category,
    payment_method: data.paymentMethod,
    description: data.description,
    notes: data.notes,
    date: data.date
}),
  });

  if (!response.ok) {
    throw new Error("Failed to add transaction");
  }

  return await response.json();

},
  // async updateTransaction(_id: string, _t: Partial<Transaction>): Promise<Transaction | null> {
  //   await delay();
  //   return null;
  // },
  async updateTransaction(id: string, data: Partial<Transaction>) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/transactions/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            type: data.type,
            amount: data.amount,
            category: data.category,
            payment_method: data.paymentMethod,
            description: data.description,
            notes: data.notes,
            date: data.date,
        }),
    });

    if (!response.ok) {
        throw new Error("Failed to update transaction");
    }

    return await response.json();
},

  // async deleteTransaction(_id: string): Promise<{ ok: boolean }> {
  //   await delay();
  //   return { ok: true };
  // },
  async deleteTransaction(id: string) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/transactions/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to delete transaction");
    }

    return await response.json();
},

  // recent for dashboard
  // async getRecentTransactions(): Promise<Transaction[]> {
  //   await delay();
  //   return [];
  // },
  async getRecentTransactions() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/transactions/recent`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to load recent transactions");
    }

    return await response.json();
},

  // budgets
  // async getBudgets(): Promise<Budget[]> {
  //   await delay();
  //   return [];
  // },
  async getBudgets() {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/budgets`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error("Failed to load budgets");
    }

    return await response.json();

},
  // async createBudget(_b: Omit<Budget, "id" | "spent">): Promise<Budget | null> {
  //   await delay();
  //   return null;
  // },
  async createBudget(data: Omit<Budget, "id" | "spent">) {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/budgets`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            name: data.name,
            category: data.category,
            amount: data.amount,
            period: data.period,
            start_date: data.startDate,
            end_date: data.endDate,
        }),
    });

    if (!response.ok) {
        throw new Error("Failed to create budget");
    }

    return await response.json();
},

async updateBudget(id: string, budget: any) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/budgets/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(budget),
  });

  if (!response.ok) {
    throw new Error("Failed to update budget");
  }

  return await response.json();
},


async deleteBudget(id: string): Promise<{ message: string }> {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/budgets/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to delete budget");
  }

  return await response.json();
},

  // goals
  // async getGoals(): Promise<SavingsGoal[]> {
  //   await delay();
  //   return [];
  // },
  async getGoals(): Promise<SavingsGoal[]> {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/goals`, {

        headers: {
            Authorization: `Bearer ${token}`,
        },

    });

    if (!response.ok) {
        throw new Error("Failed to fetch goals");
    }

    const data = await response.json();

    return data.map((g: any) => ({

        id: g.id,

        name: g.name,

        targetAmount: g.target_amount,

        currentAmount: g.current_amount,

        deadline: g.deadline,

        status:
            g.current_amount >= g.target_amount
                ? "completed"
                : "active",

    }));

},
  // async createGoal(_g: Omit<SavingsGoal, "id">): Promise<SavingsGoal | null> {
  //   await delay();
  //   return null;
  // },
  async createGoal(goal: Omit<SavingsGoal, "id">): Promise<any> {

    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/goals`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
            name: goal.name,
            target_amount: goal.targetAmount,
            current_amount: goal.currentAmount,
            deadline: goal.deadline,
        }),

    });

    if (!response.ok) {
        throw new Error("Failed to create goal");
    }

    return await response.json();

},

async updateGoal(id: string, goal: any): Promise<void> {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/goals/${id}`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      name: goal.name,
      target_amount: goal.targetAmount,
      current_amount: goal.currentAmount,
      deadline: goal.deadline,
    }),

  });

  if (!response.ok) {
    throw new Error("Failed to update goal");
  }

},

async deleteGoal(id: string): Promise<void> {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/goals/${id}`, {

    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`,
    },

  });

  if (!response.ok) {
    throw new Error("Failed to delete goal");
  }

},

  // analytics
  // async getAnalytics(): Promise<{
  //   incomeVsExpense: { month: string; income: number; expense: number }[];
  //   spendingTrend: { month: string; amount: number }[];
  //   expenseByCategory: { category: string; amount: number }[];
  //   savingsTrend: { month: string; amount: number }[];
  //   budgetUtilization: { name: string; used: number; total: number }[];
  //   topCategories: { category: string; amount: number }[];
  // }> {
  //   await delay();
  //   return {
  //     incomeVsExpense: [],
  //     spendingTrend: [],
  //     expenseByCategory: [],
  //     savingsTrend: [],
  //     budgetUtilization: [],
  //     topCategories: [],
  //   };
  // },
  async getAnalytics() {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/analytics`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch analytics");
  }

  return await response.json();
},

async getReportSummary(): Promise<{
  income: number;
  expense: number;
  balance: number;
  savings: number;
}> {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/reports`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch report summary");
  }

  return await response.json();
},

  // profile
  // async getProfile(): Promise<UserProfile | null> {
  //   await delay();
  //   return null;
  // },

  async getProfile() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load profile");
  }

  return await response.json();
},

  // async updateProfile(_p: Partial<UserProfile>): Promise<UserProfile | null> {
  //   await delay();
  //   return null;
  // },
  async updateProfile(data: { name: string; email: string }) {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update profile");
  }

  return await response.json();
},

async changePassword(data: {
  currentPassword: string;
  newPassword: string;
}) {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/profile/password`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  return await response.json();
},

async deleteAccount() {

  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/profile`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }

  return await response.json();
},
};
