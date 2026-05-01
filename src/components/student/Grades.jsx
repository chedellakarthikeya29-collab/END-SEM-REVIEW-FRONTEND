import React, { useEffect, useState } from 'react';
import { gradeAPI } from '../../services/api.js';

export default function Grades() {
    const [grades, setGrades] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        gradeAPI.getStudent(0, 50)
            .then(res => {
                const data = res.data?.content || res.data || [];
                setGrades(Array.isArray(data) ? data : []);
            })
            .catch(() => setGrades([]))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="content-section active" id="grades">
            <h2 className="section-title">Grades</h2>
            <div className="info-card">
                {loading ? (
                    <p>Loading grades...</p>
                ) : grades.length === 0 ? (
                    <p>No grades available yet.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>Marks</th>
                                <th>Grade</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {grades.map(g => (
                                <tr key={g.id}>
                                    <td>{g.courseName}</td>
                                    <td>{g.marks}/100</td>
                                    <td className={`grade-${g.grade?.charAt(0)}`}>{g.grade}</td>
                                    <td>
                                        <span className={g.status === 'PASS' ? 'attendance-present' : 'attendance-absent'}>
                                            {g.status}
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
