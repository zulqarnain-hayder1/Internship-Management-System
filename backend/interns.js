import express from 'express'
import { connection, Collection } from "./db_config.js";

const router = express.Router();

router.get("/get-tasks",async (req,res)=>{
    try{
        const db = await connection();
    const collection = await db.collection("Upload_task")
    const tasks_list = await collection.find().toArray();

    if(tasks_list){
        res.status(200).json({message:"Tasks list",success:true,tasks_list})
    }else{
        res.status(400).json({message:"No tasks found",success:false})
    }
    }catch(e){
        console.log("error in get tasks",e);
        res.status(500).json({message:"Server error",success:false})
    }
})


router.put("/update-intern/:id",async (req,res)=>{
    const {id} = req.params;
    const {username,email} = req.body;    let objectId;
    try {
        objectId = new ObjectId(id);
    } catch (err) {
        return res.status(400).json({message:"Invalid ID format",success:false});
    }    try{
        const db = await connection();
        const collection = await db.collection(Collection)
        const updateResult = await collection.updateOne(
            { _id: new ObjectId(id), role: { $regex: "^intern$", $options: "i" } },
            { $set: { username, email } }
        );
        if(updateResult.modifiedCount > 0){
            res.status(200).json({message:"Intern info updated",success:true})
        }else{
            res.status(400).json({message:"Update failed",success:false})
        }
    }catch(e){
        console.log("Error in update intern info",e);
        res.status(500).json({message:"Update Intern : Server error",success:false})
    }
})

router.get("/intern-info",async (req,res)=>{
    try{
       
       
        const db = await connection();
        const collection = await db.collection(Collection)
        const intern_info = await collection.findOne({ role: { $regex: "^intern$", $options: "i" } });
        if(intern_info){
            res.status(200).json({message:"Intern info",success:true,intern_info:{username: intern_info.username,email: intern_info.email}})
        }else{
            res.status(400).json({message:"Intern not found",success:false})
        }
    }catch(e){
        console.log("Error in get intern info",e);
        res.status(500).json({message:"Intern info: Server error",success:false})
    }
})


export default router;