import React, { useEffect, useState } from 'react';
import { courseAPI, attendanceAPI } from '../../services/api.js';

export default function StudentAttendance() {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [students, setStudents] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState(null);

    useEffect(() => {
        courseAPI.getAll(0, 50)
            .then(res => {
                const data = res.data?.content || res.data || [];
                setCourses(Array.isArray(data) ? data : []);
            })
            .catch(() => setCourses([]));
    }, []);

    useEffect(() => {
        if (selectedCourse) {
            courseAPI.getEnrolledStudents(selectedCourse)
                .then(res => {
                    setStudents((res.data || []).map(s => ({
                        id: s.id, 
                        username: s.username,
                        name: s.fullName,
                        status: 'PRESENT'
                    })));
                })
                .catch(() => setStudents([]));
        } else {
            setStudents([]);
        }
    }, [selectedCourse]);

    function updateStatus(idx, status) {
        const newStudents = [...students];
        newStudents[idx] = { ...newStudents[idx], status };
        setStudents(newStudents);
    }

    async function handleSubmit() {
        if (!selectedCourse) {
            setMsg({ type: 'error', text: 'Please select a course' });
            setTimeout(() => setMsg(null), 3000);
            return;
        }
        setSubmitting(true);
        try {
            await attendanceAPI.markBulk({
                courseId: parseInt(selectedCourse),
                date,
                records: students.map(s => {
                    if (isNaN(parseInt(s.id))) {
                        console.error("Invalid student ID detected:", s.id);
                    }
                    return {
                        studentId: parseInt(s.id),
                        status: s.status,
                    };
                }),
            });
            setMsg({ type: 'success', text: 'Attendance submitted successfully!' });
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Submission failed' });
        } finally {
            setSubmitting(false);
            setTimeout(() => setMsg(null), 3000);
        }
    }

    return (
        <div className="content-section active" id="student-attendance">
            <h2 className="section-title">Student Attendance Management</h2>
            {msg && <div className={`message message-${msg.type}`}>{msg.text}</div>}
            <div className="info-card">
                <h3>Mark Attendance for Today</h3>
                <div className="form-group">
                    <label htmlFor="attendance-course">Select Course</label>
                    <select
                        id="attendance-course"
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
                <div className="form-group">
                    <label htmlFor="attendance-date">Date</label>
                    <input
                        type="date"
                        id="attendance-date"
                        className="form-control"
                        required
                        value={date}
                        onChange={e => setDate(e.target.value)}
                    />
                </div>

                <h3 style={{ marginTop: 20 }}>Student List</h3>
                <table className="table">
                    <thead>
                        <tr>
                            <th>DB ID</th>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Attendance</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((s, idx) => (
                            <tr key={idx}>
                                <td>{s.id || 'NULL'}</td>
                                <td>{s.username}</td>
                                <td>{s.name}</td>
                                <td>
                                    <select
                                        className="form-control"
                                        style={{ width: 120 }}
                                        value={s.status}
                                        onChange={e => updateStatus(idx, e.target.value)}
                                    >
                                        <option value="PRESENT">Present</option>
                                        <option value="ABSENT">Absent</option>
                                    </select>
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
                    {submitting ? 'Submitting...' : 'Submit Attendance'}
                </button>
            </div>
        </div>
    );
}
