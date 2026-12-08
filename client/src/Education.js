import { useState, useEffect } from "react";

function Education() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const [educations, setEducations] = useState([]);
    const [editId, setEditId] = useState("");
    const [status, setStatus] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        firstname: "",
        lastname: "",
        email: "",
        completion: "",
        description: ""
    });

    const url = "/api/qualifications";

    async function loadEducations() {
        try {
            const response = await fetch(url, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            const data = await response.json();

            if (response.ok) {
                setEducations(data);
            } else {
                setStatus(data.message);
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    useEffect(() => {
        if (token) {
            loadEducations();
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
            title: "",
            firstname: "",
            lastname: "",
            email: "",
            completion: "",
            description: ""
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
                setStatus(
                    editId ? "Education updated!" : "Education added!"
                );
                resetForm();
                loadEducations();
            } else {
                setStatus(data.message || "Operation failed");
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    function editEducation(education) {
        setEditId(education._id);

        setFormData({
            title: education.title || "",
            firstname: education.firstname || "",
            lastname: education.lastname || "",
            email: education.email || "",
            completion: education.completion
                ? education.completion.substring(0, 10)
                : "",
            description: education.description || ""
        });
    }

    async function deleteEducation(id) {
        if (!window.confirm("Delete this education record?")) {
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
                setStatus("Education deleted!");
                resetForm();
                loadEducations();
            } else {
                setStatus("Unable to delete education");
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    return (
        <div id="education">
            <h1>My Education</h1>

            <h2>Centennial College</h2>
            <p>Program: Software Engineering Technology</p>
            <p>Location: Toronto, Ontario</p>
            <p>2026 - Present</p>
            <p>Currently pursuing an Advanced Diploma.</p>

            {!token && (
                <p>Please sign in to view saved qualifications.</p>
            )}

            {token && role === "admin" && (
                <div>
                    <h2>
                        {editId ? "Update Education" : "Add Education"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            name="title"
                            placeholder="Qualification Title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />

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
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label>Expected Completion Date</label>

                        <input
                            name="completion"
                            type="date"
                            value={formData.completion}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            {editId ? "Update Education" : "Add Education"}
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
                    <h2>Saved Qualifications</h2>

                    {educations.map((education) => (
                        <div className="record-card" key={education._id}>
                            <h3>{education.title}</h3>

                            <p>
                                {education.firstname} {education.lastname}
                            </p>

                            <p>Email: {education.email}</p>

                            <p>
                                Completion: {education.completion
                                    ? education.completion.substring(0, 10)
                                    : ""}
                            </p>

                            <p>{education.description}</p>

                            {role === "admin" && (
                                <div>
                                    <button
                                        onClick={() => editEducation(education)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteEducation(education._id)}
                                    >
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

export default Education;