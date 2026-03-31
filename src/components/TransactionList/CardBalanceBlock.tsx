interface Props {
	balance: number;
	limit: number;
}

export default function CardBalanceBlock({ balance, limit }: Props) {
	const available = limit - balance;

	return (
		<div className="flex flex-col gap-1">
			<p className="text-gray-500 text-xs">Card Balance</p>
			<p className="text-gray-900 text-3xl font-bold">${balance.toFixed(2)}</p>
			<p className="text-gray-400 text-xs">${available.toFixed(2)} Available</p>
		</div>
	);
}
