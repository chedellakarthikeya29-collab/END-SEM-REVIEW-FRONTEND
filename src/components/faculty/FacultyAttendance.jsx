import React from 'react';

export default function FacultyAttendance() {
    return (
        <div className="content-section active" id="faculty-attendance">
            <h2 className="section-title">Faculty Attendance</h2>
            <div className="info-card">
                <h3>Your Attendance Record</h3>
                <div className="info-item">
                    <span className="info-label">Total Working Days</span>
                    <span className="info-value">90</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Days Present</span>
                    <span className="info-value">86</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Days Absent</span>
                    <span className="info-value">4</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Attendance Percentage</span>
                    <span className="info-value" style={{ color: 'var(--success)' }}>
                        95.6%
                    </span>
                </div>

                <h3 style={{ marginTop: 20 }}>Mark Your Attendance for Today</h3>
                <div className="form-group">
                    <label htmlFor="faculty-status">Status</label>
                    <select id="faculty-status" className="form-control" required defaultValue="">
                        <option value="">-- Select Status --</option>
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="leave">On Leave</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="faculty-remarks">Remarks (if absent or on leave)</label>
                    <textarea
                        id="faculty-remarks"
                        className="form-control"
                        rows={3}
                        placeholder="Provide reason for absence..."
                    ></textarea>
                </div>
                <button className="btn btn-primary">Submit Attendance</button>
            </div>
        </div>
    );
}

