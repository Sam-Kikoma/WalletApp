import type { Transaction } from "../types/transaction";
import transactionsData from "../assets/data/transactions.json";

const sorted = [...(transactionsData as Transaction[])].sort(
	(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export function useTransactions() {
	function getById(id: string): Transaction | undefined {
		return sorted.find((t) => t.id === id);
	}

	return { transactions: sorted, getById };
}
