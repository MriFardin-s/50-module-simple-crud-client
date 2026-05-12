import React from 'react';
import { getUsers } from '../lib/data';
import UsersTable from '../components/UsersTable';
import { addUser, deleteUser } from '../lib/actions';
import AddUserModal from '../components/AddUserModal';

const UsersPage = async () => {
    const users = await getUsers();
    return (
        <div>
            

            <div className='flex justify-between'>
                <h2>User Management: {users.length} Users</h2>
                <AddUserModal addUserAction={addUser} />
            </div>
   
           <UsersTable deleteUserAction={deleteUser} users={users} />
        </div>
    );
};

export default UsersPage;