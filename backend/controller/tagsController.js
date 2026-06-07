import pool from "../config/db.js";

export const addTag=async(req,res)=>{
    try{
        const{name}=req.body;
        if(!name){
            return res.status(400).json("All fileds are required");
        }
        const result=await pool.query(`INSERT INTO tags (name)VALUES($1)RETURNING *`,[name]);
        return res.status(200).json({message:"tage add successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Databse Error");
    }
}

export const getAllTag=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM tags`);
        return res.status(200).json({data:result.rows});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getTag=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM tags WHERE tag_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}


export const updateTag=async(req,res)=>{
    try{
        const{id}=req.params;
        const{name}=req.body;
        if(!name){
            return res.status(400).json("All fileds are required");
        }
        const result=await pool.query(`UPDATE tags SET name=$1 WHERE tag_id=$2 RETURNING *`,[name,id]);
        if(result.rows.length==0){
            return res.status(404).json("Data not found");
        }
        return res.status(200).json({message:"tage update successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Databse Error");
    }
}

export const deleteTag = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM tags WHERE tag_id=$1 RETURNING *`,[id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json({message: "Tag deleted successfully",data: result.rows[0]});
    } 
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};