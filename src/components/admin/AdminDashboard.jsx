import React, { useState } from 'react';
import Profile from '../common/Profile.jsx';
import ChangePassword from '../common/ChangePassword.jsx';

export default function AdminDashboard({ user, onLogout }) {
    const [activeSection, setActiveSection] = useState('dashboard');

    const renderContent = () => {
        switch (activeSection) {
            case 'dashboard':
                return (
                    <div className="content-section active">
                        <h2 className="dashboard-title">IT Admin Dashboard</h2>
                        <div className="widgets">
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-users-cog"></i></div>
                                <div className="widget-info"><h3>—</h3><p>Active Users</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-server"></i></div>
                                <div className="widget-info"><h3>Stable</h3><p>System Status</p></div>
                            </div>
                            <div className="widget">
                                <div className="widget-icon"><i className="fas fa-shield-alt"></i></div>
                                <div className="widget-info"><h3>On</h3><p>Security Audit</p></div>
                            </div>
                        </div>
                        <div className="info-card">
                            <h3>Welcome, IT Administrator!</h3>
                            <p>Use the sidebar to manage system settings and user roles.</p>
                        </div>
                    </div>
                );
            case 'user-roles':
                return (
                    <div className="content-section active">
                        <h2>Manage User Roles</h2>
                        <div className="info-card">
                            <p>Configure role-based access control and system permissions.</p>
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Role</th>
                                        <th>Permissions</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>STUDENT</td><td>Access academic records, attendance</td><td><button className="btn btn-sm">Edit</button></td></tr>
                                    <tr><td>FACULTY</td><td>Manage students, grading, materials</td><td><button className="btn btn-sm">Edit</button></td></tr>
                                    <tr><td>ADMIN</td><td>IT settings, User roles override</td><td><button className="btn btn-sm">Edit</button></td></tr>
                                    <tr><td>ADMINISTRATOR</td><td>Reports, Resource oversight</td><td><button className="btn btn-sm">Edit</button></td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            case 'erp-settings':
                return (
                    <div className="content-section active">
                        <h2>ERP Settings</h2>
                        <div className="info-card">
                            <div className="form-group">
                                <label>Institution Name</label>
                                <input type="text" className="form-control" defaultValue="EduManage University" />
                            </div>
                            <div className="form-group">
                                <label>Academic Year</label>
                                <select className="form-control">
                                    <option>2026-2027</option>
                                    <option>2025-2026</option>
                                </select>
                            </div>
                            <button className="btn btn-primary">Save Changes</button>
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
                    <p>Admin Portal</p>
                </div>
                <div className="user-info">
                    <div className="user-avatar initials">A</div>
                    <div className="user-name">{user.name}</div>
                    <div className="user-role">SYSTEM ADMIN</div>
                </div>
                <div className="menu">
                    <div className={`menu-item ${activeSection === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveSection('dashboard')}>
                        <i className="fas fa-home"></i> Dashboard
                    </div>
                    <div className={`menu-item ${activeSection === 'user-roles' ? 'active' : ''}`} onClick={() => setActiveSection('user-roles')}>
                        <i className="fas fa-users-cog"></i> User Roles
                    </div>
                    <div className={`menu-item ${activeSection === 'erp-settings' ? 'active' : ''}`} onClick={() => setActiveSection('erp-settings')}>
                        <i className="fas fa-cogs"></i> ERP Settings
                    </div>
                    <div className={`menu-item ${activeSection === 'profile' ? 'active' : ''}`} onClick={() => setActiveSection('profile')}>
                        <i className="fas fa-user"></i> Profile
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
                        <input type="text" placeholder="System Search..." />
                    </div>
                </div>
                {renderContent()}
            </div>
        </div>
    );
}
