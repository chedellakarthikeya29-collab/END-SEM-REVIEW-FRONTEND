import React, { useEffect, useState } from 'react';
import { courseAPI, materialAPI } from '../../services/api.js';

export default function FacultyCourseHandouts() {
    const [courses, setCourses] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [msg, setMsg] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            const res = await courseAPI.getAll(0, 50);
            const data = res.data?.content || res.data || [];
            setCourses(Array.isArray(data) ? data : []);

            // Load all materials
            const allMats = [];
            for (const c of data) {
                try {
                    const matRes = await materialAPI.getByCourse(c.id);
                    const mats = matRes.data || [];
                    allMats.push(...mats.map(m => ({ ...m, courseName: c.name })));
                } catch { /* skip */ }
            }
            setMaterials(allMats);
        } catch {
            setCourses([]);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const fileInput = e.target.querySelector('#handout-file');
        const file = fileInput.files[0];
        if (!file || !selectedCourse) {
            setMsg({ type: 'error', text: 'Please select a course and file' });
            setTimeout(() => setMsg(null), 3000);
            return;
        }
        setSubmitting(true);
        try {
            await materialAPI.upload(parseInt(selectedCourse), file);
            setMsg({ type: 'success', text: 'Course material uploaded successfully!' });
            e.target.reset();
            setSelectedCourse('');
            loadData();
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Upload failed' });
        } finally {
            setSubmitting(false);
            setTimeout(() => setMsg(null), 3000);
        }
    }

    async function handleDelete(materialId) {
        if (!confirm('Are you sure you want to delete this material?')) return;
        try {
            await materialAPI.delete(materialId);
            setMsg({ type: 'success', text: 'Material deleted' });
            loadData();
        } catch (err) {
            setMsg({ type: 'error', text: err.message || 'Delete failed' });
        }
        setTimeout(() => setMsg(null), 3000);
    }

    return (
        <div className="content-section active" id="faculty-course-handouts">
            <h2 className="section-title">Course Handouts Management</h2>
            {msg && <div className={`message message-${msg.type}`}>{msg.text}</div>}
            <div className="info-card">
                <h3>Upload Course Materials</h3>
                <form id="handout-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="handout-course">Select Course</label>
                        <select
                            id="handout-course"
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
                        <label htmlFor="handout-file">Upload File</label>
                        <input type="file" id="handout-file" className="form-control" required />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? 'Uploading...' : 'Upload Material'}
                    </button>
                </form>

                <h3 style={{ marginTop: 30 }}>Uploaded Materials</h3>
                {materials.length === 0 ? (
                    <p>No materials uploaded yet.</p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Course</th>
                                <th>File Name</th>
                                <th>Uploaded By</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {materials.map(m => (
                                <tr key={m.id}>
                                    <td>{m.courseName}</td>
                                    <td>{m.fileName}</td>
                                    <td>{m.uploadedByName}</td>
                                    <td>
                                        <button className="btn btn-danger" onClick={() => handleDelete(m.id)}>
                                            Delete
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
