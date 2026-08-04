import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { attendanceAPI, studentAPI } from '../services/api';

const AttendancePage = () => {
    const { user } = useAuth();
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [status, setStatus] = useState('PRESENT');
    const [records, setRecords] = useState([]);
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
            const res = await attendanceAPI.getByStudent(sid);
            setRecords(res.data);
        } catch (err) {
            setRecords([]);
        }
    };

    const handleMarkAttendance = async (e) => {
        e.preventDefault();
        if (!studentId) return alert('Please select a student');
        try {
            await attendanceAPI.mark({ studentId: parseInt(studentId), date, status });
            alert('Attendance marked successfully');
            loadRecords(studentId);
        } catch (err) {
            alert(err.response?.data?.error || 'Failed to mark attendance');
        }
    };

    const handleStudentChange = (sid) => {
        setStudentId(sid);
        if (sid) loadRecords(sid);
        else setRecords([]);
    };

    return (
        <div className="container">
            <h2 className="mb-4">Attendance</h2>
            {isFaculty && (
                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                        <h5 className="card-title">Mark Attendance</h5>
                        <form onSubmit={handleMarkAttendance}>
                            <div className="row">
                                <div className="col-md-4 mb-3">
                                    <label className="form-label">Student</label>
                                    <select className="form-select" value={studentId}
                                        onChange={(e) => handleStudentChange(e.target.value)} required>
                                        <option value="">Select Student</option>
                                        {students.map((s) => (
                                            <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.email})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-3 mb-3">
                                    <label className="form-label">Date</label>
                                    <input type="date" className="form-control" value={date}
                                        onChange={(e) => setDate(e.target.value)} required />
                                </div>
                                <div className="col-md-3 mb-3">
                                    <label className="form-label">Status</label>
                                    <select className="form-select" value={status}
                                        onChange={(e) => setStatus(e.target.value)}>
                                        <option value="PRESENT">Present</option>
                                        <option value="ABSENT">Absent</option>
                                        <option value="LEAVE">Leave</option>
                                    </select>
                                </div>
                                <div className="col-md-2 mb-3 d-flex align-items-end">
                                    <button type="submit" className="btn btn-primary w-100">Mark</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <div className="card shadow-sm">
                <div className="card-header">
                    <h5 className="mb-0">Attendance Records</h5>
                </div>
                <div className="table-responsive">
                    <table className="table table-striped mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>#</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Recorded At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.length === 0 && (
                                <tr><td colSpan="4" className="text-center py-3">No records found</td></tr>
                            )}
                            {records.map((r, i) => (
                                <tr key={r.id}>
                                    <td>{i + 1}</td>
                                    <td>{r.date}</td>
                                    <td>
                                        <span className={`badge ${r.status === 'PRESENT' ? 'bg-success' : r.status === 'LEAVE' ? 'bg-warning' : 'bg-danger'}`}>
                                            {r.status}
                                        </span>
                                    </td>
                                    <td>{r.createdAt}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AttendancePage;
