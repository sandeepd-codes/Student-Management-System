import React from 'react';
import { Link } from 'react-router-dom';

const FacultyDashboard = () => (
    <div className="container">
        <h2 className="mb-4">Faculty Dashboard</h2>
        <div className="row">
            <div className="col-md-4 mb-3">
                <div className="card text-white bg-warning h-100">
                    <div className="card-body text-center py-5">
                        <h3>Attendance</h3>
                        <p>Mark student attendance</p>
                        <Link to="/faculty/attendance" className="btn btn-light">Mark</Link>
                    </div>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="card text-white bg-danger h-100">
                    <div className="card-body text-center py-5">
                        <h3>Marks</h3>
                        <p>Add / update marks</p>
                        <Link to="/faculty/marks" className="btn btn-light">Manage</Link>
                    </div>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="card text-white bg-secondary h-100">
                    <div className="card-body text-center py-5">
                        <h3>Students</h3>
                        <p>View student list</p>
                        <Link to="/faculty/students" className="btn btn-light">View</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default FacultyDashboard;
