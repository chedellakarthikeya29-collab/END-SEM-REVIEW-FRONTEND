import React, { useEffect, useState } from 'react';
import { courseAPI, gradeAPI } from '../../services/api.js';

export default function GradeManagement() {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState(null);
    const [grades, setGrades] = useState([
        { studentUsername: 'S001', studentName: 'Rahul Sharma', marks: 85 },
        { studentUsername: 'S002', studentName: 'Priya Patel', marks: 92 },
        { studentUsername: 'S003', studentName: 'Amit Kumar', marks: 78 },
    ]);

    useEffect(() => {
        courseAPI.getAll(0, 50)
            .then(res => {
                const data = res.data?.content || res.data || [];
                setCourses(Array.isArray(data) ? data : []);
            })
            .catch(() => setCourses([]));
    }, []);

    function updateMarks(idx, marks) {
        const updated = [...grades];
        updated[idx].marks = parseInt(marks) || 0;
        setGrades(updated);
    }

    async function handleSubmit() {
        if (!selectedCourse) {
            setMsg({ type: 'error', text: 'Please select a course' });
            setTimeout(() => setMsg(null), 3000);
            return;
        }
        setSubmitting(true);
        try {
            for (const g of grades) {
                await gradeAPI.assign({
                    courseId: parseInt(selectedCourse),
                    studentUsername: g.studentUsername,
                    marks: g.marks,
                });
            }
            setMsg({ type: 'success', text: 'Grades submitted successfully!' });
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Submission failed' });
        } finally {
            setSubmitting(false);
            setTimeout(() => setMsg(null), 3000);
        }
    }

    return (
        <div className="content-section active" id="grade-management">
            <h2 className="section-title">Grade Management</h2>
            {msg && <div className={`message message-${msg.type}`}>{msg.text}</div>}
            <div className="info-card">
                <h3>Enter Student Grades</h3>
                <div className="form-group">
                    <label htmlFor="grade-course">Select Course</label>
                    <select
                        id="grade-course"
                        className="form-control"
                        required
                        value={selectedCourse}
                        onChange={e => setSelectedCourse(e.target.value)}
                    >
                        <option value="">-- Select Course --</option>
                        {courses.map(c => (
                            <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                        ))}
                    </select>
                </div>

                <h3 style={{ marginTop: 20 }}>Student Grades</h3>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Marks (Out of 100)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grades.map((g, idx) => (
                            <tr key={g.studentUsername}>
                                <td>{g.studentUsername}</td>
                                <td>{g.studentName}</td>
                                <td>
                                    <input
                                        type="number"
                                        className="form-control"
                                        min={0}
                                        max={100}
                                        value={g.marks}
                                        onChange={e => updateMarks(idx, e.target.value)}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <button
                    className="btn btn-primary"
                    style={{ marginTop: 15 }}
                    onClick={handleSubmit}
                    disabled={submitting}
                >
                    {submitting ? 'Submitting...' : 'Submit Grades'}
                </button>
            </div>
        </div>
    );
}
