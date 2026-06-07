import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom";
const ViewFile=()=>{
    const[files,setFiles]=useState([]);
    const[user,setUser]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchFile=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/file`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch file");
                }
                if(Array.isArray(data)){
                    setFiles(data);
                }
                else if(Array.isArray(data.data)){
                    setFiles(data.data);
                }
                else{
                    setFiles([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchFile();
    },[]);

     useEffect(()=>{
            const fetchUser=async()=>{
                try{
                    const token=localStorage.getItem("token");
                    const result=await fetch(`http://localhost:5000/api/user`,{
                        headers:{Authorization:`Bearer ${token}`}
                    })
                    const data=await result.json();
                    if(!result.ok){
                        throw new Error(data.message||"faild to fetch user");
                    }
                    if(Array.isArray(data)){
                        setUser(data);
                    }
                    else if(Array.isArray(data.data)){
                        setUser(data.data);
                    }
                    else{
                        setUser([]);
                    }
                }
                catch(err){
                    console.error(err);
                    setError(err.message);
                }
                finally{
                    setLoading(false);
                }
            }
            fetchUser();
        },[])
        
    const deleteFile = async (id) => {
        if (!window.confirm("Are you sure you want to delete file?")) return;
        
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/file/${id}`,{
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
                });
                
                const data = await result.json();
                
                if (!result.ok) {
                    throw new Error(data.message || "File delete failed");
                }
                setFiles(prev => prev.filter(f => f.file_id !== id));
            } 
            catch (err) {
                console.error(err);
                setError(err.message);
            }
       };

    return(
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View File</h3>
                
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Uploaded By</th>
                            <th>File Url</th>
                            <th>File Type</th>
                            <th>Size KB</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {files.length==0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ):(
                            files.map((f,index)=>{
                                return(
                                    <tr key={f.file_id}>
                                        <td>{index+1}</td>
                                        <td>
                                            {
                                            user.find(u => String(u.user_id) === String(f.uploaded_by))?.name || "N/A"
                                        }
                                        </td>
                                        <td>{f.file_url}</td>
                                        <td>{f.file_type}</td>
                                        <td>{f.size_kb}</td>
                                        <td>
                                            <Link to={`/update-file/${f.file_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={(e)=>deleteFile(f.file_id)} className="btn btn-danger">Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>

            </div>
        </div>
    )
}
export default ViewFile;