import React, { useState, useEffect } from 'react';
import { courseAPI } from '../../services/api.js';

export default function FacultyCourseManagement() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [showForm, setShowForm] = useState(false);
    
    // Form State
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [section, setSection] = useState('');
    const [room, setRoom] = useState('');

    useEffect(() => {
        loadCourses();
    }, []);

    async function loadCourses() {
        setLoading(true);
        try {
            const res = await courseAPI.getAll(0, 100);
            setCourses(res.data.content);
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to load courses' });
        } finally {
            setLoading(false);
        }
    }

    async function handleCreate(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await courseAPI.create({ name, code, section, room });
            setMessage({ type: 'success', text: 'Course created and assigned successfully!' });
            setShowForm(false);
            setName(''); setCode(''); setSection(''); setRoom('');
            loadCourses();
        } catch (err) {
            setMessage({ type: 'error', text: err.message || 'Failed to create course' });
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="content-section active">
            <div className="section-header">
                <h2 className="section-title">Course Management</h2>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : 'Assign New Course'}
                </button>
            </div>

            {message && <div className={`message message-${message.type}`}>{message.text}</div>}

            {showForm && (
                <div className="info-card">
                    <h3>Assign Yourself to a Course</h3>
                    <form onSubmit={handleCreate}>
                        <div className="form-group">
                            <label>Course Name</label>
                            <input type="text" className="form-control" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Advanced Calculus" />
                        </div>
                        <div className="form-group">
                            <label>Course Code</label>
                            <input type="text" className="form-control" required value={code} onChange={e => setCode(e.target.value)} placeholder="e.g. MATH301" />
                        </div>
                        <div className="form-group">
                            <label>Section</label>
                            <input type="text" className="form-control" required value={section} onChange={e => setSection(e.target.value)} placeholder="e.g. 11-B" />
                        </div>
                        <div className="form-group">
                            <label>Room Number</label>
                            <input type="text" className="form-control" required value={room} onChange={e => setRoom(e.target.value)} placeholder="e.g. L-402" />
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Processing...' : 'Create & Assign'}
                        </button>
                    </form>
                </div>
            )}

            <div className="info-card">
                <h3>My Assigned Courses</h3>
                {loading && !courses.length ? <p>Loading...</p> : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Name</th>
                                <th>Section</th>
                                <th>Room</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map(c => (
                                <tr key={c.id}>
                                    <td>{c.code}</td>
                                    <td>{c.name}</td>
                                    <td>{c.section}</td>
                                    <td>{c.room}</td>
                                </tr>
                            ))}
                            {courses.length === 0 && <tr><td colSpan="4">No courses assigned yet.</td></tr>}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
