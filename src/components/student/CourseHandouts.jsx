import React, { useEffect, useState } from 'react';
import { courseAPI, materialAPI } from '../../services/api.js';

export default function CourseHandouts() {
    const [enrollments, setEnrollments] = useState([]);
    const [materials, setMaterials] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            const enrollRes = await courseAPI.getEnrollments();
            const enrollList = enrollRes.data || [];
            setEnrollments(Array.isArray(enrollList) ? enrollList : []);

            const matMap = {};
            for (const e of enrollList) {
                try {
                    const matRes = await materialAPI.getByCourse(e.courseId);
                    matMap[e.courseId] = matRes.data || [];
                } catch { matMap[e.courseId] = []; }
            }
            setMaterials(matMap);
        } catch {
            setEnrollments([]);
        } finally {
            setLoading(false);
        }
    }

    async function handleDownload(materialId, fileName) {
        try {
            const blob = await materialAPI.download(materialId);
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            window.URL.revokeObjectURL(url);
        } catch {
            alert('Download failed');
        }
    }

    return (
        <div className="content-section active" id="course-handouts">
            <h2 className="section-title">Course Handouts</h2>
            {loading ? (
                <p style={{ padding: 20 }}>Loading course materials...</p>
            ) : enrollments.length === 0 ? (
                <p style={{ padding: 20 }}>Enroll in courses to see handouts.</p>
            ) : (
                enrollments.map(e => (
                    <div className="course-card" key={e.courseId}>
                        <h4>{e.courseName} ({e.courseCode})</h4>
                        {(materials[e.courseId] || []).length === 0 ? (
                            <p>No materials uploaded yet.</p>
                        ) : (
                            (materials[e.courseId]).map(m => (
                                <div key={m.id} style={{ marginTop: 10 }}>
                                    <strong>{m.fileName}</strong>
                                    <span style={{ marginLeft: 10, fontSize: '0.85em', color: '#888' }}>
                                        by {m.uploadedByName}
                                    </span>
                                    <button
                                        className="btn btn-primary"
                                        style={{ marginLeft: 10 }}
                                        onClick={() => handleDownload(m.id, m.fileName)}
                                    >
                                        <i className="fas fa-download"></i> Download
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
