export type ExpenseInput = {
  title: string;
  amount: number;
  date: { seconds: number };
};

export type Expense = ExpenseInput & { id: number };
