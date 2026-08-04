import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { marksAPI, studentAPI } from '../services/api';

const MarksPage = () => {
    const { user } = useAuth();
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState('');
    const [subject, setSubject] = useState('');
    const [marks, setMarks] = useState('');
    const [grade, setGrade] = useState('');
    const [records, setRecords] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const isFaculty = user.role === 'FACULTY';

    useEffect(() => {
        studentAPI.getAll().then((res) => setStudents(res.data)).catch(() => {});
        if (!isFaculty) {
            studentAPI.search(user.username).then((res) => {
                if (res.data.length > 0) {
                    setStudentId(res.data[0].id);
                    loadRecords(res.data[0].id);
                }
            }).catch(() => {});
        }
    }, [user.role, user.username, isFaculty]);

    const loadRecords = async (sid) => {
        try {
            const res = await marksAPI.getByStudent(sid);
            setRecords(res.data);
        } catch (err) {
            setRecords([]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!studentId) return alert('Please select a student');
        try {
            if (editingId) {
                await marksAPI.update(editingId, { subject, marks: parseFloat(marks), grade });
            } else {
                await marksAPI.add({ studentId: parseInt(studentId), subject, marks: parseFloat(marks), grade });
            }
            setSubject(''); setMarks(''); setGrade(''); setEditingId(null);
            loadRecords(studentId);
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to save marks');
        }
    };

    const handleEdit = (r) => {
        setEditingId(r.id);
        setSubject(r.subject);
        setMarks(r.marks);
        setGrade(r.grade || '');
    };

    const handleStudentChange = (sid) => {
        setStudentId(sid);
        setEditingId(null);
        setSubject(''); setMarks(''); setGrade('');
        if (sid) loadRecords(sid);
        else setRecords([]);
    };

    return (
        <div className="container">
            <h2 className="mb-4">Marks</h2>
            {isFaculty && (
                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                        <h5 className="card-title">{editingId ? 'Edit Marks' : 'Add Marks'}</h5>
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-md-3 mb-3">
                                    <label className="form-label">Student</label>
                                    <select className="form-select" value={studentId}
                                        onChange={(e) => handleStudentChange(e.target.value)} required>
                                        <option value="">Select Student</option>
                                        {students.map((s) => (
                                            <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-3 mb-3">
                                    <label className="form-label">Subject</label>
                                    <input type="text" className="form-control" value={subject}
                                        onChange={(e) => setSubject(e.target.value)} required />
                                </div>
                                <div className="col-md-2 mb-3">
                                    <label className="form-label">Marks</label>
                                    <input type="number" className="form-control" value={marks}
                                        onChange={(e) => setMarks(e.target.value)} required min="0" max="100" />
                                </div>
                                <div className="col-md-2 mb-3">
                                    <label className="form-label">Grade</label>
                                    <input type="text" className="form-control" value={grade}
                                        onChange={(e) => setGrade(e.target.value)} placeholder="A+" />
                                </div>
                                <div className="col-md-2 mb-3 d-flex align-items-end">
                                    <button type="submit" className="btn btn-primary w-100">
                                        {editingId ? 'Update' : 'Add'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <div className="card shadow-sm">
                <div className="card-header">
                    <h5 className="mb-0">Marks Records</h5>
                </div>
                <div className="table-responsive">
                    <table className="table table-striped mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Subject</th>
                                <th>Marks</th>
                                <th>Grade</th>
                                {isFaculty && <th>Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {records.length === 0 && (
                                <tr><td colSpan={isFaculty ? 5 : 4} className="text-center py-3">No records found</td></tr>
                            )}
                            {records.map((r, i) => (
                                <tr key={r.id}>
                                    <td>{i + 1}</td>
                                    <td>{r.subject}</td>
                                    <td>{r.marks}</td>
                                    <td>{r.grade || '-'}</td>
                                    {isFaculty && (
                                        <td>
                                            <button className="btn btn-sm btn-warning" onClick={() => handleEdit(r)}>Edit</button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MarksPage;
