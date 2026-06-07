import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";
import "./style/style.css";
const Registration = () => {
    const [fullname, setFullName] = useState("")
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const body = { name: fullname, email, password, role };

            const result = await fetch(`http://localhost:5000/api/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            const data = await result.json();

            if (result.ok) {
                localStorage.setItem("token", data.token);

                const userData = {
                    user_id: data.user_id,
                    name: data.name,
                    email: data.email,
                    role: data.role
                };

                localStorage.setItem("user", JSON.stringify(userData));
                login(userData);
                navigate("/login");
            } else {
                setError(data.message || "Registration Failed Please try again");
            }
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="home">
                {error && <div className="login-error">{error}</div>}
                <h3 className="title">Sales Connection Registration System</h3>
                <form onSubmit={onSubmitForm}>

                    <div className="form-group">
                        <label htmlFor="fullname">Full Name</label>
                        <input type="text" required name="fullname" placeholder="Enter..." value={fullname} onChange={(e) => setFullName(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" required name="email" placeholder="Eg:abc@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" required name="password" placeholder="Enter..." value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Role</label>
                        <select id="role" name="role" required value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="">Select</option>
                            <option value="admin">Admin</option>
                            <option value="sales">Sales</option>
                            <option value="manager">manager</option>

                        </select>
                    </div>

                    <br />

                    <div align="center">
                        <button type="submit" className="btn1">Registration</button>
                    </div>
                    <br />
                    <div>
                        <h5>Have you Already Account Please <Link to="/login">Login</Link></h5>
                    </div>

                    <p> <br /></p>

                </form>

            </div>

        </div>
    )
}
export default Registration