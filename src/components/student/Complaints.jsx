import React, { useEffect, useState } from 'react';
import { complaintAPI } from '../../services/api.js';

export default function Complaints() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState(null);

    useEffect(() => { loadComplaints(); }, []);

    async function loadComplaints() {
        try {
            const res = await complaintAPI.getAll(0, 50);
            const data = res.data?.content || res.data || [];
            setComplaints(Array.isArray(data) ? data : []);
        } catch { setComplaints([]); }
        finally { setLoading(false); }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const message = e.target.querySelector('#complaint-description').value;
        if (!message || message.length < 10) {
            setMsg({ type: 'error', text: 'Description must be at least 10 characters' });
            setTimeout(() => setMsg(null), 3000);
            return;
        }
        setSubmitting(true);
        try {
            await complaintAPI.create({ message });
            setMsg({ type: 'success', text: 'Complaint submitted successfully!' });
            e.target.reset();
            loadComplaints();
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Submission failed' });
        } finally {
            setSubmitting(false);
            setTimeout(() => setMsg(null), 3000);
        }
    }

    return (
        <div className="content-section active" id="complaints">
            <h2 className="section-title">Complaints</h2>
            {msg && <div className={`message message-${msg.type}`}>{msg.text}</div>}
            <div className="info-card">
                <h3>Raise a Complaint</h3>
                <form id="complaint-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="complaint-description">Complaint Description</label>
                        <textarea
                            id="complaint-description"
                            className="form-control"
                            rows={5}
                            placeholder="Describe your complaint in detail (min 10 characters)..."
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? 'Submitting...' : 'Submit Complaint'}
                    </button>
                </form>

                <h3 style={{ marginTop: 30 }}>Previous Complaints</h3>
                {loading ? (
                    <p>Loading complaints...</p>
                ) : complaints.length === 0 ? (
                    <p>No complaints found.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {complaints.map(c => (
                                <tr key={c.id}>
                                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                                    <td>{c.message}</td>
                                    <td>
                                        <span className={c.status === 'RESOLVED' ? 'attendance-present' : 'attendance-absent'}>
                                            {c.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
