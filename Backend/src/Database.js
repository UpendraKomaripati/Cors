const mongoose=require("mongoose")

const DBconnect= async()=>{
    try{
       await mongoose.connect("mongodb://localhost:27017/DataBase")
       console.log("Database is connected")

    }
    catch(error){
        res.send({message:"someting error in database",error})

    }
}
module.exports={DBconnect}