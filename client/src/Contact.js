import { useState, useEffect } from "react";

function Contact() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const [contacts, setContacts] = useState([]);
    const [editId, setEditId] = useState("");
    const [status, setStatus] = useState("");

    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        phone: "",
        email: "",
        message: ""
    });

    const url = "/api/contacts";

    async function loadContacts() {
        try {
            const response = await fetch(url, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            const data = await response.json();

            if (response.ok) {
                setContacts(data);
            } else {
                setStatus(data.message);
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    useEffect(() => {
        if (token) {
            loadContacts();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    function resetForm() {
        setFormData({
            firstname: "",
            lastname: "",
            phone: "",
            email: "",
            message: ""
        });

        setEditId("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const response = await fetch(
                editId ? url + "/" + editId : url,
                {
                    method: editId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + token
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (response.ok) {
                setStatus(editId ? "Contact updated!" : "Contact added!");
                resetForm();
                loadContacts();
            } else {
                setStatus(data.message || "Operation failed");
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    function editContact(contact) {
        setEditId(contact._id);

        setFormData({
            firstname: contact.firstname || "",
            lastname: contact.lastname || "",
            phone: contact.phone || "",
            email: contact.email || "",
            message: contact.message || ""
        });
    }

    async function deleteContact(id) {
        if (!window.confirm("Delete this contact?")) {
            return;
        }

        try {
            const response = await fetch(url + "/" + id, {
                method: "DELETE",
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            if (response.ok) {
                setStatus("Contact deleted!");
                resetForm();
                loadContacts();
            } else {
                setStatus("Unable to delete contact");
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    return (
        <div id="contact">
            <h1>Contact Me</h1>

            <h2>Contact Information</h2>
            <p>Email: pdhanoa3@my.centennialcollege.ca</p>
            <p>Location: Toronto, Ontario, Canada</p>

            {!token && <p>Please sign in to view contacts.</p>}

            {token && role === "admin" && (
                <div>
                    <h2>{editId ? "Update Contact" : "Add Contact"}</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            name="firstname"
                            placeholder="First Name"
                            value={formData.firstname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="lastname"
                            placeholder="Last Name"
                            value={formData.lastname}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="phone"
                            type="tel"
                            placeholder="Contact Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            {editId ? "Update Contact" : "Add Contact"}
                        </button>

                        {editId && (
                            <button type="button" onClick={resetForm}>
                                Cancel
                            </button>
                        )}
                    </form>
                </div>
            )}

            <p>{status}</p>

            {token && (
                <div>
                    <h2>Saved Contacts</h2>

                    {contacts.map((contact) => (
                        <div className="record-card" key={contact._id}>
                            <h3>
                                {contact.firstname} {contact.lastname}
                            </h3>

                            <p>Email: {contact.email}</p>
                            <p>Phone: {contact.phone}</p>
                            <p>Message: {contact.message}</p>

                            {role === "admin" && (
                                <div>
                                    <button onClick={() => editContact(contact)}>
                                        Edit
                                    </button>

                                    <button onClick={() => deleteContact(contact._id)}>
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Contact;