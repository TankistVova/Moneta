export type TransactionType = 'income' | 'expense';
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  note: string;
  date: string;
}
export interface Budget { category: string; limit: number }
export interface VaultData { transactions: Transaction[]; budgets: Budget[] }
export type TransactionInput = Omit<Transaction, 'id'> & { id?: string };
