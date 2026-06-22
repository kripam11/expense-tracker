import {Schema,model} from "mongoose";

const expenseSchema = new Schema({
    title : {
        type : String,
        required : true,
        trim : true
    },
    amount : {
        type : Number,
        required : true,
        min : 1
    },
    category : {
        type : String,
        required : true
    },
    date : {
        type : Date,
        default : Date.now()
    },
    userId : {
    type : Schema.Types.ObjectId,
    ref : "user",
    required : true
}
});

const expenseModel = model("expense",expenseSchema);
export default expenseModel;