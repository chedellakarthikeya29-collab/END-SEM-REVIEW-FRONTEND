import React, { useState } from 'react';
import StudentAttendance from './StudentAttendance.jsx';
import FacultyAttendance from './FacultyAttendance.jsx';
import GradeManagement from './GradeManagement.jsx';
import FacultyTimetable from './FacultyTimetable.jsx';
import FacultyCourseHandouts from './FacultyCourseHandouts.jsx';
import FacultyFeedback from './FacultyFeedback.jsx';
import Profile from '../common/Profile.jsx';
import ChangePassword from '../common/ChangePassword.jsx';

import FacultyCourseManagement from './FacultyCourseManagement.jsx';

export default function FacultyDashboard({ user, onLogout, setCurrentUser }) {
    const [activeSection, setActiveSection] = useState('dashboard');

    const renderContent = () => {
        switch (activeSection) {
            case 'dashboard':
                return (
                    <div className="content-section active">
                        <h2 className="dashboard-title">Faculty Dashboard</h2>
                        <div className="widgets">
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-book"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Courses Teaching</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-user-graduate"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Total Students</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-calendar-check"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Faculty Attendance</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-tasks"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Pending Evaluations</p></div>
                            </div>
                        </div>
                        <div className="info-card">
                            <h3>Welcome, {user.name}!</h3>
                            <p>You can manage student attendance, grades, and course materials from the navigation menu.</p>
                        </div>
                    </div>
                );
            case 'course-management':
                return <FacultyCourseManagement />;
            case 'student-attendance':
                return <StudentAttendance />;
            case 'faculty-attendance':
                return <FacultyAttendance />;
            case 'grade-management':
                return <GradeManagement />;
            case 'faculty-timetable':
                return <FacultyTimetable />;
            case 'faculty-course-handouts':
                return <FacultyCourseHandouts />;
            case 'faculty-feedback':
                return <FacultyFeedback />;
            case 'profile':
                return <Profile currentUser={user} />;
            case 'change-password':
                return <ChangePassword currentUser={user} />;
            default:
                return <div className="content-section active"><h2>Section not found</h2></div>;
        }
    };

    return (
        <div className="app-container">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Edu<span>Manage</span></h2>
                    <p>Faculty Portal</p>
                </div>
                <div className="user-info">
    <div className="user-avatar initials">
        {user.name?.charAt(0).toUpperCase()}
    </div>
    <div className="user-name">{user.name}</div>
    <div className="user-role">{user.role}</div>
    <div className="user-username">{user.username}</div>
</div>

                <div className="menu">
                    <div className={`menu-item ${activeSection === 'course-management' ? 'active' : ''}`} onClick={() => setActiveSection('course-management')}>
                        <i className="fas fa-tasks"></i> Manage Courses
                    </div>
                    <div className={`menu-item ${activeSection === 'student-attendance' ? 'active' : ''}`} onClick={() => setActiveSection('student-attendance')}>
                        <i className="fas fa-user-check"></i> Student Attendance
                    </div>
                    <div className={`menu-item ${activeSection === 'faculty-attendance' ? 'active' : ''}`} onClick={() => setActiveSection('faculty-attendance')}>
                        <i className="fas fa-calendar-check"></i> Faculty Attendance
                    </div>
                    <div className={`menu-item ${activeSection === 'grade-management' ? 'active' : ''}`} onClick={() => setActiveSection('grade-management')}>
                        <i className="fas fa-graduation-cap"></i> Grade Management
                    </div>
                    <div className={`menu-item ${activeSection === 'faculty-timetable' ? 'active' : ''}`} onClick={() => setActiveSection('faculty-timetable')}>
                        <i className="fas fa-calendar-alt"></i> Timetable
                    </div>
                    <div className={`menu-item ${activeSection === 'faculty-course-handouts' ? 'active' : ''}`} onClick={() => setActiveSection('faculty-course-handouts')}>
                        <i className="fas fa-file-upload"></i> Upload Materials
                    </div>
                    <div className={`menu-item ${activeSection === 'faculty-feedback' ? 'active' : ''}`} onClick={() => setActiveSection('faculty-feedback')}>
                        <i className="fas fa-comment-dots"></i> Feedback
                    </div>
                    <div className={`menu-item ${activeSection === 'profile' ? 'active' : ''}`} onClick={() => setActiveSection('profile')}>
                        <i className="fas fa-user"></i> Profile
                    </div>
                    <div className={`menu-item ${activeSection === 'change-password' ? 'active' : ''}`} onClick={() => setActiveSection('change-password')}>
                        <i className="fas fa-key"></i> Change Password
                    </div>
                    <div className="menu-item" onClick={onLogout}>
                        <i className="fas fa-sign-out-alt"></i> Logout
                    </div>
                </div>
            </div>
            <div className="main-content">
                <div className="header">
                    <div className="search-bar">
                        <i className="fas fa-search"></i>
                        <input type="text" placeholder="Search..." />
                    </div>
                    <div className="header-actions">
                        <div className="notification-btn">
                            <i className="fas fa-bell"></i>
                            <span className="badge">3</span>
                        </div>
                        <div className="messages-btn">
                            <i className="fas fa-envelope"></i>
                            <span className="badge">2</span>
                        </div>
                    </div>
                </div>
                {renderContent()}
            </div>
        </div>
    );
}
