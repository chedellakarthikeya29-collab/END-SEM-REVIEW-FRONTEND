import React from 'react';

export default function Profile({ currentUser }) {
    return (
        <div className="content-section active" id="profile">
            <h2 className="section-title">Profile Information</h2>
            <div className="student-info-grid">
                <div className="info-card">
                    <h3>Personal Details</h3>
                    <div className="info-item">
                        <span className="info-label">Username:</span>
                        <span className="info-value">{currentUser.username}</span>
                    </div>
                    <div className="info-item">
                        <span className="info-label">Full Name:</span>
                        <span className="info-value">{currentUser.name}</span>
                    </div>
                    <div className="info-item">
                        <span className="info-label">Email:</span>
                        <span className="info-value">{currentUser.email}</span>
                    </div>
                    <div className="info-item">
                        <span className="info-label">User Type:</span>
                        <span className="info-value">{currentUser.type?.charAt(0).toUpperCase() + currentUser.type?.slice(1)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
