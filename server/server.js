require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.get("/api/health", (req,res)=>res.json({success:true,message:"BinBridge API is running"}));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/reports", require("./routes/reports"));
app.use((req,res)=>res.status(404).json({message:"Route not found"}));
const port = process.env.PORT || 5000;
connectDB().then(()=>app.listen(port,()=>console.log(`BinBridge API running on port ${port}`)))
.catch(err=>{console.error("MongoDB connection failed:",err.message);process.exit(1);});
