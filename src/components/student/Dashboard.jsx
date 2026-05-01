import React, { useState } from 'react';
import Attendance from './Attendance.jsx';
import Timetable from './Timetable.jsx';
import Grades from './Grades.jsx';
import CourseHandouts from './CourseHandouts.jsx';
import CourseRegistration from './CourseRegistration.jsx';
import Fees from './Fees.jsx';
import Hostel from './Hostel.jsx';
import Transport from './Transport.jsx';
import ClubsAndActivities from './ClubsAndActivities.jsx';
import Achievements from './Achievements.jsx';
import Complaints from './Complaints.jsx';
import AnswerScripts from './AnswerScripts.jsx';
import GroupChat from './GroupChat.jsx';
import Profile from '../common/Profile.jsx';
import ChangePassword from '../common/ChangePassword.jsx';

export default function StudentDashboard({ user, onLogout, setCurrentUser }) {
    const [activeSection, setActiveSection] = useState('dashboard');

    const renderContent = () => {
        switch (activeSection) {
            case 'dashboard':
                return (
                    <div className="content-section active">
                        <h2 className="dashboard-title">Student Dashboard</h2>
                        <div className="widgets">
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-calendar-check"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Attendance</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-graduation-cap"></i></div>
                                <div className="widget-info"><h3>—</h3><p>GPA</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-book"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Courses</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-tasks"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Pending</p></div>
                            </div>
                        </div>
                        <div className="info-card">
                            <h3>Welcome, {user.name}!</h3>
                            <p>You can access all your academic information and services from the navigation menu.</p>
                        </div>
                    </div>
                );
            case 'attendance':
                return <Attendance />;
            case 'timetable':
                return <Timetable />;
            case 'grades':
                return <Grades />;
            case 'course-handouts':
                return <CourseHandouts />;
            case 'course-registration':
                return <CourseRegistration />;
            case 'fees':
                return <Fees />;
            case 'hostel':
                return <Hostel />;
            case 'transport':
                return <Transport />;
            case 'clubs-activities':
                return <ClubsAndActivities />;
            case 'achievements':
                return <Achievements />;
            case 'complaints':
                return <Complaints />;
            case 'answer-scripts':
                return <AnswerScripts />;
            case 'group-chat':
                return <GroupChat />;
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
                    <p>Student Portal</p>
                </div>
               <div className="user-info">
    <div className="user-avatar-initials">
        {user.name?.charAt(0).toUpperCase()}
    </div>
    <div className="user-name">{user.name}</div>
    <div className="user-role">{user.role}</div>
    <div className="user-username">{user.username}</div>
</div>

                <div className="menu">
                    <div className={`menu-item ${activeSection === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveSection('dashboard')}>
                        <i className="fas fa-home"></i> Dashboard
                    </div>
                    <div className={`menu-item ${activeSection === 'attendance' ? 'active' : ''}`} onClick={() => setActiveSection('attendance')}>
                        <i className="fas fa-calendar-check"></i> Attendance
                    </div>
                    <div className={`menu-item ${activeSection === 'timetable' ? 'active' : ''}`} onClick={() => setActiveSection('timetable')}>
                        <i className="fas fa-calendar-alt"></i> Timetable
                    </div>
                    <div className={`menu-item ${activeSection === 'grades' ? 'active' : ''}`} onClick={() => setActiveSection('grades')}>
                        <i className="fas fa-graduation-cap"></i> Grades
                    </div>
                    <div className={`menu-item ${activeSection === 'course-handouts' ? 'active' : ''}`} onClick={() => setActiveSection('course-handouts')}>
                        <i className="fas fa-file-alt"></i> Course Handouts
                    </div>
                    <div className={`menu-item ${activeSection === 'course-registration' ? 'active' : ''}`} onClick={() => setActiveSection('course-registration')}>
                        <i className="fas fa-clipboard-list"></i> Course Registration
                    </div>
                    <div className={`menu-item ${activeSection === 'fees' ? 'active' : ''}`} onClick={() => setActiveSection('fees')}>
                        <i className="fas fa-money-bill-wave"></i> Fees
                    </div>
                    <div className={`menu-item ${activeSection === 'hostel' ? 'active' : ''}`} onClick={() => setActiveSection('hostel')}>
                        <i className="fas fa-bed"></i> Hostel
                    </div>
                    <div className={`menu-item ${activeSection === 'transport' ? 'active' : ''}`} onClick={() => setActiveSection('transport')}>
                        <i className="fas fa-bus"></i> Transport
                    </div>
                    <div className={`menu-item ${activeSection === 'clubs-activities' ? 'active' : ''}`} onClick={() => setActiveSection('clubs-activities')}>
                        <i className="fas fa-users"></i> Clubs & Activities
                    </div>
                    <div className={`menu-item ${activeSection === 'achievements' ? 'active' : ''}`} onClick={() => setActiveSection('achievements')}>
                        <i className="fas fa-trophy"></i> Achievements
                    </div>
                    <div className={`menu-item ${activeSection === 'complaints' ? 'active' : ''}`} onClick={() => setActiveSection('complaints')}>
                        <i className="fas fa-exclamation-circle"></i> Complaints
                    </div>
                    <div className={`menu-item ${activeSection === 'answer-scripts' ? 'active' : ''}`} onClick={() => setActiveSection('answer-scripts')}>
                        <i className="fas fa-file-pdf"></i> Answer Scripts
                    </div>
                    <div className={`menu-item ${activeSection === 'group-chat' ? 'active' : ''}`} onClick={() => setActiveSection('group-chat')}>
                        <i className="fas fa-comments"></i> Group Chat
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
