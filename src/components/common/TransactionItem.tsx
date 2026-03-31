import type { Transaction } from "../../types/transaction";
import { formatTransactionDate } from "../../utils/dateUtil";

interface Props {
	transaction: Transaction;
	onClick?: () => void;
}

export default function TransactionItem({ transaction, onClick }: Props) {
	const { type, amount, name, description, date, pending, authorizedUser, cashbackPercent, icon, iconBg } = transaction;

	const isPayment = type === "Payment";
	const formattedAmount = isPayment ? `+$${amount.toFixed(2)}` : `$${amount.toFixed(2)}`;
	const amountClass = "text-gray-900 font-bold";
	const formattedDate = formatTransactionDate(date, authorizedUser);

	return (
		<div
			onClick={onClick}
			className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
		>
			<div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
				<i className={`${icon} text-white text-sm`} />
			</div>

			<div className="flex-1 min-w-0">
				<p className="text-gray-900 text-sm font-medium truncate">
					{pending && <span className="font-semibold">Pending – </span>}
					{name}
				</p>
				<p className="text-gray-400 text-xs truncate">
					{description} – {formattedDate}
				</p>
			</div>

			<div className="flex items-center gap-2 shrink-0">
				<div className="text-right">
					<p className={`text-sm font-semibold ${amountClass}`}>{formattedAmount}</p>
					{cashbackPercent && <p className="text-gray-400 text-xs">{cashbackPercent}%</p>}
				</div>
				<i className="fa-solid fa-chevron-right text-gray-300 text-xs" />
			</div>
		</div>
	);
}
