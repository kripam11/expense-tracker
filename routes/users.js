import User from "../models/userModel.js";
import express from "express";
import bodyParser from "body-parser";
import bcrypt from "bcrypt";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

const router = express.Router();
// router.use(session({
//     secret : process.env.MONGODB_SECRET,
//     resave : false,
//     saveUninitialized : false,
    // cookie : {
    //     maxAge : 1000 * 60 * 60 *24,
    // }
// }));



router.get("/register",(req,res)=>{
    res.render("register.ejs");
});
const saltRounds = 15;

router.post( "/register", async(req,res)=>{
    const {name,email,password} = req.body;
    // console.log(name);
    // console.log(email);
    // console.log(password);
    const existingUser = await User.findOne({email});
    if(existingUser){
        return res.send("User already exists");
    }
    const hash = bcrypt.hash(password,saltRounds, async(err,hash)=>{
        if(err){
            return console.log("Error occured");
        }
        await User.create({
            name,
            email,
            password : hash
        });
        console.log(hash);
        res.redirect("/method1/login");
    })
});

router.get("/login", (req,res)=>{
    res.render("login.ejs");
});

// router.post("/login",async (req,res)=>{
//     const {email,password} = req.body;
//     const existingUser = await User.findOne({email});

//     if(! existingUser){
//         return res.send("User not found");
//     }
//     console.log(password);
//     console.log(`${existingUser.password}`);
    // const match = bcrypt.compare(password,existingUser.password,(err,result)=>{
    //     if(err){
    //         return res.send("Error while login");
    //     }
    //     if(result){
    //         req.session.userId = existingUser.id;
    //         req.session.isAuthenticated = true;
    //         console.log(req.session);
    //         return res.send("login succesfull");
    //     }
    //     return res.send("wrong password");
//     })
// })


router.get("/profile",(req,res)=>{
    console.log(req.session);
    res.send(req.session);
})

router.get("/dashboard",(req,res)=>{
    if(req.isAuthenticated()){
        return res.render("dashboard.js")
    }
    res.redirect("/dashboard.js");
})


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

router.post("/login",passport.authenticate("local",{
    successRedirect : "/",
    failureRedirect : "/method1/login"
}))



passport.use(
    new LocalStrategy(
        {
            usernameField: "email"
        },

        async function verify(email, password, cb) {

            try {

                const existingUser =
                await User.findOne({ email });

                if (!existingUser) {
                    return cb(null, false);
                }

                const match =
                await bcrypt.compare(
                    password,
                    existingUser.password
                );

                if (!match) {
                    return cb(null, false);
                }

                return cb(
                    null,
                    existingUser
                );

            }
            catch (err) {

                return cb(err);

            }
        }
    )
);

passport.serializeUser((user, cb) => {

    cb(null, user.id);

});

passport.deserializeUser(
    async (id, cb) => {

        try {

            const user =
            await User.findById(id);

            cb(null, user);

        }
        catch (err) {

            cb(err);

        }
    }
);

export default router;
