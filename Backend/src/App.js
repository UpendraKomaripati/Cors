const express = require("express")
const app = express();
const cors=require("cors")
app.use(express.json());
const {DBconnect}=require("../src/Database")


app.use(cors());


app.get('/api/hello',(req,res)=>{
    res.json({ message: "successfully completed" });

})
app.get("/api/upendra",(req,res)=>{
    res.json({message:"Hi Im upendra"})
})

DBconnect()
.then(() => {
  app.listen(5000, () => {
    console.log("server is started");
  });
})
.catch((error) => {
  console.log("something error in database", error);
});

