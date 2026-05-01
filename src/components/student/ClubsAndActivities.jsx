import React from 'react';

export default function ClubsActivities() {
    return (
        <div className="content-section active" id="clubs-activities">
            <h2 className="section-title">Clubs & Activities</h2>
            <div className="club-card">
                <div className="club-info">
                    <h4>Computer Science Club</h4>
                    <p>Weekly meetings, coding competitions, and tech talks</p>
                    <p>
                        <strong>Meeting Time:</strong> Every Wednesday, 4:00 PM
                    </p>
                </div>
                <button className="btn btn-primary">Join Club</button>
            </div>
            <div className="club-card">
                <div className="club-info">
                    <h4>Debate Society</h4>
                    <p>Develop public speaking and critical thinking skills</p>
                    <p>
                        <strong>Meeting Time:</strong> Every Friday, 3:00 PM
                    </p>
                </div>
                <button className="btn btn-primary">Join Club</button>
            </div>
            <div className="club-card">
                <div className="club-info">
                    <h4>Sports Club</h4>
                    <p>Basketball, football, and other sports activities</p>
                    <p>
                        <strong>Meeting Time:</strong> Every Monday & Thursday, 5:00 PM
                    </p>
                </div>
                <button className="btn btn-primary">Join Club</button>
            </div>
        </div>
    );
}

