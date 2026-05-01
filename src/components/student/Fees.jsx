import React, { useEffect, useState } from 'react';
import { feeAPI } from '../../services/api.js';

export default function Fees() {
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        feeAPI.getStudent(0, 50)
            .then(res => {
                const data = res.data?.content || res.data || [];
                setFees(Array.isArray(data) ? data : []);
            })
            .catch(() => setFees([]))
            .finally(() => setLoading(false));
    }, []);

    const total = fees.reduce((s, f) => s + (parseFloat(f.amount) || 0), 0);
    const paid = fees.filter(f => f.status === 'PAID').reduce((s, f) => s + (parseFloat(f.amount) || 0), 0);

    return (
        <div className="content-section active" id="fees">
            <h2 className="section-title">Fee Payments</h2>
            <div className="info-card">
                <h3>Semester Fees</h3>
                {loading ? (
                    <p>Loading fee records...</p>
                ) : fees.length === 0 ? (
                    <p>No fee records found.</p>
                ) : (
                    <>
                        {fees.map(f => (
                            <div className="info-item" key={f.id}>
                                <span className="info-label">{f.type} Fee</span>
                                <span className="info-value">
                                    ₹{parseFloat(f.amount).toFixed(2)}{' '}
                                    <span style={{ color: f.status === 'PAID' ? 'var(--success)' : 'var(--danger)', fontSize: '0.85em' }}>
                                        ({f.status})
                                    </span>
                                </span>
                            </div>
                        ))}
                        <div className="info-item">
                            <span className="info-label">Total Amount</span>
                            <span className="info-value">₹{total.toFixed(2)}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Amount Paid</span>
                            <span className="info-value">₹{paid.toFixed(2)}</span>
                        </div>
                        <button className="btn btn-primary" style={{ marginTop: 15 }}>
                            Download Receipt
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
