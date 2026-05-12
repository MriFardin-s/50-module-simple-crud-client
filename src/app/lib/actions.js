import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const addUser = async (userData) => {
    'use server';
    const newUser = Object.fromEntries(userData.entries());
    const res = await fetch('http://localhost:5000/users', {        
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newUser)
    });
    
    const data = await res.json();
    if(data.insertedId){
        revalidatePath('/users');
    }
   
    return data;
};


export const updateUser = async (userId, userData) => {
    'use server';
    const updatedUser = Object.fromEntries(userData.entries());
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedUser) 
    });

    
    if (!res.ok) {
        return { error: "There was a problem updating the server" };
    }

    const data = await res.json();

    if(data.modifiedCount > 0){
        revalidatePath('/users');
      
        redirect('/users'); 
    }
    
    return data;
};

export const deleteUser = async (userId) => {
    'use server';
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'DELETE',
    });
    const data = await res.json();
    if(data.deletedCount > 0){
        revalidatePath('/users');
    }
    return data;
}