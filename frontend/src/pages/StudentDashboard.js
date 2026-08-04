import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { studentAPI } from '../services/api';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [student, setStudent] = useState(null);

    useEffect(() => {
        studentAPI.search(user.username).then((res) => {
            if (res.data.length > 0) setStudent(res.data[0]);
        }).catch(() => {});
    }, [user.username]);

    return (
        <div className="container">
            <h2 className="mb-4">Student Dashboard</h2>
            {!student && (
                <div className="alert alert-info">
                    Please ask faculty to add your student profile to view records.
                </div>
            )}
            <div className="row">
                <div className="col-md-4 mb-3">
                    <div className="card text-white bg-info h-100">
                        <div className="card-body text-center py-5">
                            <h3>Profile</h3>
                            <p>View your profile</p>
                            <Link to="/student/profile" className="btn btn-light">View</Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card text-white bg-warning h-100">
                        <div className="card-body text-center py-5">
                            <h3>Attendance</h3>
                            <p>Check attendance</p>
                            <Link to="/student/attendance" className="btn btn-light">View</Link>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card text-white bg-success h-100">
                        <div className="card-body text-center py-5">
                            <h3>Marks</h3>
                            <p>View your marks</p>
                            <Link to="/student/marks" className="btn btn-light">View</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
