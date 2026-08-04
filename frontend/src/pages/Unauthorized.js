import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => (
    <div className="container text-center mt-5">
        <h1 className="display-1 text-warning">403</h1>
        <h3>Access Denied</h3>
        <p>You do not have permission to access this page.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
);

export default Unauthorized;
