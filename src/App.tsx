import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import TransactionsList from "./components/TransactionList/TransactionList";
import TransactionDetail from "./components/TransactionDetail/TransactionDetail";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<TransactionsList />} />
				<Route path="/transaction/:id" element={<TransactionDetail />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</BrowserRouter>
	);
}
