import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    date:{
        type:String,
        required:true
    },

    time:{
        type:String,
        required:true
    },

    location:{
        type:String,
        required:true
    },

    image:{
        type:String,
        default:""
    },

    featured:{
        type:Boolean,
        default:false
    }
},
{
    timestamps:true
});

export default mongoose.model("Activity",activitySchema);