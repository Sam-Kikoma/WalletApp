interface Props {
	label: string;
	value: string | React.ReactNode;
}

export default function DetailRow({ label, value }: Props) {
	return (
		<div className="flex justify-between items-center py-3 border-b border-white/10">
			<p className="text-gray-400 text-sm">{label}</p>
			<p className="text-black text-sm font-medium">{value}</p>
		</div>
	);
}
