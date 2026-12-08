import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    NavLink,
    Navigate
} from "react-router-dom";
import "./App.css";

import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Education from "./Education";
import Services from "./Services";
import Contact from "./Contact";

import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import SignOut from "./pages/SignOut";
import Users from "./pages/Users";
import Profile from "./pages/Profile";

function App() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");

    return (
        <BrowserRouter>
            <div className="App">
                <nav>
                    <h2 className="logo">
                        <span>PD</span> | My Portfolio
                    </h2>

                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/about">About Me</NavLink>
                    <NavLink to="/projects">Projects</NavLink>
                    <NavLink to="/education">Education</NavLink>
                    <NavLink to="/services">Services</NavLink>
                    <NavLink to="/contact">Contact Me</NavLink>

                    {!token ? (
                        <>
                            <NavLink to="/signup">Sign Up</NavLink>
                            <NavLink to="/signin">Sign In</NavLink>
                        </>
                    ) : (
                        <>
                            <NavLink to="/users">Users</NavLink>
                            <NavLink to="/profile">My Profile</NavLink>
                            <NavLink to="/signout">Sign Out</NavLink>
                        </>
                    )}

                    {token && (
                        <p className="login-info">
                            Welcome, {name} ({role})
                        </p>
                    )}
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/contact" element={<Contact />} />

                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signout" element={<SignOut />} />

                    <Route
                        path="/users"
                        element={token ? <Users /> : <Navigate to="/signin" />}
                    />

                    <Route
                        path="/profile"
                        element={token ? <Profile /> : <Navigate to="/signin" />}
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;