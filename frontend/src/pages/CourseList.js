import React, { useEffect, useState } from 'react';
import { courseAPI } from '../services/api';

const CourseList = () => {
    const [courses, setCourses] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editCourse, setEditCourse] = useState(null);
    const [form, setForm] = useState({ courseName: '', duration: '', fees: '' });

    useEffect(() => { loadCourses(); }, []);

    const loadCourses = async () => {
        try {
            const res = await courseAPI.getAll();
            setCourses(res.data);
        } catch (err) {
            console.error('Failed to load courses', err);
        }
    };

    const openAddModal = () => {
        setEditCourse(null);
        setForm({ courseName: '', duration: '', fees: '' });
        setShowModal(true);
    };

    const openEditModal = (c) => {
        setEditCourse(c);
        setForm({ courseName: c.courseName, duration: c.duration || '', fees: c.fees || '' });
        setShowModal(true);
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editCourse) {
                await courseAPI.update(editCourse.id, form);
            } else {
                await courseAPI.create(form);
            }
            setShowModal(false);
            loadCourses();
        } catch (err) {
            alert('Failed to save course');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this course?')) return;
        try {
            await courseAPI.delete(id);
            loadCourses();
        } catch (err) {
            alert('Failed to delete course');
        }
    };

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Courses</h2>
                <button className="btn btn-primary" onClick={openAddModal}>Add Course</button>
            </div>
            <div className="card shadow-sm">
                <div className="table-responsive">
                    <table className="table table-striped mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Course Name</th>
                                <th>Duration</th>
                                <th>Fees</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.length === 0 && (
                                <tr><td colSpan="5" className="text-center py-3">No courses found</td></tr>
                            )}
                            {courses.map((c, i) => (
                                <tr key={c.id}>
                                    <td>{i + 1}</td>
                                    <td>{c.courseName}</td>
                                    <td>{c.duration || '-'}</td>
                                    <td>{c.fees != null ? `$${c.fees}` : '-'}</td>
                                    <td>
                                        <button className="btn btn-sm btn-warning me-1" onClick={() => openEditModal(c)}>Edit</button>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{editCourse ? 'Edit Course' : 'Add Course'}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">Course Name</label>
                                        <input type="text" className="form-control" name="courseName"
                                            value={form.courseName} onChange={handleChange} required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Duration</label>
                                        <input type="text" className="form-control" name="duration"
                                            value={form.duration} onChange={handleChange} placeholder="e.g. 3 months" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Fees</label>
                                        <input type="number" step="0.01" className="form-control" name="fees"
                                            value={form.fees} onChange={handleChange} />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editCourse ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseList;
