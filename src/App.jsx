import React, { useEffect, useState } from 'react';
import Login from './components/login/Login.jsx';
import ERP from './components/ERP.jsx';

export default function App() {
	const [currentUser, setCurrentUser] = useState(() => {
		const saved = localStorage.getItem('eduManageCurrentUser');
		return saved ? JSON.parse(saved) : null;
	});

	useEffect(() => {
		if (currentUser) {
			localStorage.setItem('eduManageCurrentUser', JSON.stringify(currentUser));
		} else {
			localStorage.removeItem('eduManageCurrentUser');
		}
	}, [currentUser]);

	function handleLogin(userData) {
		setCurrentUser(userData);
	}

	function handleLogout() {
		setCurrentUser(null);
		localStorage.removeItem('eduManageCurrentUser');
	}

	return currentUser ? (
		<ERP
			currentUser={currentUser}
			onLogout={handleLogout}
			setCurrentUser={setCurrentUser}
		/>
	) : (
		<Login onLogin={handleLogin} />
	);
}
