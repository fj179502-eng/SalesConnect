import React,{useState,useEffect} from "react";
import "./style/style.css";
import { useNavigate } from 'react-router-dom';
const AddDealTag=()=>{
    const[dealId,setDealId]=useState("");
    const[tagId,setTagId]=useState("");
    const[deal,setDeal]=useState([]);
    const[tag,setTag]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        try{
            const token=localStorage.getItem("token");
            const body={deal_id:dealId,tag_id:tagId};
            const result = await fetch(`http://localhost:5000/api/dealtag`, {
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"faild to fetch deal tag");
            }
            navigate("/view-dealtag");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }

      useEffect(()=>{
           const fetchDeal=async()=>{
               try{
                   const token=localStorage.getItem("token");
                   const result=await fetch( `http://localhost:5000/api/deal`,{
                       headers:{Authorization:`Bearer ${token}`}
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
                   const result=await fetch( `http://localhost:5000/api/tag`,{
                       headers:{Authorization:`Bearer ${token}`}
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
                <h3 className="title1">Add Deal Tage</h3>
                <form onSubmit={onSubmitForm}>
                       <div className="form-group1">
                        <label htmlFor="deal">Deal</label>
                        <select id="dealId" name="dealId" required value={dealId} onChange={(e)=>setDealId(e.target.value)}>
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
                        <select id="tagId" name="tagId" required value={tagId} onChange={(e)=>setTagId(e.target.value)}>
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

                    <button type="submit" className="btn1">Add</button>

                </form>
            </div>
        </div>
    )
}
export default AddDealTag;