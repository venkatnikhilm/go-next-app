import React, { use, useEffect, useState } from "react";
import axios from "axios";
import CardComponent from "./CardComponent";

interface User{
    id: number;
    name: string;
    email: string;
}
interface UserInterfaceProps {
    backendName: string;
}

const UserInterface: React.FC<UserInterfaceProps> = ({ backendName }: UserInterfaceProps) => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
    const [users, setUsers] = useState<User[]>([]);
    const [newUser, setNewUser] = useState({ name: "", email: "" });
    const [updatedUser, setUpdatedUser] = useState({ id: "", name: "", email: "" });

    //Define styles
    const backGroundColors: { [key: string]: string } = {
        go: "bg-cyan-500",
    };

    const buttonColors: { [key: string]: string } = {
        go: "bg-cyan-600 hover:bg-cyan-700",
    };

    const bgColor = backGroundColors[backendName as keyof typeof backGroundColors] || "bg-gray-500";
    const buttonColor = buttonColors[backendName as keyof typeof buttonColors] || "bg-gray-600 hover:bg-gray-700";

    //Fetch all users   
    useEffect(() => {
    const fetchData = async () => {
        try {
            const response = await axios.get(`${apiUrl}/api/${backendName}/users`);
            setUsers(response.data.reverse());
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    fetchData();
}, [backendName, apiUrl]);

//Add a new user
const createUser = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
        const response = await axios.post(`${apiUrl}/api/${backendName}/users`, newUser);
        setUsers([response.data, ...users]);
        setNewUser({ name: "", email: "" });
    } catch (error) {
        console.error("Error creating user:", error);
    }
};

//Update an existing user
const handleUpdateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
        await axios.put(`${apiUrl}/api/${backendName}/users/${updatedUser.id}`, updatedUser);
        setUpdatedUser({ id: "", name: "", email: "" });
        setUsers(users.map((user) => {
            if (user.id === parseInt(updatedUser.id)) {
                return { ...user, name: updatedUser.name, email: updatedUser.email };
            }
            return user;
        }))
    } catch (error) {
        console.error("Error updating user:", error);
    }
};
//Delete a user
const deleteUser = async (id: number) => {
    try {
        await axios.delete(`${apiUrl}/api/${backendName}/users/${id}`);
        setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
        console.error("Error deleting user:", error);
    }
}

return (
    <div className={`user-interface ${bgColor} ${backendName} w-full max-w-md p-4 my-4 rounded shadow`}>
        <img src={`/${backendName}logo.svg`} className="w-20 h-20 mb-6 mx-auto" />
        <h2 className="text-xl font-bold text-center text-white -mb-6">{`${backendName.charAt(0).toUpperCase() + backendName.slice(1)} Backend`}</h2>
        {/* Form to add a new user */}
        <form onSubmit={createUser} className="mb-6 p-4 bg-blue-100 rounded shadow">
            <input
                placeholder="Name"
                value = {newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                className="mb-2 w-full p-2 border border-gray-300 rounded"
            />
            <input
                placeholder="Email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                className="mb-2 w-full p-2 border border-gray-300 rounded"
            />
            <button type="submit" className={`text-white ${buttonColor} px-4 py-2 rounded`}>Add User</button>
        </form>
        {/* Form to update an existing user */}
        <form onSubmit={handleUpdateUser} className="mb-6 p-4 bg-green-100 rounded shadow">
            <input
                placeholder="User ID"
                value={updatedUser.id}
                onChange={(e) => setUpdatedUser({ ...updatedUser, id: e.target.value })}
                className="mb-2 w-full p-2 border border-gray-300 rounded"
            />
            <input
                placeholder="New Name"
                value={updatedUser.name}
                onChange={(e) => setUpdatedUser({ ...updatedUser, name: e.target.value })}
                className="mb-2 w-full p-2 border border-gray-300 rounded"
            />
            <input
                placeholder="New Email"
                value={updatedUser.email}
                onChange={(e) => setUpdatedUser({ ...updatedUser, email: e.target.value })}
                className="mb-2 w-full p-2 border border-gray-300 rounded"
            />
            <button type="submit" className={`text-white ${buttonColor} px-4 py-2 rounded`}>Update User</button>
        </form>
        
        {/* Display users */}
        <div className="space-y-4">
            {
                users.map((user) => (
                    <div key ={user.id} className="flex items-center justify-between bg-white p-4">
                        <CardComponent card={user}/>
                        <button onClick = {() => deleteUser(user.id)} className={`text-white ${buttonColor} px-4 py-2 rounded`}>Delete User</button>

                    </div>
                ))
            }
        </div>
    </div>
);
}

export default UserInterface;