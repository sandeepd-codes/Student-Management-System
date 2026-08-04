import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import StudentDashboard from './pages/StudentDashboard';
import StudentList from './pages/StudentList';
import StudentForm from './pages/StudentForm';
import CourseList from './pages/CourseList';
import AttendancePage from './pages/AttendancePage';
import MarksPage from './pages/MarksPage';
import StudentProfile from './pages/StudentProfile';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Navbar />
                <div className="py-3">
                    <Routes>
                        {/* Public */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/unauthorized" element={<Unauthorized />} />
                        <Route path="/" element={<Navigate to="/login" replace />} />

                        {/* Admin */}
                        <Route path="/admin/dashboard" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
                        <Route path="/admin/students" element={<ProtectedRoute roles={['ADMIN']}><StudentList /></ProtectedRoute>} />
                        <Route path="/admin/students/new" element={<ProtectedRoute roles={['ADMIN']}><StudentForm /></ProtectedRoute>} />
                        <Route path="/admin/students/:id/edit" element={<ProtectedRoute roles={['ADMIN']}><StudentForm /></ProtectedRoute>} />
                        <Route path="/admin/courses" element={<ProtectedRoute roles={['ADMIN']}><CourseList /></ProtectedRoute>} />

                        {/* Faculty */}
                        <Route path="/faculty/dashboard" element={<ProtectedRoute roles={['FACULTY']}><FacultyDashboard /></ProtectedRoute>} />
                        <Route path="/faculty/students" element={<ProtectedRoute roles={['FACULTY']}><StudentList /></ProtectedRoute>} />
                        <Route path="/faculty/attendance" element={<ProtectedRoute roles={['FACULTY']}><AttendancePage /></ProtectedRoute>} />
                        <Route path="/faculty/marks" element={<ProtectedRoute roles={['FACULTY']}><MarksPage /></ProtectedRoute>} />

                        {/* Student */}
                        <Route path="/student/dashboard" element={<ProtectedRoute roles={['STUDENT']}><StudentDashboard /></ProtectedRoute>} />
                        <Route path="/student/profile" element={<ProtectedRoute roles={['STUDENT']}><StudentProfile /></ProtectedRoute>} />
                        <Route path="/student/attendance" element={<ProtectedRoute roles={['STUDENT']}><AttendancePage /></ProtectedRoute>} />
                        <Route path="/student/marks" element={<ProtectedRoute roles={['STUDENT']}><MarksPage /></ProtectedRoute>} />

                        {/* 404 */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
