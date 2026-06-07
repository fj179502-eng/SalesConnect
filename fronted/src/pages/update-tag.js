import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate ,useParams} from "react-router-dom";
const UpdateTag=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);

    const navigte=useNavigate();

    const [formData,setFormData]=useState({name:""});

    useEffect(()=>{
        const fetchTag=async()=>{
            setLoading(true);
            setError(null);
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/tag/${id}`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch tag");
                }
               setFormData({
                name: data.data.name || ""
            });

            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchTag();
    },[id]);

    const handleEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:5000/api/tag/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"tag update faild");
            }
            alert("Tag Update successfully");
            navigte("/view-tag");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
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
                <h3>Update Tag</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group1">
                        <label htmlFor="name">name</label>
                        <input type="text" name="name" required placeholder="Enter..." value={formData.name} onChange={handleEditChange} />
                    </div>
                    <br/>
                    <button type="submit" className="btn3">Update</button>
                </form>
            </div>
        </div>
    )
}
export default UpdateTag;