import { useParams, useNavigate } from "react-router-dom";
import { useTransactions } from "../../hooks/UseTransaction";
import { formatTransactionDate } from "../../utils/dateUtil";

export default function TransactionDetail() {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { getById } = useTransactions();

	const transaction = getById(id ?? "");

	if (!transaction) {
		return (
			<div className="min-h-screen bg-gray-100 flex items-center justify-center">
				<p className="text-gray-400">Transaction not found.</p>
			</div>
		);
	}

	const { type, amount, name, description, date, pending, authorizedUser } = transaction;

	const isPayment = type === "Payment";
	const formattedAmount = isPayment ? `+$${amount.toFixed(2)}` : `$${amount.toFixed(2)}`;
	const formattedDate = formatTransactionDate(date, authorizedUser);
	const status = pending ? "Pending" : "Approved";

	return (
		<div className="min-h-screen bg-gray-100 max-w-sm mx-auto px-4 py-12">
			<button onClick={() => navigate(-1)} className="mb-6">
				<i className="fa-solid fa-chevron-left text-gray-500 text-sm" />
			</button>
			<div className="flex flex-col items-center mb-8">
				<p className="text-5xl font-bold text-gray-900 mb-2">{formattedAmount}</p>
				<p className="text-gray-400 text-sm">{name}</p>
				<p className="text-gray-400 text-sm">{formattedDate}</p>
			</div>

			<div className="bg-white rounded-2xl px-4">
				<div className="py-4">
					<p className="text-gray-900 text-sm font-bold">Status: {status}</p>
					<p className="text-gray-500 text-sm">{description}</p>
				</div>

				<div className="border-t border-gray-100" />

				<div className="py-4 flex justify-between items-center">
					<p className="text-gray-900 text-sm font-semibold">Total</p>
					<p className="text-gray-900 text-sm font-semibold">{formattedAmount}</p>
				</div>
			</div>
		</div>
	);
}
