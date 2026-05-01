import React, { useEffect, useState } from 'react';
import { attendanceAPI } from '../../services/api.js';

export default function Attendance() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        attendanceAPI.getStudent(null, 0, 50)
            .then(res => {
                const data = res.data?.content || res.data || [];
                setRecords(Array.isArray(data) ? data : []);
            })
            .catch(() => setRecords([]))
            .finally(() => setLoading(false));
    }, []);

    // Group by course for summary view
    const courseMap = {};
    records.forEach(r => {
        const name = r.courseName || 'Unknown';
        if (!courseMap[name]) courseMap[name] = { present: 0, absent: 0, total: 0 };
        courseMap[name].total++;
        if (r.status === 'PRESENT') courseMap[name].present++;
        else courseMap[name].absent++;
    });

    const courses = Object.entries(courseMap);
    const totalClasses = records.length;
    const totalPresent = records.filter(r => r.status === 'PRESENT').length;
    const overallPct = totalClasses > 0 ? ((totalPresent / totalClasses) * 100).toFixed(1) : 0;

    return (
        <div className="content-section active" id="attendance">
            <h2 className="section-title">Attendance</h2>
            <div className="info-card">
                <h3>Overall Attendance: {overallPct}%</h3>
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${overallPct}%` }}></div>
                </div>

                {loading ? (
                    <p>Loading attendance data...</p>
                ) : courses.length === 0 ? (
                    <p>No attendance records found.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Total Classes</th>
                                <th>Present</th>
                                <th>Absent</th>
                                <th>Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map(([name, d]) => (
                                <tr key={name}>
                                    <td>{name}</td>
                                    <td>{d.total}</td>
                                    <td>{d.present}</td>
                                    <td>{d.absent}</td>
                                    <td className="attendance-present">
                                        {((d.present / d.total) * 100).toFixed(1)}%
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
