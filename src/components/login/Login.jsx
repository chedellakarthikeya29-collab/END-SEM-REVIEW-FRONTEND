import React, { useEffect, useMemo, useState } from 'react';
import { authAPI } from '../../services/api.js';



function getDefaultRole(userType) {
	return userType === 'faculty' ? 'Professor - Subject' : 'Student - Grade 11-B';
}

export default function Login({ onLogin }) {
	const [tab, setTab] = useState('login');
	const [message, setMessage] = useState(null);
	const [loading, setLoading] = useState(false);

	const [loginUserType, setLoginUserType] = useState('');
	const [loginUsername, setLoginUsername] = useState('');
	const [loginPassword, setLoginPassword] = useState('');

	const [registerUserType, setRegisterUserType] = useState('');
	const [registerUsername, setRegisterUsername] = useState('');
	const [registerFullName, setRegisterFullName] = useState('');
	const [registerEmail, setRegisterEmail] = useState('');
	const [registerPassword, setRegisterPassword] = useState('');

	const usernameValidations = useMemo(() => {
		const hasMinLength = registerUsername.length >= 3;
		const hasMaxLength = registerUsername.length <= 15;
		return { hasMinLength, hasMaxLength };
	}, [registerUsername]);

	const isRegisterFormValid = useMemo(() => {
		const { hasMinLength, hasMaxLength } = usernameValidations;
		return (
			hasMinLength &&
			hasMaxLength &&
			Boolean(registerFullName) &&
			Boolean(registerEmail) &&
			Boolean(registerPassword) &&
			Boolean(registerUserType)
		);
	}, [usernameValidations, registerFullName, registerEmail, registerPassword, registerUserType]);

	useEffect(() => {
		if (!message) return;
		const t = setTimeout(() => setMessage(null), 5000);
		return () => clearTimeout(t);
	}, [message]);

	async function handleRegisterSubmit(e) {
		e.preventDefault();
		setLoading(true);
		try {
			const payload = {
				username: registerUsername,
				password: registerPassword,
				email: registerEmail,
				fullName: registerFullName,
				role: registerUserType.toUpperCase(),
			};
			await authAPI.register(payload);
			setMessage({ type: 'success', text: 'Account created successfully! You can now login.' });
			setRegisterUserType('');
			setRegisterUsername('');
			setRegisterFullName('');
			setRegisterEmail('');
			setRegisterPassword('');
			setTab('login');
		} catch (err) {
			if (err.response?.status === 400) {
				const detailData = err.response?.data?.errors;
				let detailText = "";
				if (detailData) {
					detailText = ": " + Object.values(detailData).join(", ");
				}
				setMessage({ type: 'error', text: 'Validation failed' + detailText });
			} else {
				setMessage({ type: 'error', text: err.message || 'Registration failed!' });
			}
		} finally {
			setLoading(false);
		}
	}

	async function handleLoginSubmit(e) {
		e.preventDefault();
		if (!loginUserType) {
			setMessage({ type: 'error', text: 'Please select a user type' });
			return;
		}
		setLoading(true);
		try {
			const result = await authAPI.login({
				username: loginUsername,
				password: loginPassword,
			});
			const userData = result.data;
			// Verify role matches selected type
			if (userData.role.toLowerCase() !== loginUserType) {
				setMessage({ type: 'error', text: `This account is not a ${loginUserType} account.` });
				setLoading(false);
				return;
			}
			onLogin({
				id: userData.username,
				username: userData.username,
				name: userData.fullName,
				email: userData.email,
				token: userData.token,
				role: userData.role.charAt(0) + userData.role.slice(1).toLowerCase(),
				type: loginUserType,
			});
		} catch (err) {
			setMessage({ type: 'error', text: err.message || 'Invalid credentials!' });
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="login-container">
			<div className="login-box">
				<div className="login-logo">
					<h1>
						Edu<span>Manage</span>
					</h1>
					<p>Educational ERP System</p>
				</div>

				<div className="login-tabs">
					<button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>
						Login
					</button>
					<button className={`tab-btn ${tab === 'register' ? 'active' : ''}`} onClick={() => setTab('register')}>
						Register
					</button>
				</div>

				{message && <div className={`message message-${message.type}`}>{message.text}</div>}

				{tab === 'login' ? (
					<form className="login-form active" onSubmit={handleLoginSubmit}>
						<div className="form-group">
							<label htmlFor="login-user-type">Select User Type</label>
							<select
								id="login-user-type"
								className="form-control"
								required
								value={loginUserType}
								onChange={e => setLoginUserType(e.target.value)}
							>
								<option value="">-- Select User Type --</option>
								<option value="student">Student</option>
								<option value="faculty">Faculty</option>
								<option value="admin">Admin</option>
								<option value="administrator">Administrator</option>
							</select>
						</div>
						<div className="form-group">
							<label htmlFor="login-username">Username or Email</label>
							<input
								type="text"
								id="login-username"
								className="form-control"
								placeholder="Enter your username or email"
								required
								value={loginUsername}
								onChange={e => setLoginUsername(e.target.value)}
							/>
						</div>
						<div className="form-group">
							<label htmlFor="login-password">Password</label>
							<input
								type="password"
								id="login-password"
								className="form-control"
								placeholder="Enter your password"
								required
								value={loginPassword}
								onChange={e => setLoginPassword(e.target.value)}
							/>
						</div>
						<button type="submit" className="login-btn" disabled={loading}>
							{loading ? 'Logging in...' : 'Login'}
						</button>
					</form>
				) : (
					<form className="login-form active" onSubmit={handleRegisterSubmit}>
						<div className="form-group">
							<label htmlFor="register-user-type">Select User Type</label>
							<select
								id="register-user-type"
								className="form-control"
								required
								value={registerUserType}
								onChange={e => setRegisterUserType(e.target.value)}
							>
								<option value="">-- Select User Type --</option>
								<option value="student">Student</option>
								<option value="faculty">Faculty</option>
								<option value="admin">Admin</option>
								<option value="administrator">Administrator</option>
							</select>
						</div>
						<div className="form-group">
							<input
								type="text"
								id="register-username"
								className="form-control"
								placeholder="Create your username (3-15 characters)"
								required
								maxLength={15}
								value={registerUsername}
								onChange={e => setRegisterUsername(e.target.value)}
							/>
							<div className="password-requirements">
								<div className={`requirement ${usernameValidations.hasMinLength && usernameValidations.hasMaxLength ? 'valid' : 'invalid'}`}>
									Length: 3-15 characters
								</div>
							</div>
						</div>
						<div className="form-group">
							<label htmlFor="register-fullname">Full Name</label>
							<input
								type="text"
								id="register-fullname"
								className="form-control"
								placeholder="Enter your full name"
								required
								value={registerFullName}
								onChange={e => setRegisterFullName(e.target.value)}
							/>
						</div>
						<div className="form-group">
							<label htmlFor="register-email">Email</label>
							<input
								type="email"
								id="register-email"
								className="form-control"
								placeholder="Enter your email"
								required
								value={registerEmail}
								onChange={e => setRegisterEmail(e.target.value)}
							/>
						</div>
						<div className="form-group">
							<label htmlFor="register-password">Password</label>
							<input
								type="password"
								id="register-password"
								className="form-control"
								placeholder="Enter your password"
								required
								value={registerPassword}
								onChange={e => setRegisterPassword(e.target.value)}
							/>
						</div>
						<button type="submit" className="login-btn" disabled={!isRegisterFormValid || loading}>
							{loading ? 'Creating...' : 'Create Account'}
						</button>
					</form>
				)}

				<div className="login-footer">
					<p>
						{tab === 'login' ? (
							<>
								Don't have an account?{' '}
								<a href="#" onClick={e => (e.preventDefault(), setTab('register'))}>
									Register here
								</a>
							</>
						) : (
							<>
								Already have an account?{' '}
								<a href="#" onClick={e => (e.preventDefault(), setTab('login'))}>
									Login here
								</a>
							</>
						)}
					</p>
				</div>
			</div>
		</div>
	);
}
