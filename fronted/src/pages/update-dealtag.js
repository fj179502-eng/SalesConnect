import React,{useState,useEffect} from "react";
import { useNavigate,useParams } from 'react-router-dom';
import "./style/style.css";
const UpdateDealTag=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const[deal,setDeal]=useState([]);
    const[tag,setTag]=useState([]);
    const navigate=useNavigate();

    const[formData,setFormData]=useState({deal_id:"",tag_id:""});

    useEffect(()=>{
        const fetchDealTag=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/dealtag/${id}`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch deal tag data");
                }
                setFormData({
                    deal_id: data.data?.deal_id || "",
                    tag_id: data.data?.tag_id || "",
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
        fetchDealTag();
    },[id]);

    const handleEditChnage=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:5000/api/dealtag/${id}`,{
                method:"PUT",
                headers:{"Content-type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"deal tag update faild");
            }
            alert("deal tag update sucessfully");
            navigate("/view-dealtag");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }
    
    useEffect(()=>{
        const fetchDeal=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/deal`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch deal data");
                }
                if(Array.isArray(data)){
                    setDeal(data);
                }
                else if(Array.isArray(data.data)){
                    setDeal(data.data);
                }
                else{
                    setDeal([]);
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
        fetchDeal();
    },[]);
    
    useEffect(()=>{
        const fetchTag=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/tag`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch tag data");
                }
                if(Array.isArray(data)){
                    setTag(data);
                }
                else if(Array.isArray(data.data)){
                    setTag(data.data);
                }
                else{
                     setTag([]);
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
        fetchTag();
    },[]);


   return(
        <div className="container">
            <div className="home1">
                {error && (
                    <div className="alert alert-danger" style={{ color: "red", textAlign: "center" }}>
                        {error}
                    </div>
                )}
                <h3 className="title1">Update Deal Tage</h3>
                <form onSubmit={handleUpdate}>
                       <div className="form-group1">
                        <label htmlFor="deal">Deal</label>
                        <select id="dealId" name="deal_id" required value={formData.deal_id} onChange={handleEditChnage}>
                            <option value="">Select</option>
                            {
                                deal.length>0 ? (
                                    deal.map((de)=>(
                                        <option key={de.deal_id} value={de.deal_id}>{de.title}</option>
                                    ))
                                ):
                                (
                                    <option disabled>no deal available</option>
                                )
                            }
                        </select>
                    </div>

                    <div className="form-group1">
                        <label htmlFor="deal">Tag</label>
                        <select id="tagId" name="tag_id" required value={formData.tag_id} onChange={handleEditChnage} >
                            <option value="">Select</option>
                            {
                                tag.length>0 ? (
                                    tag.map((t)=>(
                                        <option key={t.tag_id} value={t.tag_id}>{t.name}</option>
                                    ))
                                ):
                                (
                                    <option disabled>no tag available</option>
                                )
                            }
                        </select>
                    </div>
                    <br/>

                    <button type="submit" className="btn3">Update</button>

                </form>
            </div>
        </div>
    )
}
export default UpdateDealTag;