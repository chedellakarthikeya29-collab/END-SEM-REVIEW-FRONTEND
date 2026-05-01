import React, { useState, useEffect } from 'react';
import { courseAPI } from '../../services/api.js';

export default function AdministratorSectionManagement() {
    const [courses, setCourses] = useState([]);
    const [students, setStudents] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    // Form States
    const [showSectionForm, setShowSectionForm] = useState(false);
    const [showAssignForm, setShowAssignForm] = useState(false);

    // Section Form
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [section, setSection] = useState('');
    const [room, setRoom] = useState('');
    const [selectedFacultyId, setSelectedFacultyId] = useState('');

    // Assign Form
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const [selectedCourseId, setSelectedCourseId] = useState('');

    useEffect(() => {
        loadInitialData();
    }, []);

    async function loadInitialData() {
        setLoading(true);
        try {
            const [coursesRes, studentsRes, facultyRes] = await Promise.all([
                courseAPI.getAll(0, 100),
                courseAPI.getUsersByRole('STUDENT'),
                courseAPI.getUsersByRole('FACULTY')
            ]);
            setCourses(coursesRes.data.content);
            setStudents(studentsRes.data);
            setFaculty(facultyRes.data);
        } catch (err) {
            console.error(err);
            setMessage({ type: 'error', text: 'Failed to load data: ' + (err.message || 'System error') });
        } finally {
            setLoading(false);
        }
    }

    async function handleCreateSection(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await courseAPI.create({ name, code, section, room, facultyId: selectedFacultyId });
            setMessage({ type: 'success', text: 'Section created and faculty assigned!' });
            setShowSectionForm(false);
            loadInitialData();
        } catch (err) {
            setMessage({ type: 'error', text: err.message || 'Failed to create section' });
        } finally {
            setLoading(false);
        }
    }

    async function handleAssignStudent(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await courseAPI.assignStudent(selectedStudentId, selectedCourseId);
            setMessage({ type: 'success', text: 'Student assigned to section successfully!' });
            setShowAssignForm(false);
        } catch (err) {
            setMessage({ type: 'error', text: err.message || 'Failed to assign student' });
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="content-section active">
            <div className="section-header">
                <h2 className="section-title">Institutional Resource Management</h2>
                <div className="btn-group">
                    <button className="btn btn-primary" onClick={() => setShowSectionForm(!showSectionForm)}>Create Section</button>
                    <button className="btn btn-secondary" onClick={() => setShowAssignForm(!showAssignForm)}>Assign Student</button>
                </div>
            </div>

            {message && <div className={`message message-${message.type}`}>{message.text}</div>}

            {showSectionForm && (
                <div className="info-card">
                    <h3>Create New Course Section</h3>
                    <form onSubmit={handleCreateSection}>
                        <div className="form-group row">
                            <div className="col"><label>Name</label><input type="text" className="form-control" required value={name} onChange={e => setName(e.target.value)} /></div>
                            <div className="col"><label>Code</label><input type="text" className="form-control" required value={code} onChange={e => setCode(e.target.value)} /></div>
                        </div>
                        <div className="form-group row">
                            <div className="col"><label>Section</label><input type="text" className="form-control" required value={section} onChange={e => setSection(e.target.value)} /></div>
                            <div className="col"><label>Room</label><input type="text" className="form-control" required value={room} onChange={e => setRoom(e.target.value)} /></div>
                        </div>
                        <div className="form-group">
                            <label>Assign Faculty</label>
                            <select className="form-control" required value={selectedFacultyId} onChange={e => setSelectedFacultyId(e.target.value)}>
                                <option value="">-- Select Faculty --</option>
                                {(faculty || []).map(f => <option key={f.id} value={f.id}>{f.fullName} ({f.username})</option>)}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">Create & Assign Faculty</button>
                    </form>
                </div>
            )}

            {showAssignForm && (
                <div className="info-card">
                    <h3>Assign Student to Section</h3>
                    <form onSubmit={handleAssignStudent}>
                        <div className="form-group">
                            <label>Select Student</label>
                            <select className="form-control" required value={selectedStudentId} onChange={e => setSelectedStudentId(e.target.value)}>
                                <option value="">-- Select Student --</option>
                                {(students || []).map(s => <option key={s.id} value={s.id}>{s.fullName} ({s.username})</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Select Section/Course</label>
                            <select className="form-control" required value={selectedCourseId} onChange={e => setSelectedCourseId(e.target.value)}>
                                <option value="">-- Select Section --</option>
                                {courses.map(c => <option key={c.id} value={c.id}>{c.name} - Section {c.section} ({c.code})</option>)}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-secondary">Enroll Student</button>
                    </form>
                </div>
            )}

            <div className="info-card">
                <h3>Institutional Sections Overview</h3>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Section</th>
                            <th>Faculty</th>
                            <th>Room</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(c => (
                            <tr key={c.id}>
                                <td>{c.code}</td>
                                <td>{c.section}</td>
                                <td>{c.facultyName}</td>
                                <td>{c.room}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
