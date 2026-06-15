const mongoose = require("mongoose")
const dns = require("dns")

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])


function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("✔ Database is connected successfully");   
    })
    .catch((err)=>{
        console.log(" ⚔ Database is not connected");
        console.error(err); // This prints the exact system error code
        process.exit(1)
    })
}


module.exports = connectToDB