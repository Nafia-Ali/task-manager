import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config";
function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
               `${API_URL}/api/auth/register`,
                {
                    name,
                    email,
                    password
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            if (error.response) {
                setMessage(error.response.data.message);
            } else {
                setMessage("Something went wrong");
            }
        }
    };

    return (
        <div className="login-page">
            <header className="header">
                <h2>TaskFlow</h2>

                <nav>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </nav>
            </header>

            <main className="register-main">
                <section className="login-form-section">
                    <div className="login-card">
                        <h2>Create Account</h2>
                        <p>Create an account to start managing your tasks</p>

                        <form onSubmit={handleRegister}>

                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <button type="submit">Register</button>

                            {message && <p>{message}</p>}

                        </form>

                        <div className="register-link">
                            <span>Already have an account?</span>
                            <Link to="/login">Login</Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Register;