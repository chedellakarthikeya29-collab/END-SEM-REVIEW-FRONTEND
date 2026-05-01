import React, { useState } from 'react';
import Profile from '../common/Profile.jsx';
import ChangePassword from '../common/ChangePassword.jsx';
import AdministratorSectionManagement from './AdministratorSectionManagement.jsx';

export default function AdministratorDashboard({ user, onLogout }) {
    const [activeSection, setActiveSection] = useState('dashboard');

    const renderContent = () => {
        switch (activeSection) {
            case 'dashboard':
                return (
                    <div className="content-section active">
                        <h2 className="dashboard-title">Institutional Dashboard</h2>
                        <div className="widgets">
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-university"></i></div>
                                <div className="widget-info"><h3>5,240</h3><p>Total Students</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-chalkboard-teacher"></i></div>
                                <div className="widget-info"><h3>320</h3><p>Total Faculty</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-money-bill-wave"></i></div>
                                <div className="widget-info"><h3>85%</h3><p>Fee Collection Status</p></div>
                            </div>
                        </div>
                        <div className="info-card">
                            <h3>Welcome, Institutional Administrator!</h3>
                            <p>Here you can oversee overall operations and generate detailed reports.</p>
                        </div>
                    </div>
                );
            case 'section-management':
                return <AdministratorSectionManagement />;
            case 'reports':
                return (
                    <div className="content-section active">
                        <h2>Institutional Reports</h2>
                        <div className="info-card">
                            <p>Generate analytical reports for institutional performance.</p>
                            <button className="btn btn-sm btn-primary">Attendance Report (PDF)</button>
                            <button className="btn btn-sm btn-primary">Grade Distribution (PDF)</button>
                            <button className="btn btn-sm btn-primary">Fee Overdue Report (PDF)</button>
                        </div>
                    </div>
                );
            case 'resources':
                return (
                    <div className="content-section active">
                        <h2>Resource Management</h2>
                        <div className="info-card">
                            <p>Manage hostel, transport, and classroom resources.</p>
                            <ul>
                                <li><strong>Hostel A:</strong> 80% Occupancy (160/200)</li>
                                <li><strong>Hostel B:</strong> 95% Occupancy (190/200)</li>
                                <li><strong>Bus Route 1:</strong> Full</li>
                            </ul>
                        </div>
                    </div>
                );
            case 'profile':
                return <Profile currentUser={user} />;
            case 'change-password':
                return <ChangePassword currentUser={user} />;
            default:
                return <h2>Section not found</h2>;
        }
    };

    return (
        <div className="app-container">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Edu<span>Manage</span></h2>
                    <p>Institutional Portal</p>
                </div>
                <div className="user-info">
                    <div className="user-avatar initials">AD</div>
                    <div className="user-name">{user.name}</div>
                    <div className="user-role">CHIEF ADMIN</div>
                </div>
                <div className="menu">
                    <div className={`menu-item ${activeSection === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveSection('dashboard')}>
                        <i className="fas fa-chart-line"></i> Performance Dashboard
                    </div>
                    <div className={`menu-item ${activeSection === 'section-management' ? 'active' : ''}`} onClick={() => setActiveSection('section-management')}>
                        <i className="fas fa-layer-group"></i> Manage Sections
                    </div>
                    <div className={`menu-item ${activeSection === 'reports' ? 'active' : ''}`} onClick={() => setActiveSection('reports')}>
                        <i className="fas fa-file-alt"></i> Institutional Reports
                    </div>
                    <div className={`menu-item ${activeSection === 'resources' ? 'active' : ''}`} onClick={() => setActiveSection('resources')}>
                        <i className="fas fa-building"></i> Resource Oversight
                    </div>
                    <div className={`menu-item ${activeSection === 'profile' ? 'active' : ''}`} onClick={() => setActiveSection('profile')}>
                        <i className="fas fa-user-tie"></i> Profile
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
                        <input type="text" placeholder="Institutional Search..." />
                    </div>
                </div>
                {renderContent()}
            </div>
        </div>
    );
}
