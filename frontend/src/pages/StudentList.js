import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { studentAPI } from '../services/api';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const location = useLocation();
    const isFaculty = location.pathname.includes('faculty');

    useEffect(() => { loadStudents(); }, []);

    const loadStudents = async () => {
        try {
            const res = await studentAPI.getAll();
            setStudents(res.data);
        } catch (err) {
            console.error('Failed to load students', err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this student?')) return;
        try {
            await studentAPI.delete(id);
            loadStudents();
        } catch (err) {
            alert('Failed to delete student. It may have linked records.');
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!search.trim()) { loadStudents(); return; }
        try {
            const res = await studentAPI.search(search);
            setStudents(res.data);
        } catch (err) {
            console.error('Search failed', err);
        }
    };

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Students</h2>
                {!isFaculty && <Link to="/admin/students/new" className="btn btn-primary">Add Student</Link>}
            </div>
            <form onSubmit={handleSearch} className="mb-3">
                <div className="input-group">
                    <input type="text" className="form-control" placeholder="Search by name, email, or mobile..."
                        value={search} onChange={(e) => setSearch(e.target.value)} />
                    <button className="btn btn-outline-secondary" type="submit">Search</button>
                </div>
            </form>
            <div className="card shadow-sm">
                <div className="table-responsive">
                    <table className="table table-striped mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Department</th>
                                <th>Semester</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.length === 0 && (
                                <tr><td colSpan="7" className="text-center py-3">No students found</td></tr>
                            )}
                            {students.map((s, i) => (
                                <tr key={s.id}>
                                    <td>{i + 1}</td>
                                    <td>{s.firstName} {s.lastName}</td>
                                    <td>{s.email}</td>
                                    <td>{s.mobile || '-'}</td>
                                    <td>{s.department || '-'}</td>
                                    <td>{s.semester || '-'}</td>
                                    <td>
                                        <Link to={isFaculty ? '#' : `/admin/students/${s.id}/edit`}
                                            className={`btn btn-sm btn-warning me-1 ${isFaculty ? 'disabled' : ''}`}>
                                            Edit
                                        </Link>
                                        {!isFaculty && (
                                            <button className="btn btn-sm btn-danger" onClick={() => handleDelete(s.id)}>
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentList;
