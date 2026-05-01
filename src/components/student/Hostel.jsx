import React, { useEffect, useState } from 'react';
import { facilityAPI } from '../../services/api.js';

export default function Hostel() {
    const [hostel, setHostel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        facilityAPI.getHostel()
            .then(res => setHostel(res.data))
            .catch(() => setError('No hostel record found'))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="content-section active" id="hostel">
            <h2 className="section-title">Hostel Details</h2>
            <div className="info-card">
                <h3>Hostel Information</h3>
                {loading ? (
                    <p>Loading hostel info...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : hostel ? (
                    <>
                        <div className="info-item">
                            <span className="info-label">Block</span>
                            <span className="info-value">{hostel.block}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Room Number</span>
                            <span className="info-value">{hostel.roomNumber}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Hostel Fees</span>
                            <span className="info-value">₹{parseFloat(hostel.fees).toFixed(2)} per semester</span>
                        </div>
                        <button className="btn btn-primary" style={{ marginTop: 15 }}>
                            Request Maintenance
                        </button>
                    </>
                ) : (
                    <p>No hostel information available.</p>
                )}
            </div>
        </div>
    );
}
