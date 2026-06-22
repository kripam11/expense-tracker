import {Schema,model} from "mongoose";

const userSchema = new Schema({
    name : {
        type : String,
        required : true,
        maxlength : 20
    },
    email : {
        type : String,
        requires : true,
        unique : true,
        maxlength : 25
    },
    date : {
        type : Date,
        default : Date.now()
    }
});

const userModel = model("user",userSchema);
export default userModel;
