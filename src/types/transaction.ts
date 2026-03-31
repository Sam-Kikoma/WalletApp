export type TransactionType = "Payment" | "Credit";

export interface Transaction {
	id: string;
	type: TransactionType;
	amount: number;
	name: string;
	description: string;
	date: string; // ISO format: "2026-03-25"
	pending?: boolean;
	authorizedUser?: string;
	cashbackPercent?: number;
	icon: string; // FontAwesome icon class
	iconBg: string;
}
