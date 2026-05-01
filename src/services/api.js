const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8085/api';

function getToken() {
    const user = localStorage.getItem('eduManageCurrentUser');
    if (user) {
        try {
            return JSON.parse(user).token;
        } catch { return null; }
    }
    return null;
}

function authHeaders() {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(method, path, body, isFormData = false) {
    const headers = { ...authHeaders() };
    if (!isFormData) headers['Content-Type'] = 'application/json';

    const config = { method, headers };
    if (body) {
        config.body = isFormData ? body : JSON.stringify(body);
    }

    const res = await fetch(`${BASE_URL}${path}`, config);

    if (res.status === 401) {
        localStorage.removeItem('eduManageCurrentUser');
        window.location.reload();
        throw new Error('Session expired');
    }

    // For file downloads
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('application/octet-stream')) {
        return res.blob();
    }

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || 'Request failed');
    }
    return data;
}

// ========================
// Auth APIs
// ========================
export const authAPI = {
    register: (payload) => request('POST', '/auth/register', payload),
    login: (payload) => request('POST', '/auth/login', payload),
};

// ========================
// Course APIs
// ========================
export const courseAPI = {
    getAll: (page = 0, size = 20) => request('GET', `/courses?page=${page}&size=${size}`),
    getById: (id) => request('GET', `/courses/${id}`),
    create: (payload) => request('POST', '/courses', payload),
    enroll: (courseId) => request('POST', '/courses/enroll', { courseId }),
    unenroll: (courseId) => request('DELETE', `/courses/unenroll/${courseId}`),
    getEnrollments: () => request('GET', '/courses/enrollments'),
    assignStudent: (studentId, courseId) => request('POST', `/courses/assign-student?studentId=${studentId}&courseId=${courseId}`),
    removeEnrollment: (studentId, courseId) => request('DELETE', `/courses/remove-enrollment?studentId=${studentId}&courseId=${courseId}`),
    getUsersByRole: (role) => request('GET', `/courses/users-by-role?role=${role}`),
    getEnrolledStudents: (id) => request('GET', `/courses/${id}/students`),
};

// ========================
// Attendance APIs
// ========================
export const attendanceAPI = {
    markBulk: (payload) => request('POST', '/faculty/attendance', payload),
    getStudent: (courseId, page = 0, size = 20) => {
        const q = courseId ? `&courseId=${courseId}` : '';
        return request('GET', `/student/attendance?page=${page}&size=${size}${q}`);
    },
};

// ========================
// Grade APIs
// ========================
export const gradeAPI = {
    assign: (payload) => request('POST', '/faculty/grades', payload),
    getStudent: (page = 0, size = 20) => request('GET', `/student/grades?page=${page}&size=${size}`),
};

// ========================
// Course Material / Handout APIs
// ========================
export const materialAPI = {
    upload: (courseId, file) => {
        const fd = new FormData();
        fd.append('courseId', courseId);
        fd.append('file', file);
        return request('POST', '/faculty/handouts', fd, true);
    },
    download: (id) => request('GET', `/files/download/${id}`),
    delete: (id) => request('DELETE', `/faculty/handouts/${id}`),
    getByCourse: (courseId) => request('GET', `/files/course/${courseId}`),
};

// ========================
// Fee APIs
// ========================
export const feeAPI = {
    getStudent: (page = 0, size = 20) => request('GET', `/student/fees?page=${page}&size=${size}`),
    getReceipt: (id) => request('GET', `/fees/receipt/${id}`),
};

// ========================
// Complaint APIs
// ========================
export const complaintAPI = {
    create: (payload) => request('POST', '/complaints', payload),
    getAll: (page = 0, size = 20) => request('GET', `/complaints?page=${page}&size=${size}`),
};

// ========================
// Chat APIs
// ========================
export const chatAPI = {
    getMessages: (groupName) => request('GET', `/chat/messages/${encodeURIComponent(groupName)}`),
};

// ========================
// Facility APIs
// ========================
export const facilityAPI = {
    getHostel: () => request('GET', '/student/facilities/hostel'),
    getTransport: () => request('GET', '/student/facilities/transport'),
};

// ========================
// Password Change API
// ========================
export const userAPI = {
    changePassword: (payload) => request('POST', '/auth/change-password', payload),
};
