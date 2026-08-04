import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => (
    <div className="container">
        <h2 className="mb-4">Admin Dashboard</h2>
        <div className="row">
            <div className="col-md-4 mb-3">
                <div className="card text-white bg-primary h-100">
                    <div className="card-body text-center py-5">
                        <h3>Students</h3>
                        <p>Manage student records</p>
                        <Link to="/admin/students" className="btn btn-light">Manage</Link>
                    </div>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="card text-white bg-success h-100">
                    <div className="card-body text-center py-5">
                        <h3>Courses</h3>
                        <p>Manage course catalog</p>
                        <Link to="/admin/courses" className="btn btn-light">Manage</Link>
                    </div>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="card text-white bg-info h-100">
                    <div className="card-body text-center py-5">
                        <h3>Reports</h3>
                        <p>View attendance & marks</p>
                        <Link to="/admin/students" className="btn btn-light">View</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default AdminDashboard;
