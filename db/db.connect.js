const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]); 
const mongoose = require('mongoose');
require('dotenv').config();

const mongoURI = process.env.MONGODB;

const initializeDataBase = async() =>{

await mongoose.connect(mongoURI).then(() => {
    console.log('Connected to DB');
}).catch((err) => {
    console.log('Error connecting to DB', err);
});
}

module.exports = { initializeDataBase };