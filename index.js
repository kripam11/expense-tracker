import express from "express";
import bodyParser from "body-parser";
import myConnection from "./db.js";
import users from "./routes/users.js";
import expenses from "./routes/expenses.js";
import Expense from "./models/expense.js";
import User from "./models/userModel.js";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";
import passport from "passport";

const app = express();
const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

myConnection();
app.use(express.json());
app.use(bodyParser.urlencoded({extended : true}));
app.use(
    session({
        secret: "expenseTrackerSecret",
        resave: false,
        saveUninitialized: false,
        cookie : {
        maxAge : 1000 * 60 * 60 *24,
    }
    })
);

app.use(passport.initialize());

app.use(passport.session());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use("/method1",users);
app.use("/method2",expenses);

app.get("/", async (req,res)=>{
     if(!req.isAuthenticated()){
        return res.redirect("/method1/login");
    }
    try{

        const count = await Expense.countDocuments();

        const totalResult = await Expense.aggregate([
            {
                $group:{
                    _id:null,
                    totalAmount:{
                        $sum:"$amount"
                    }
                }
            }
        ]);

        const averageResult = await Expense.aggregate([
            {
                $group:{
                    _id:null,
                    averageAmount:{
                        $avg:"$amount"
                    }
                }
            }
        ]);

        const highestExpense = await Expense.findOne()
            .sort({amount:-1});

        res.render("dashboard",{
            count,
            total: totalResult[0]?.totalAmount || 0,
            highest: highestExpense?.amount || 0,
            average: averageResult[0]?.averageAmount?.toFixed(2) || 0
        });

    }catch(err){
        console.log(err);
        res.status(500).send("Error");
    }
});
app.get("/expenses-page", async (req,res)=>{
    const expenses = await Expense.find();

    res.render("expenses",{
        expenses
    });
    // res.redirect("/method2/expenses-page");
});

app.get("/add-expense", async (req,res)=>{
    const users = await User.find();

    res.render("addExpense",{
        users
    });
});

if (!process.env.VERCEL) {
    app.listen(port, () => {
        console.log(`server running at port ${port}`);
    });
}
export default app;
