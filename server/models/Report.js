const mongoose=require("mongoose");
module.exports=mongoose.model("Report",new mongoose.Schema({
 area:{type:String,required:true,trim:true},
 landmark:{type:String,required:true,trim:true},
 description:{type:String,required:true,trim:true},
 wasteType:{type:String,enum:["Household","Plastic","Construction","Other"],required:true},
 status:{type:String,enum:["Reported","In Progress","Collected"],default:"Reported"},
 reportedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}
},{timestamps:true}));
