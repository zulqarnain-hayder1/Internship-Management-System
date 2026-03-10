// admin.js
import express from "express";
import { Collection, connection } from "./db_config.js";
import { ObjectId } from "mongodb";

const router = express.Router();



// ? <<<<==================================== Admin Operations ===============================>>>
router.get("/admin-info",async(req,res)=>{

  try{
    const db = await connection()
    const collection = db.collection(Collection)
    const admin_info = await collection.findOne({role:"admin"})
    if(admin_info){
      res.status(200).json({
        message:"Admin info get successfully",
        success:true,
        admin_info
      })
    }else{
      res.status(404).json({
        message:"Admin info not found",
        success:false
      })
    }
  }catch(err){
    console.log("Admin Info Error"+err)
    res.status(500).json({
      message:"Admin info not get",
      success:false
    })
  }
})

router.put("/update-admin",async(req,res)=>{
  try{
    const {username,email} = req.body
    const db = await connection()
    const collection = db.collection(Collection)
    const update_admin = await collection.updateOne({role:{$regex:"^admin$", $options: "i"}},{$set:{username,email}})
    if(update_admin.modifiedCount === 1){
      res.status(200).json({
        message:"Admin info updated successfully",
        success:true
      })
    }else{
      res.status(400).json({
        message:"Admin info not updated",
        success:false
      })
    }
  }catch(err){
    console.log("Admin Update Error"+err)
    res.status(500).json({
      message:"Admin info not update",
      success:false
    })
  }
})
// ? <<<<==================================== INTERN Operations ===============================>>>
// GET INTERNS
router.get("/get-interns", async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(Collection);

    const interns = await collection.find({ role: { $regex: "^intern$", $options: "i" } }).toArray();

    res.status(200).json({
      message: "Interns data get successfully",
      success: true,
      interns,
    });
  } catch (e) {
    console.log("error in get interns", e);
    res.status(500).json({ message: "Server backend error", success: false });
  }
});

// ADD INTERN
router.post("/add-intern", async (req, res) => {
  const { username, email, password = "123456", role = "intern" } = req.body;

  if (!username || !email) {
    return res.status(400).json({ message: "All fields are required", success: false });
  }

  try {
    const db = await connection();
    const collection = db.collection(Collection);

    const insert_intern = await collection.insertOne({ username, email, password, role });

    res.status(200).json({ message: "Intern added successfully", success: true, insert_intern });
  } catch (e) {
    console.log("error in add intern", e);
    res.status(500).json({ message: "Server backend error", success: false });
  }
});

// DELETE INTERN
router.delete("/delete-intern/:id", async (req, res) => {
  const { id } = req.params;
  let objectId;
  try {
    objectId = new ObjectId(id);
  } catch (err) {
    return res.status(400).json({ message: "Invalid ID format", success: false });
  }
  try {
    const db = await connection();
    const collection = db.collection(Collection);

    const delete_intern = await collection.deleteOne({ _id: objectId });

    if (delete_intern.deletedCount === 1) {
      res.status(200).json({ message: "Intern deleted successfully", success: true });
    } else {
      res.status(404).json({ message: "Intern not found", success: false });
    }
  } catch (e) {
    console.log("error in delete intern", e);
    res.status(500).json({ message: "Delete intern failed", success: false });
  }
});

//? <<<<======================================= ADD TASK =========================================== >>>>
router.post("/add-task",async(req,res)=>{
    const {title,description,deadline} = req.body
    try{
        const db = await connection()
        const collection = db.collection("Upload_task")
        const insert_task = await collection.insertOne({title,description,deadline})

        if(insert_task){
            res.status(200).json({
                message:"Task add successfully",
                success:true,
                insert_task,
            })
        }else{
            res.status(400).json({
                message:"Task add Failed",
                success:false
            })
        }
    }catch(e){
        console.log("Task Error"+e)
        res.status(500).json({
            message:"Task not added Server Error",
            success:false
        })
    }
});

router.get("/get-tasks",async(req,res)=>{
    try{
        const db = await connection()
        const collection = db.collection("Upload_task")
        const all_tasks = await collection.find().toArray()
        if(all_tasks.length > 0){
            res.status(200).json({
                message:"Task successfully fetch",
                success:true,
                all_tasks
                
            })
        }else{
            res.status(404).json({
                message:"Task not found",
                success:false
            })
        }
    }catch(e){
        console.log("Task Get Error"+e)
        res.status(500).json({
            message:"Task not get",
            success:false
        })
    }
})

router.delete("/delete-task/:id",async(req,res)=>{
  const {id}= req.params
  let objectId;
  try {
    objectId = new ObjectId(id);
  } catch (err) {
    return res.status(400).json({ message: "Invalid ID format", success: false });
  }
  try{
    const db = await connection()
    const collection = db.collection("Upload_task")
    const delete_task = await collection.deleteOne({_id:objectId})
    if(delete_task){
      res.status(200).json({
        message:"Task delete successfully",
        success:true,
      })
    }else{
      res.status(404).json({
        message:"Task not found",
        success:false
      })
    }
  }catch(err){
    console.log("Task Delete Error"+err)
    res.status(500).json({
        message:"Task not delete",
        success:false
    })
  }
})

router.put("/update-task/:id",async(req,res)=>{
  try{
    const {title,description,deadline} = req.body
    const {id} = req.params
    let objectId;
    try {
      objectId = new ObjectId(id);
    } catch (err) {
      return res.status(400).json({ message: "Invalid ID format", success: false });
    }
    const db = await connection()
    const collection = db.collection("Upload_task")
    const update_task = await collection.updateOne({
      _id: objectId
    }, {
      $set: {
        title,
        description,
        deadline
      }
    })

    if(update_task.modifiedCount ===1){
      res.status(200).json({
        message:"Task updated successfully",
        success:true,
        update_task
      })
    }else{      
      res.status(400).json({
        message:"Task update failed",
        success:false
      })
    }
  }catch(err){
    res.status(500).json({
      message:"Task not update",
      success:false
    })
  }
})
export default router;