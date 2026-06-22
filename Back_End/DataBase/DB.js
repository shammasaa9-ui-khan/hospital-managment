require('dotenv').config();
const mongoose =require('mongoose');


const ToConnectDB =async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connect Succesfull');
        
        
    } catch (error) {
        console.log("Connection failed:error");
        process.exit(1);
        
        
    }
};
module.exports = ToConnectDB;