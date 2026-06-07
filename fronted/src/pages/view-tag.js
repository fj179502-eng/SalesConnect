import React,{useState,useEffect} from "react";
import "./style/style.css";
import { Link } from "react-router-dom";
const ViewTag=()=>{
    const[tags,setTags]=useState([]);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchTag=async()=>{
            setLoading(true);
            setError(null);
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/tag`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch tag data");
                }
                if(Array.isArray(data)){
                    setTags(data)
                }
                else if(Array.isArray(data.data)){
                    setTags(data.data);
                }
                else{
                    setTags([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message)
            }
            finally{
                setLoading(false);
            }
        }
        fetchTag();
    },[]);
    
    const deleteTag = async (id) => {
        if (!window.confirm("Are you sure you want to delete the tag")) return;
        
        try{
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:5000/api/tag/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Tag delete failed");
            }
            setTags(prev => prev.filter(t => t.tag_id !== id));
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
                <h3 className="title1">View Tags</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Name</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tags.length==0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data Not found</td>
                            </tr>
                        ):(
                            tags.map((t,index)=>{
                                return (
                                    <tr key={t.tag_id}>
                                        <td>{index+1}</td>
                                        <td>{t.name}</td>
                                        <td>
                                            <Link to={`/update-tag/${t.tag_id}`} className="btn btn-success">Edit</Link>&nbsp; 
                                            <button onClick={()=>deleteTag(t.tag_id)} className="btn btn-danger" >Delete</button>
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
export default ViewTag;