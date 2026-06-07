import React,{useState,useEffect} from "react";
import "./style/style.css";
import {Link} from "react-router-dom";
// import { deleteDealTag } from "../../../backend/controller/dealtagController";
const ViewDealTag=()=>{

    const[dealTag,setDealTag]=useState([]);
    const[deal,setDeal]=useState([]);
    const[tag,setTag]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchDealTag=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:5000/api/dealtag`,{
                    method:"GET",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fetch deal tag data");
                }
                if(Array.isArray(data)){
                    setDealTag(data);
                }
                else if(Array.isArray(data.data)){
                    setDealTag(data.data);
                }
                else{
                    setDealTag([]);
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
        fetchDealTag();
    },[]);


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

  const deleteDealTag = async (id) => {
    if (!window.confirm("Are you sure you want to delete this deal tag?")) return;

    try {
        const token = localStorage.getItem("token");

        const result = await fetch(`http://localhost:5000/api/dealtag/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });

        const data = await result.json();

        if (!result.ok) {
            throw new Error(data.message || "deal tag delete failed");
        }
        setDealTag(prev => prev.filter(dt => String(dt.dealtag_id) !== String(id)));

    } catch (err) {
        console.error(err);
        setError(err.message);
    }
};


    return (
        <div className="container">
            <div className="home2">
                {error && <div className="alert alert-danger">{error}</div>}
                <h3 className="title1">View Deal Tag</h3>

                <table className="table table-bordered table-striped" >
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Deal</th>
                            <th>Tag</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dealTag.length==0? (
                            <tr>
                                <td colSpan="7" align="center">Data not found</td>
                            </tr>
                        ):(
                            dealTag.map((dt,index)=>{
                                return(
                                    <tr key={dt.dealtag_id}>
                                        <td>{index+1}</td>
                                        <td>
                                            {
                                                deal.find(d=>String(d.deal_id)===String(dt.deal_id))?.title||"N/A"
                                            }
                                        </td>
                                           <td>
                                            {
                                                tag.find(t=>String(t.tag_id)===String(dt.tag_id))?.name||"N/A"
                                            }
                                        </td>
                                        <td>
                                            <Link to={`/update-dealtag/${dt.dealtag_id}`} className="btn btn-success" >Edit</Link> &nbsp;
                                            <button onClick={()=>deleteDealTag(dt.dealtag_id)} className="btn btn-danger" >Delete</button>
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
export default ViewDealTag;

