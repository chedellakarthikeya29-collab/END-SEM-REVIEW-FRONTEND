import React, { useMemo, useState } from 'react';
import { userAPI } from '../../services/api.js';

function Requirement({ valid, children }) {
	return (
		<div className={`requirement ${valid ? 'valid' : 'invalid'}`}>
			<i className={`fas ${valid ? 'fa-check' : 'fa-times'}`}></i> {children}
		</div>
	);
}

function validatePassword(password) {
	const hasLength = password.length >= 8;
	const hasUppercase = /[A-Z]/.test(password);
	const hasLowercase = /[a-z]/.test(password);
	const hasNumber = /\d/.test(password);
	const hasSpecial = /[!@#$%^&*]/.test(password);
	return { hasLength, hasUppercase, hasLowercase, hasNumber, hasSpecial };
}

export default function ChangePassword({ currentUser }) {
	const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' });
	const [passwordMsg, setPasswordMsg] = useState(null);
	const [loading, setLoading] = useState(false);

	const passwordReq = useMemo(() => validatePassword(passwordForm.next), [passwordForm.next]);
	const canChangePassword = useMemo(() => {
		const allValid = Object.values(passwordReq).every(Boolean);
		return (
			allValid &&
			passwordForm.current &&
			passwordForm.next &&
			passwordForm.confirm &&
			passwordForm.next === passwordForm.confirm
		);
	}, [passwordReq, passwordForm]);

	async function submitChangePassword(e) {
		e.preventDefault();
		if (passwordForm.current === passwordForm.next) {
			setPasswordMsg({ type: 'error', text: 'New password must be different from current password!' });
			return;
		}
		setLoading(true);
		try {
			await userAPI.changePassword({
				currentPassword: passwordForm.current,
				newPassword: passwordForm.next,
			});
			setPasswordMsg({ type: 'success', text: 'Password changed successfully!' });
			setPasswordForm({ current: '', next: '', confirm: '' });
		} catch (err) {
			setPasswordMsg({ type: 'error', text: err.message || 'Password change failed' });
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="content-section active" id="change-password">
			<h2 className="section-title">Change Password</h2>
			<div className="info-card">
				<form onSubmit={submitChangePassword}>
					<div className="form-group">
						<label htmlFor="current-password">Current Password</label>
						<input
							type="password"
							id="current-password"
							className="form-control"
							required
							value={passwordForm.current}
							onChange={e => setPasswordForm(s => ({ ...s, current: e.target.value }))}
						/>
					</div>
					<div className="form-group">
						<label htmlFor="new-password">New Password</label>
						<input
							type="password"
							id="new-password"
							className="form-control"
							required
							value={passwordForm.next}
							onChange={e => setPasswordForm(s => ({ ...s, next: e.target.value }))}
						/>
						<div className="password-requirements">
							<Requirement valid={passwordReq.hasLength}>At least 8 characters</Requirement>
							<Requirement valid={passwordReq.hasUppercase}>At least 1 uppercase letter (A-Z)</Requirement>
							<Requirement valid={passwordReq.hasLowercase}>At least 1 lowercase letter (a-z)</Requirement>
							<Requirement valid={passwordReq.hasNumber}>At least 1 number (0-9)</Requirement>
							<Requirement valid={passwordReq.hasSpecial}>At least 1 special character (!@#$%^&*)</Requirement>
						</div>
					</div>
					<div className="form-group">
						<label htmlFor="confirm-new-password">Confirm New Password</label>
						<input
							type="password"
							id="confirm-new-password"
							className="form-control"
							required
							value={passwordForm.confirm}
							onChange={e => setPasswordForm(s => ({ ...s, confirm: e.target.value }))}
							style={{
								borderColor:
									passwordForm.confirm && passwordForm.next !== passwordForm.confirm
										? 'var(--danger)'
										: 'var(--light-gray)',
							}}
						/>
					</div>
					<button type="submit" className="btn btn-primary" disabled={!canChangePassword || loading}>
						{loading ? 'Changing...' : 'Change Password'}
					</button>
				</form>
				<div id="password-change-message" style={{ marginTop: 15 }}>
					{passwordMsg && <div className={`message message-${passwordMsg.type}`}>{passwordMsg.text}</div>}
				</div>
			</div>
		</div>
	);
}
