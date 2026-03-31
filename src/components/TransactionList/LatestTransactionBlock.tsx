import type { Transaction } from "../../types/transaction";
import TransactionItem from "../common/TransactionItem";

interface Props {
	transactions: Transaction[];
	onSelect: (id: string) => void;
}

export default function LatestTransactionsBlock({ transactions, onSelect }: Props) {
	return (
		<div>
			<p className="text-gray-900 font-bold text-lg px-4 py-3">Latest Transactions</p>
			<div className="divide-y divide-gray-100">
				{transactions.slice(0, 10).map((t) => (
					<TransactionItem key={t.id} transaction={t} onClick={() => onSelect(t.id)} />
				))}
			</div>
		</div>
	);
}
