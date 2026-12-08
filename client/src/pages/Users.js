import React, { useState, useEffect } from "react";

function Users() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [editId, setEditId] = useState("");
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const url = "/api/users";

    const loadUsers = async () => {
        try {
            const response = await fetch(url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (response.ok) {
                setUsers(data);
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage("Connection error");
        }
    };

    useEffect(() => {
        if (role === "admin") {
            loadUsers();
        }
    }, []);

    const saveUser = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                editId ? `${url}/${editId}` : url,
                {
                    method: editId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setMessage(
                    editId ? "User updated successfully" :
                    "User added successfully"
                );

                clearForm();
                loadUsers();
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage("Connection error");
        }
    };

    const editUser = (user) => {
        setEditId(user._id);
        setName(user.name);
        setEmail(user.email);
        setPassword("");
        setMessage("");
    };

    const deleteUser = async (id) => {
        if (!window.confirm("Delete this user?")) {
            return;
        }

        try {
            const response = await fetch(`${url}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("User deleted successfully");
                loadUsers();
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage("Connection error");
        }
    };

    const clearForm = () => {
        setEditId("");
        setName("");
        setEmail("");
        setPassword("");
    };

    if (role !== "admin") {
        return (
            <div>
                <h1>Users</h1>
                <p>Only administrators can manage users.</p>
            </div>
        );
    }

    return (
        <div>
            <h1>Users Management</h1>

            <form onSubmit={saveUser}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder={editId ? "New Password (Optional)" : "Password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required={!editId}
                />

                <button type="submit">
                    {editId ? "Update User" : "Add User"}
                </button>

                {editId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <p>{message}</p>

            <table className="users-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td>
                                <button onClick={() => editUser(user)}>
                                    Edit
                                </button>

                                {user.role !== "admin" && (
                                    <button onClick={() => deleteUser(user._id)}>
                                        Delete
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Users;