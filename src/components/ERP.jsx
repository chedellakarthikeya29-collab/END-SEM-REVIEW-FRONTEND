import StudentDashboard from "./student/Dashboard.jsx";
import FacultyDashboard from "./faculty/FacultyDashboard.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import AdministratorDashboard from "./administrator/AdministratorDashboard.jsx";

export default function ERP({ currentUser, onLogout, setCurrentUser }) {
    const role = currentUser.type;

    if (role === "student") {
        return <StudentDashboard user={currentUser} onLogout={onLogout} setCurrentUser={setCurrentUser} />;
    }

    if (role === "faculty") {
        return <FacultyDashboard user={currentUser} onLogout={onLogout} setCurrentUser={setCurrentUser} />;
    }

    if (role === "admin") {
        return <AdminDashboard user={currentUser} onLogout={onLogout} setCurrentUser={setCurrentUser} />;
    }

    if (role === "administrator") {
        return <AdministratorDashboard user={currentUser} onLogout={onLogout} setCurrentUser={setCurrentUser} />;
    }

    return <div>No dashboard available for this role.</div>;
}