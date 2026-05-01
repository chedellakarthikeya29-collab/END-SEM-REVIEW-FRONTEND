import React, { useEffect, useState } from 'react';
import { courseAPI } from '../../services/api.js';

export default function CourseRegistration() {
    const [courses, setCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState(null);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        setLoading(true);
        try {
            const [coursesRes, enrollRes] = await Promise.all([
                courseAPI.getAll(0, 50),
                courseAPI.getEnrollments(),
            ]);
            const courseList = coursesRes.data?.content || coursesRes.data || [];
            setCourses(Array.isArray(courseList) ? courseList : []);
            const enrollList = enrollRes.data || [];
            setEnrollments(Array.isArray(enrollList) ? enrollList : []);
        } catch {
            setCourses([]);
            setEnrollments([]);
        } finally {
            setLoading(false);
        }
    }

    async function handleEnroll(courseId) {
        try {
            await courseAPI.enroll(courseId);
            setMsg({ type: 'success', text: 'Enrolled successfully!' });
            loadData();
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Enrollment failed' });
        }
        setTimeout(() => setMsg(null), 3000);
    }

    async function handleDrop(courseId) {
        try {
            await courseAPI.unenroll(courseId);
            setMsg({ type: 'success', text: 'Unenrolled successfully!' });
            loadData();
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Drop failed' });
        }
        setTimeout(() => setMsg(null), 3000);
    }

    const enrolledIds = new Set(enrollments.map(e => e.courseId));
    const availableCourses = courses.filter(c => !enrolledIds.has(c.id));

    return (
        <div className="content-section active" id="course-registration">
            <h2 className="section-title">Course Registration</h2>
            {msg && <div className={`message message-${msg.type}`}>{msg.text}</div>}
            <div className="info-card">
                <h3>Available Courses</h3>
                {loading ? (
                    <p>Loading courses...</p>
                ) : availableCourses.length === 0 ? (
                    <p>No available courses to register.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Course Code</th>
                                <th>Course Name</th>
                                <th>Instructor</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {availableCourses.map(c => (
                                <tr key={c.id}>
                                    <td>{c.code}</td>
                                    <td>{c.name}</td>
                                    <td>{c.facultyName}</td>
                                    <td>
                                        <button className="btn btn-primary" onClick={() => handleEnroll(c.id)}>
                                            Register
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                <h3 style={{ marginTop: 30 }}>Registered Courses</h3>
                {enrollments.length === 0 ? (
                    <p>No enrolled courses yet.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Course Code</th>
                                <th>Course Name</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enrollments.map(e => (
                                <tr key={e.id}>
                                    <td>{e.courseCode}</td>
                                    <td>{e.courseName}</td>
                                    <td>Registered</td>
                                    <td>
                                        <button className="btn btn-danger" onClick={() => handleDrop(e.courseId)}>
                                            Drop
                                        </button>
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
