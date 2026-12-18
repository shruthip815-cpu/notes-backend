import mongoose from "mongoose";
import { title } from "node:process";

export const noteSchema=new mongoose.Schema(
    {
     title:{
        type:String,
        required:true
     },
     content:{
        type:String,
        required:true
     },
},
    {
        timestamps: true
    }
)

const Note=mongoose.model("Notes",noteSchema)
export default Note;