import { useState, useEffect } from "react";

function Projects() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    const [projects, setProjects] = useState([]);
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

    const url = "/api/projects";

    async function loadProjects() {
        try {
            const response = await fetch(url, {
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            const data = await response.json();

            if (response.ok) {
                setProjects(data);
            } else {
                setStatus(data.message);
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    useEffect(() => {
        if (token) {
            loadProjects();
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
                setStatus(editId ? "Project updated!" : "Project added!");
                resetForm();
                loadProjects();
            } else {
                setStatus(data.message || "Operation failed");
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    function editProject(project) {
        setEditId(project._id);

        setFormData({
            title: project.title || "",
            firstname: project.firstname || "",
            lastname: project.lastname || "",
            email: project.email || "",
            completion: project.completion
                ? project.completion.substring(0, 10)
                : "",
            description: project.description || ""
        });
    }

    async function deleteProject(id) {
        if (!window.confirm("Delete this project?")) {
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
                setStatus("Project deleted!");
                resetForm();
                loadProjects();
            } else {
                setStatus("Unable to delete project");
            }
        } catch (error) {
            setStatus("Connection error");
        }
    }

    return (
        <div id="projects">
            <h1>My Projects</h1>

            <h2>Courier4Less</h2>
            <img src="/images/courier.png"
                alt="Courier4Less Website" width="300" 
                loading="lazy" />
            <p>
                Courier4Less is a shipping website developed using
                WordPress. I worked with my teammate on website
                functionality, shipping estimates, and order placement.
                The project resulted in a website demonstrating
                the online shipping process.
            </p>

            <h2>Bug Smasher Game</h2>
            <img src="/images/bug.png"
                alt="Bug Smasher Game" width="300" 
                loading="lazy" />
            <p>
                This project is an interactive browser game created
                using HTML, CSS, and JavaScript. I worked on the
                game's interface and JavaScript functionality.
                The result was a playable game where users could
                interact with objects and track their scores.
            </p>

            <h2>The 6iX Realty</h2>
            <img src="/images/realty.png"
                alt="The 6iX Realty Website" width="300" 
                loading="lazy" />
            <p>
                The 6iX Realty is a real estate website created
                for my Web Interface Design course. I worked on
                the website layout, property pages, and navigation.
                The result was a multi-page website showcasing
                property listings and contact information.
            </p>

            {!token && (
                <p>Please sign in to view saved projects.</p>
            )}

            {token && role === "admin" && (
                <div>
                    <h2>{editId ? "Update Project" : "Add Project"}</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            name="title"
                            placeholder="Project Title"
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

                        <label>Completion Date</label>

                        <input
                            name="completion"
                            type="date"
                            value={formData.completion}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Project Description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            {editId ? "Update Project" : "Add Project"}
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
                    <h2>Saved Projects</h2>

                    {projects.map((project) => (
                        <div className="record-card" key={project._id}>
                            <h3>{project.title}</h3>

                            <p>
                                {project.firstname} {project.lastname}
                            </p>

                            <p>Email: {project.email}</p>

                            <p>
                                Completion: {project.completion
                                    ? project.completion.substring(0, 10)
                                    : ""}
                            </p>

                            <p>{project.description}</p>

                            {role === "admin" && (
                                <div>
                                    <button onClick={() => editProject(project)}>
                                        Edit
                                    </button>

                                    <button onClick={() => deleteProject(project._id)}>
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

export default Projects;