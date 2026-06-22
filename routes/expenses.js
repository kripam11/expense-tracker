import Expense from "../models/expense.js";
import express from "express";
import bodyParser from "body-parser";

const router = express.Router();

router.get("/expenses", async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const expense = await Expense.find()
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json(expense);

    } catch (err) {
        console.log("Error occurred", err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/user/:userId", async (req,res)=>{
    try{
        const id = req.params.userId;
        const expense = await Expense.find({userId : id});
         if(expense.length===0){
             res.json({
                message : "ExpenseNotFound"
            })
        }
        else{
            console.log("Get route working");
            res.status(200).json(expense);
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

router.post("/expenses", async(req,res)=>{
    try{
        const newExpense = {
            title : req.body.title,
            amount : req.body.amount,
            category : req.body.category,
            userId : req.body.userId
        }
        const expense = new Expense(newExpense);
        const savedExpense = await expense.save();
        // res.status(200).json({
        //     expense : savedExpense,
        //     success : true
        // })
        res.redirect("/method2/expenses-page");
        console.log("Expense Saved");
        // res.redirect("/method2/expenses-page");
    }
    catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
})

router.get("/expenses/:id", async (req,res)=>{
    try{
        const id = req.params.id;
        const expense = await Expense.findById(id);
        if(!expense){
             res.json({
                message : "ExpenseNotFound"
            })
        }
        else{
            console.log("Get route working");
            res.status(200).json(expense);
        }
    }catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});

router.put("/expenses/:id", async (req,res)=>{
    try{
        const id = req.params.id;
        const title = req.body.title;
        const amount = parseInt(req.body.amount);
        const category = req.body.category;

        const updatedExpense = await Expense.findByIdAndUpdate(id,title,category,amount);
        if(!updatedExpense){
             res.json({
                message : "ExpenseNotFound"
            })
        }
        else{
            console.log("Get route working");
            res.status(200).json(updatedExpense);
        }
    }catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});

router.delete("/expenses/:id",async (req,res)=>{
    try{
        const id = req.params.id;
    const deletedExpense = await Expense.findByIdAndDelete(id);
    if(!deletedExpense){
        res.json({
                message : "ExpenseNotFound"
            });
    }
    res.status(200).json({
        success : true,
        expense : deletedExpense
    })
    }catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});

router.get("/expenses/category/:category", async (req,res)=>{
    try{
        const categ = req.params.category;
        const expense = await Expense.find({category : categ});
        if(expense.length==0){
             res.json({
                message : "ExpenseNotFound"
            })
        }
        else{
            console.log("Get route working");
            res.status(200).json(expense);
        }
    }catch(err){
        console.log("Error occured",{
            success : false,
            error : err.message
        });
        res.status(500);
    }
});

router.get("/expenses/search",async (req,res)=>{
    try{
        const tit = req.query.title;
        const expense = await Expense.find({
            title : {
                $regex: tit,
                $options: "i"
            }
        });
    if (expense.length === 0) {
            return res.status(404).json({
                message: "No expenses found"
            });
        }

        res.status(200).json(expense);

    } catch (err) {
        console.log("Error occurred", err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/total",async (req,res)=>{
    try{
        const total = await Expense.aggregate([{
             $group: {
                    _id: null,
                    totalAmount: {
                        $sum: "$amount"
                    }
                }
        }])
        res.status(200).json(total);

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/summary", async (req,res)=>{
    try{
        const summary = await Expense.aggregate([{
             $group: {
                    _id: "$category",
                    totalAmount: {
                        $sum: "$amount"
                    }
                }
        }])
        res.status(200).json(summary);
    }catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/highest", async (req, res) => {
    try {
        const expense = await Expense.findOne()
            .sort({ amount: -1 });

        if (!expense) {
            return res.status(404).json({
                message: "No expenses found"
            });
        }

        res.status(200).json(expense);

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/recent", async (req, res) => {
    try {
        const expenses = await Expense.find()
            .sort({ date: -1 })
            .limit(5);

        res.status(200).json(expenses);

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/average", async (req, res) => {
    try {
        const average = await Expense.aggregate([
            {
                $group: {
                    _id: null,
                    averageAmount: {
                        $avg: "$amount"
                    }
                }
            }
        ]);

        res.status(200).json(average);

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/expenses/minimum", async (req, res) => {
    try {
        const expense = await Expense.findOne()
            .sort({ amount: 1 });

        if (!expense) {
            return res.status(404).json({
                message: "No expenses found"
            });
        }

        res.status(200).json(expense);

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});
export default router;
