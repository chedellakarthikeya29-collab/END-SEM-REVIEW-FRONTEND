import React from 'react';

export default function Achievements() {
    return (
        <div className="content-section active" id="achievements">
            <h2 className="section-title">Achievements</h2>
            <div className="achievement-card">
                <div className="achievement-icon">
                    <i className="fas fa-trophy"></i>
                </div>
                <div className="achievement-info">
                    <h4>Top Performer - Mathematics</h4>
                    <p>Awarded for scoring highest in Mathematics midterm exam</p>
                    <p>
                        <strong>Date:</strong> 20 October 2023
                    </p>
                </div>
            </div>
            <div className="achievement-card">
                <div className="achievement-icon">
                    <i className="fas fa-medal"></i>
                </div>
                <div className="achievement-info">
                    <h4>Perfect Attendance</h4>
                    <p>Awarded for 100% attendance in Computer Science course</p>
                    <p>
                        <strong>Date:</strong> 15 September 2023
                    </p>
                </div>
            </div>
            <div className="achievement-card">
                <div className="achievement-icon">
                    <i className="fas fa-star"></i>
                </div>
                <div className="achievement-info">
                    <h4>Code Master</h4>
                    <p>Awarded for winning the inter-college coding competition</p>
                    <p>
                        <strong>Date:</strong> 05 August 2023
                    </p>
                </div>
            </div>
        </div>
    );
}

