const router=require("express").Router(), Report=require("../models/Report");
const {protect,admin}=require("../middleware/auth");
const types=["Household","Plastic","Construction","Other"], statuses=["Reported","In Progress","Collected"];
router.use(protect);
router.post("/",async(req,res)=>{
 try{
  const {area,landmark,description,wasteType}=req.body;
  if(!area||!landmark||!description||!types.includes(wasteType))return res.status(400).json({message:"Enter valid report details"});
  const report=await Report.create({area,landmark,description,wasteType,reportedBy:req.user._id});
  await report.populate("reportedBy","name email");
  res.status(201).json({message:"Report submitted successfully",report});
 }catch(e){res.status(500).json({message:"Could not create report"});}
});
router.get("/my",async(req,res)=>{
 const reports=await Report.find({reportedBy:req.user._id}).sort({createdAt:-1}).populate("reportedBy","name email");
 res.json({reports});
});
router.get("/",admin,async(req,res)=>{
 const filter={};
 if(statuses.includes(req.query.status))filter.status=req.query.status;
 if(types.includes(req.query.wasteType))filter.wasteType=req.query.wasteType;
 const reports=await Report.find(filter).sort({createdAt:-1}).populate("reportedBy","name email");
 const summary={total:reports.length,Reported:0,"In Progress":0,Collected:0};
 const counts=await Report.aggregate([{$group:{_id:"$status",count:{$sum:1}}}]);
 counts.forEach(x=>summary[x._id]=x.count);
 summary.total=counts.reduce((n,x)=>n+x.count,0);
 res.json({reports,summary});
});
router.patch("/:id",async(req,res)=>{
 try{
  const r=await Report.findById(req.params.id);
  if(!r)return res.status(404).json({message:"Report not found"});
  if(req.user.role==="admin"){
   if(!statuses.includes(req.body.status))return res.status(400).json({message:"Select a valid status"});
   r.status=req.body.status;
  }else{
   if(String(r.reportedBy)!==String(req.user._id))return res.status(403).json({message:"You can only edit your own report"});
   if(r.status!=="Reported")return res.status(403).json({message:"Only Reported items can be edited"});
   for(const k of ["area","landmark","description"])if(req.body[k]!==undefined)r[k]=req.body[k];
   if(req.body.wasteType!==undefined){if(!types.includes(req.body.wasteType))return res.status(400).json({message:"Invalid waste type"});r.wasteType=req.body.wasteType;}
  }
  await r.save();await r.populate("reportedBy","name email");res.json({message:"Report updated",report:r});
 }catch(e){res.status(500).json({message:"Update failed"});}
});
router.delete("/:id",async(req,res)=>{
 const r=await Report.findById(req.params.id);
 if(!r)return res.status(404).json({message:"Report not found"});
 if(req.user.role!=="admin"&&(String(r.reportedBy)!==String(req.user._id)||r.status!=="Reported"))return res.status(403).json({message:"You may delete only your own Reported reports"});
 await r.deleteOne();res.json({message:"Report deleted"});
});
module.exports=router;
