import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const UpdateFile = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [user, setUser] = useState([]);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({ uploaded_by: "", file_url: "", file_type: "", size_kb: "" });
    useEffect(() => {
        const fetchFile = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/file/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch file");
                }
                const file = data.data;
                setFormData({
                    uploaded_by: file.uploaded_by || "",
                    file_url: file.file_url || "",
                    file_type: file.file_type || "",
                    size_kb: file.size_kb || "",
                });

            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFile();
    }, [id]);

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };


    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");

            const result = await fetch(`http://localhost:5000/api/file/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json", Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });

            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "File update failed");
            }
            alert("File updated successfully");
            navigate("/view-file");

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                const data = await result.json();

                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch user");
                }

                if (Array.isArray(data)) {
                    setUser(data);
                } else if (Array.isArray(data.data)) {
                    setUser(data.data);
                } else {
                    setUser([]);
                }

            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        };

        fetchUser();
    }, []);

    return (
        <div className="container">
            <div className="home1">

                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}

                <h3 className="title1">Update File</h3>

                <form onSubmit={handleUpdate}>

                    <div className="form-group1">
                        <label>Uploaded By</label>
                        <select name="uploaded_by" required value={formData.uploaded_by} onChange={handleEditChange}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.user_id} value={u.user_id}> {u.name} </option>
                                ))
                            ) : (
                                <option disabled>No User available</option>
                            )}
                        </select>
                    </div>


                    <div className="form-group1">
                        <label>File URL</label>
                        <input type="text" name="file_url" required placeholder="Enter..." value={formData.file_url} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label>File Type</label>
                        <input type="text" name="file_type" required placeholder="Enter..." value={formData.file_type} onChange={handleEditChange} />
                    </div>

                    <div className="form-group1">
                        <label>Size KB</label>
                        <input type="text" name="size_kb" required placeholder="Enter..." value={formData.size_kb} onChange={handleEditChange} />
                    </div>




                    <br />

                    <button type="submit" className="btn3">
                        Update
                    </button>

                </form>
            </div>
        </div>
    );
};

export default UpdateFile;