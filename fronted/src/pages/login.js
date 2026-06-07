import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";
import "./style/style.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const result = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await result.json();

            if (!result.ok) {
                setError(data.message || "Login Failed");
                return;
            }

            // 🔐 TOKEN FIX (safe for both backend formats)
            const token = data.token || data.accessToken;

            localStorage.setItem("token", token);

            // 👤 USER STORE
            const userData = {
                user_id: data.user.user_id,
                name: data.user.name,
                email: data.user.email,
                role: data.user.role
            };

            localStorage.setItem("user", JSON.stringify(userData));

            login(userData);

            // 🚀 GO TO CHAT (NOT DASHBOARD)
            navigate("/chat");

        } catch (err) {
            console.error(err);
            setError("Server Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="home">
                {error && <div className="login-error">{error}</div>}

                <h3 className="title">Sales Connection Login System</h3>

                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            required
                            placeholder="Eg: abc@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            required
                            placeholder="Enter..."
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <br />

                    <div align="center">
                        <button type="submit" className="btn1" disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </div>

                    <div align="center">
                        <Link to="/forget-password" className="btn2">
                            Forget Password
                        </Link>
                    </div>

                    <div align="center">
                        <Link to="/registration" className="btn3">
                            Registration
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;