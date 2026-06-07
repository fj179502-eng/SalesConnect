import React,{useState} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';

const AddTag=()=>{
    const[name,setName]=useState("");
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={name:name};
            const result=await fetch(`http://localhost:5000/api/tag`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"faild to fetch tag");
            }
            navigate("/view-tag");
        }
        catch(err){
            console.error(err);
            setError(err.message)
        }
    }

    return(
        <div className="container">
            <div className="home1">
                 {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3>Add Tag</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group1">
                        <label htmlFor="name">name</label>
                        <input type="text" name="name" required placeholder="Enter..." value={name} onChange={(e)=>setName(e.target.value)} />
                    </div>
                    <br/>
                    <button type="submit" className="btn1">Add</button>
                </form>
            </div>
        </div>
    )
}
export default AddTag;