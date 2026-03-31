interface Props {
	formatted: string;
}

export default function DailyPointsBlock({ formatted }: Props) {
	return (
		<div className="flex flex-col gap-1">
			<p className="text-gray-900 text-xs">Daily Points</p>
			<p className="text-gray-500 text-m ">{formatted}</p>
		</div>
	);
}
