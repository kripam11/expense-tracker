import User from "../models/userModel.js";
import express from "express";
import bodyParser from "body-parser";

const router = express.Router();

router.get("/users",async (req,res)=>{
    try{
        const user = await User.find();
        res.status(200).json(user);
    }
    catch(err){
        console.log("Error occured",error.message);
        res.status(500);
    }
});

router.post("/users", async (req,res)=>{
    try{
        const newUser = {
            name : req.body.name,
            email : req.body.email
        }

        const user = new User(newUser);
        const savedUser = await user.save();
        console.log(savedUser);
        res.status(200).json(savedUser);
    }
    catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
    
});


router.get("/users/:id", async (req,res)=>{
    try{
        const id = req.params.id;
        const user = await User.findById(id);

        if(!user){
            res.json({
                message : "UserNotFound"
            })
        }
        else{
            console.log("Get route working");
            res.status(200).json(user);
        }
    }
    catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});

router.put("/users/:id", async (req,res)=>{
    try{
        const id = req.params.id;
        const name = req.body.name;
        const email = req.body.email;

        const updatedUser = await findByIdAndUpdate(id,name,email);
        if(!updatedUser){
            res.json({
                message : "UserNotFound"
            });
        }
        else{
            res.status(200).json(updatedUser);
        }
    }catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});

router.delete("/users/:id",async (req,res)=>{
    try{
        const id = req.params.id;
    const deletedUser = await User.findByIdAndDelete(id);
    if(!deletedUser){
        res.json({
                message : "UserNotFound"
            });
    }
    res.status(200).json({
        success : true,
        user : deletedUser
    })
    }catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});



export default router;