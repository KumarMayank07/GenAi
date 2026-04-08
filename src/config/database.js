//mongoose pkg connect express server and mongodb db..
const mongoose=require("mongoose")

async function connectToDb(){
    try{
        await mongoose.connect(process.env.Mongo_Uri)
        console.log("connected to db")
    }
    catch(err){
        console.log(err)
    }
}

module.exports=connectToDb