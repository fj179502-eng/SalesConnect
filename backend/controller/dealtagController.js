import pool from "../config/db.js";

export const addDealTag=async(req,res)=>{
    try{
        const {deal_id,tag_id}=req.body;
        if(!deal_id|| !tag_id){
            return res.status(400).json("All fields are required");
        }
        const result = await pool.query(`INSERT INTO deal_tags(deal_id, tag_id) VALUES ($1, $2) RETURNING *`,[deal_id, tag_id]);
        return res.status(200).json({message:"deal tag add successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllDealTag=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM deal_tags`);
        return res.status(200).json({data:result.rows});
    }
    catch(err){
        console.error(err);
        return res.status(200).json("Database Erorr");
    }
}

export const getDealTag=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM deal_tags WHERE dealtag_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(404).json("data not found");
        }
        return res.status(200).json({data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(200).json("Database Erorr");
    }
}

export const updateDealTag=async(req,res)=>{
    try{
        const{id}=req.params;
        const {deal_id,tag_id}=req.body;
        if(!deal_id|| !tag_id){
            return res.status(400).json("All fields are required");
        }
       const result = await pool.query(`UPDATE deal_tags set deal_id=$1,tag_id=$2 WHERE dealtag_id=$3 RETURNING *`,[deal_id, tag_id,id]);
        if(result.rows.length==0){
            return res.status(404).jon("Data not found");
        }
        return res.status(200).json({message:"deal tag update successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteDealTag = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM deal_tags WHERE dealtag_id=$1 RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json("data not found");
        }

        return res.status(200).json({
            message: "deal tag delete successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json("Database Error");
    }
};