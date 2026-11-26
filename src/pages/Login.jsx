import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config";
function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${API_URL}/api/auth/login`,
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token", response.data.token);
localStorage.setItem("userName", response.data.name);

navigate("/dashboard");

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

            <main className="login-main">

                <section className="login-info">
                    <h1>Stay focused. Stay organized.</h1>

                    <p className="quote">
                        “The secret of getting ahead is getting started.”
                    </p>

                    <p className="description">
                        Plan your tasks, track your progress, and make every day more productive.
                    </p>

                    <div className="features">
                        <p>✓ Organize your tasks</p>
                        <p>✓ Track your progress</p>
                        <p>✓ Complete your goals</p>
                    </div>
                </section>

                <section className="login-form-section">
                    <div className="login-card">

                        <h2>Welcome Back !</h2>

                        <p>Login to continue managing your tasks</p>

                        <form onSubmit={handleLogin}>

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
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <button type="submit">Login</button>

                            {message && <p>{message}</p>}

                        </form>

                        <div className="register-link">
                            <span>Don't have an account?</span>
                            <Link to="/register">Register</Link>
                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
}

export default Login;