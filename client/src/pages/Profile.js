import React, { useState, useEffect } from "react";

function Profile() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetch("/api/users/profile", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(async (response) => {
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message);
                }

                setName(data.name);
                setEmail(data.email);
                setRole(data.role);
            })
            .catch(() => setMessage("Unable to load profile"));
    }, [token]);

    const updateProfile = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "/api/users/profile",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ name, email })
                }
            );

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("name", data.name);
                setMessage("Profile updated successfully");
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage("Connection error");
        }
    };

    return (
        <div>
            <h1>My Profile</h1>
            <p>Account Role: {role}</p>

            <form onSubmit={updateProfile}>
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

                <button type="submit">Update Profile</button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default Profile;