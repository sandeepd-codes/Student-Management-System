import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">SMS</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="nav">
                    <ul className="navbar-nav me-auto">
                        {user.role === 'ADMIN' && (
                            <>
                                <li className="nav-item"><Link className="nav-link" to="/admin/dashboard">Dashboard</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/admin/students">Students</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/admin/courses">Courses</Link></li>
                            </>
                        )}
                        {user.role === 'FACULTY' && (
                            <>
                                <li className="nav-item"><Link className="nav-link" to="/faculty/dashboard">Dashboard</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/faculty/students">Students</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/faculty/attendance">Attendance</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/faculty/marks">Marks</Link></li>
                            </>
                        )}
                        {user.role === 'STUDENT' && (
                            <>
                                <li className="nav-item"><Link className="nav-link" to="/student/dashboard">Dashboard</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/student/profile">Profile</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/student/attendance">Attendance</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/student/marks">Marks</Link></li>
                            </>
                        )}
                    </ul>
                    <span className="text-white me-3">
                        {user.username} <span className="badge bg-light text-dark">{user.role}</span>
                    </span>
                    <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
