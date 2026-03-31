interface Props {
	month: string;
}

export default function NoPaymentDueBlock({ month }: Props) {
	return (
		<div className="flex flex-col justify-between h-full">
			<div>
				<p className="text-sm font-semibold">No Payment Due</p>
				<p className="text-xs leading-tight opacity-50">You've paid your {month} balance.</p>
			</div>
			<div className="flex justify-end">
				<div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
					<i className="fa-solid fa-check text-sm" />
				</div>
			</div>
		</div>
	);
}
