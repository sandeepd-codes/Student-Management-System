import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentAPI } from '../services/api';

const StudentProfile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        studentAPI.search(user.username).then((res) => {
            if (res.data.length > 0) setProfile(res.data[0]);
        }).catch(() => {});
    }, [user.username]);

    if (!profile) {
        return (
            <div className="container">
                <div className="alert alert-warning">
                    No profile found. Please contact your faculty to add your student record.
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-body text-center p-4">
                            {profile.photoUrl && (
                                <img src={profile.photoUrl} alt="Profile"
                                    className="rounded-circle mb-3 border"
                                    style={{ width: 120, height: 120, objectFit: 'cover' }}
                                    onError={(e) => e.target.style.display = 'none'} />
                            )}
                            <h3>{profile.firstName} {profile.lastName}</h3>
                            <p className="text-muted">{profile.email}</p>
                            <hr />
                            <div className="text-start">
                                <p><strong>Mobile:</strong> {profile.mobile || '-'}</p>
                                <p><strong>Department:</strong> {profile.department || '-'}</p>
                                <p><strong>Semester:</strong> {profile.semester || '-'}</p>
                                <p><strong>Username:</strong> {user.username}</p>
                                <p><strong>Role:</strong> <span className="badge bg-info">{user.role}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
