import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { studentAPI } from '../services/api';

const StudentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [form, setForm] = useState({
        firstName: '', lastName: '', email: '', mobile: '', department: '', semester: 1, photoUrl: ''
    });
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            studentAPI.getById(id).then((res) => {
                const s = res.data;
                setForm({
                    firstName: s.firstName, lastName: s.lastName, email: s.email,
                    mobile: s.mobile || '', department: s.department || '', semester: s.semester || 1, photoUrl: s.photoUrl || ''
                });
            }).catch(() => navigate('/admin/students'));
        }
    }, [id, isEdit, navigate]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isEdit) {
                await studentAPI.update(id, form);
            } else {
                await studentAPI.create(form);
            }
            navigate('/admin/students');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to save student');
        }
    };

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body p-4">
                            <h3 className="mb-4">{isEdit ? 'Edit Student' : 'Add Student'}</h3>
                            {error && <div className="alert alert-danger">{error}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">First Name</label>
                                        <input type="text" className="form-control" name="firstName"
                                            value={form.firstName} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Last Name</label>
                                        <input type="text" className="form-control" name="lastName"
                                            value={form.lastName} onChange={handleChange} required />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input type="email" className="form-control" name="email"
                                        value={form.email} onChange={handleChange} required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Mobile</label>
                                    <input type="text" className="form-control" name="mobile"
                                        value={form.mobile} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Department</label>
                                    <input type="text" className="form-control" name="department"
                                        value={form.department} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Semester</label>
                                    <input type="number" className="form-control" name="semester"
                                        value={form.semester} onChange={handleChange} min="1" max="8" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Photo URL</label>
                                    <input type="text" className="form-control" name="photoUrl"
                                        value={form.photoUrl} onChange={handleChange} placeholder="https://example.com/photo.jpg" />
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-primary">
                                        {isEdit ? 'Update' : 'Create'}
                                    </button>
                                    <button type="button" className="btn btn-secondary"
                                        onClick={() => navigate('/admin/students')}>Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentForm;
