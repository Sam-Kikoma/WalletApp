import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useTransactions } from "../../hooks/UseTransaction";
import { useDailyPoints } from "../../hooks/UseDailyPoints";
import { format } from "date-fns";

import CardBalanceBlock from "./CardBalanceBlock";
import NoPaymentDueBlock from "./NoPaymentDueBlock";
import DailyPointsBlock from "./DailyPointsBlock";
import LatestTransactionsBlock from "./LatestTransactionBlock";

const CARD_LIMIT = 1500;

export default function TransactionsList() {
	const navigate = useNavigate();
	const { transactions } = useTransactions();
	const { formatted } = useDailyPoints(new Date());

	const [balance] = useState(() => parseFloat((Math.random() * CARD_LIMIT).toFixed(2)));
	const currentMonth = format(new Date(), "MMMM");

	return (
		<div className="min-h-screen bg-gray-200 max-w-sm mx-auto px-3 py-6 flex flex-col gap-4">
			<div className="grid grid-cols-2 gap-2 h-48">
				<div className="flex flex-col gap-2">
					<div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-3">
						<CardBalanceBlock balance={balance} limit={CARD_LIMIT} />
					</div>
					<div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-3">
						<DailyPointsBlock formatted={formatted} />
					</div>
				</div>

				<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3">
					<NoPaymentDueBlock month={currentMonth} />
				</div>
			</div>

			<div className="bg-white rounded-2xl shadow-sm border border-gray-100 pb-2">
				<LatestTransactionsBlock transactions={transactions} onSelect={(id) => navigate(`/transaction/${id}`)} />
			</div>
		</div>
	);
}
