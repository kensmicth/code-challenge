import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
	const [data, setData] = useState('');
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);
	
	useEffect(() => {
		const fetchData = async () => {
			try {
				const response = await fetch('https://interview.switcheo.com/prices.json');
				if(!response.ok)
					throw new Error(`HTTP error: , ${response.status}`);
				const result = await response.json();
				setData(result);
			} catch (err) {
				setError(err.message);
			} finally {
				setIsLoading(false);
			}
		};

		fetchData();
	}, []); // The empty dependency array ensures this runs once on mount.

	const handleSubmit = (event) => {
		// input-amount
		// currency-type
		event.preventDefault();
		document.getElementById("output-amount").value = parseInt(document.getElementById("input-amount").value) * document.getElementById("currency-type").value;
		console.log(document.getElementById("input-amount").value);
		console.log(document.getElementById("currency-type").value);
	};
	// https://github.com/Switcheo/token-icons/tree/main/tokens/

	if (isLoading) 
		return <p>Loading data...</p>;

	if (error) 
		return <p>Error: {error}</p>;

	return (
		<>
			<form onSubmit={handleSubmit}>
				<h4>Swap</h4>
				<div className="inputfield">
					<label for="input-amount">Amount to send</label>
					<input id="input-amount" type="number" />
				</div>

				<div className="inputfield">
					<label for="output-amount">Amount to receive</label>
					<select id="currency-type">
						<option value="" disabled>Select an option</option>
						{data.map((option, index) => (
							<option key={index} value={option.price}>
								{option.currency}
							</option>
						))}
					</select>
					<input id="output-amount" disabled />
				</div>

				<button type="submit">CONFIRM SWAP</button>
			</form>
			<script src="script.js"></script>
		</>
	)
}
