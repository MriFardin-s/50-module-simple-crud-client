import { getUserById } from '@/app/lib/data';
import React from 'react';

const UserDetails = async ({params}) => {
    const {userId} = await params ;
    const user = await getUserById(userId);
    return (
        <div>
            <h2>User Details</h2>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
        </div>
    );
};

export default UserDetails;