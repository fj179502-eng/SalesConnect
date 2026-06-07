import { Link } from "react-router-dom";
import "./style/style.css";
import { useState } from "react";
const ForgetPassword = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");
        try {
            const result = await fetch(`http://localhost:5000/api/forget-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            })
            const data = await result.json()
            if (result.ok) {
                setMessage(`${data.message}`);
                console.log("LINK:", data.resetLink); // debug
            }
            else {
                setError(data.message || "something went to wrong");
            }
        }
        catch (err) {
            console.error(err);
            setError("Connection Error");
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div className="container1">
            <div className="hero">
                <h3 className="title3" align="center">Forget your password</h3>
                <p><small className="small-text">Enter your email and we'll send your link to reset your password </small></p>
                <form onSubmit={onSubmitForm}>
                    <input type="email" required placeholder="Email address" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />

                    <br />

                    <button className="btn1" disabled={loading}>
                        {loading ? "Sending..." : "Send Reset Link"}
                    </button>
                </form>

                <div align="center">
                    <Link to="/login" className="btn4" >Back To Login</Link>
                </div>
                {message && <p className="success">{message}</p>}
                {error && <p className="error">{error}</p>}



            </div>
        </div>
    )
}
export default ForgetPassword;