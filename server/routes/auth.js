const router=require("express").Router(), bcrypt=require("bcryptjs"), jwt=require("jsonwebtoken"), User=require("../models/User");
const tokenFor=u=>jwt.sign({id:u._id,role:u.role},process.env.JWT_SECRET,{expiresIn:"7d"});
router.post("/register",async(req,res)=>{
 try{
  const {name,email,password}=req.body;
  if(!name||!email||!password)return res.status(400).json({message:"Name, email and password are required"});
  if(password.length<8)return res.status(400).json({message:"Password must be at least 8 characters"});
  const normalized=email.trim().toLowerCase();
  if(await User.findOne({email:normalized}))return res.status(409).json({message:"Email already registered"});
  const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12),role:"citizen"});
  res.status(201).json({message:"Registration successful",token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email,role:user.role}});
 }catch(e){res.status(500).json({message:"Registration failed"});}
});
router.post("/login",async(req,res)=>{
 try{
  const user=await User.findOne({email:(req.body.email||"").trim().toLowerCase()}).select("+password");
  if(!user||!await bcrypt.compare(req.body.password||"",user.password))return res.status(401).json({message:"Incorrect email or password"});
  res.json({message:"Login successful",token:tokenFor(user),user:{id:user._id,name:user.name,email:user.email,role:user.role}});
 }catch(e){res.status(500).json({message:"Login failed"});}
});
const {protect}=require("../middleware/auth");
router.get("/me",protect,(req,res)=>res.json({user:{id:req.user._id,name:req.user.name,email:req.user.email,role:req.user.role}}));
module.exports=router;
