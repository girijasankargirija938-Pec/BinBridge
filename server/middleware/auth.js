const jwt=require("jsonwebtoken"), User=require("../models/User");
exports.protect=async(req,res,next)=>{
 try{
  const h=req.headers.authorization||"", token=h.startsWith("Bearer ")?h.slice(7):null;
  if(!token)return res.status(401).json({message:"Authentication required"});
  const decoded=jwt.verify(token,process.env.JWT_SECRET);
  req.user=await User.findById(decoded.id);
  if(!req.user)return res.status(401).json({message:"User not found"});
  next();
 }catch(e){res.status(401).json({message:"Invalid or expired token"});}
};
exports.admin=(req,res,next)=>req.user?.role==="admin"?next():res.status(403).json({message:"Admin access required"});
