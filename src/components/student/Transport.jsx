import React, { useEffect, useState } from 'react';
import { facilityAPI } from '../../services/api.js';

export default function Transport() {
    const [transport, setTransport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        facilityAPI.getTransport()
            .then(res => setTransport(res.data))
            .catch(() => setError('No transport record found'))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="content-section active" id="transport">
            <h2 className="section-title">Transport Details</h2>
            <div className="info-card">
                <h3>Bus Information</h3>
                {loading ? (
                    <p>Loading transport info...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : transport ? (
                    <>
                        <div className="info-item">
                            <span className="info-label">Bus Route</span>
                            <span className="info-value">{transport.route}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Bus Number</span>
                            <span className="info-value">{transport.busNumber}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Driver Contact</span>
                            <span className="info-value">{transport.driverContact}</span>
                        </div>
                        <button className="btn btn-primary" style={{ marginTop: 15 }}>
                            View Route Map
                        </button>
                    </>
                ) : (
                    <p>No transport information available.</p>
                )}
            </div>
        </div>
    );
}
