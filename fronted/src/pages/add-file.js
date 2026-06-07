import React, { useState, useEffect } from "react";
import "./style/style.css";
import { useNavigate } from "react-router-dom";
const AddFile = () => {
    const [uploadedBy, setUploadedBy] = useState("");
    const [fileUrl, setFileUrl] = useState("");
    const [fileType, setFileType] = useState("");
    const [sizeKb, setSizeKb] = useState("")
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const body = { uploaded_by: uploadedBy, file_url: fileUrl, file_type: fileType, size_kb: sizeKb };
            const reuslt = await fetch(`http://localhost:5000/api/file`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body)
            })
            const data = await reuslt.json();
            if (!reuslt.ok) {
                throw new Error(data.message || "faild to fetch file");
            }
            navigate("/view-file");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        setLoading(false);
    }

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:5000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch user");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                }
                else if (Array.isArray(data.data)) {
                    setUser(data.data);
                }
                else {
                    setUser([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, [])


    return (
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}

                <h3 className="title1">Add File</h3>

                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="upload">Uploaded By</label>
                        <select id="uploadBy" name="uploadBy" required value={uploadedBy} onChange={(e) => setUploadedBy(e.target.value)}>
                            <option value="">Select</option>
                            {
                                user.length > 0 ? (
                                    user.map((u) => (
                                        <option key={u.uploaded_by} value={u.user_id}>{u.name}</option>
                                    ))
                                ) : (
                                    <option>No User available</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlfor="fileUrl">File URl</label>
                        <input type="text" name="fileUrl" required placeholder="Enter..." value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlfor="fileType">File Type</label>
                        <input type="text" name="fileType" required placeholder="Enter..." value={fileType} onChange={(e) => setFileType(e.target.value)} />
                    </div>

                    <div className="form-group1">
                        <label htmlfor="sizeKb">Size Kb</label>
                        <input type="number" name="sizeKb" required placeholder="Enter..." value={sizeKb} onChange={(e) => setSizeKb(e.target.value)} />
                    </div>

                    <br />
                    <button type="submit" className="btn1">Add</button>

                </form>

            </div>
        </div>
    )
}
export default AddFile;