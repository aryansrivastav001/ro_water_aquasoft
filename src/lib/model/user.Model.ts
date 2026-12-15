import mongoose, { Schema } from "mongoose";

interface SchemaType{
  _id:mongoose.Schema.Types.ObjectId,
  name:string,
  email:string,
  phone:string,
  message:string
}

const userSchema = new mongoose.Schema<SchemaType>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
},{
  timestamps: true
})

export const userModel = mongoose.models["user"]?? mongoose.model("user", userSchema);