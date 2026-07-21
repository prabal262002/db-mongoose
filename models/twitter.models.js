const mongoose = require('mongoose');

const twitterSchema = new mongoose.Schema({
    profilePicUrl : String,
    fullName : String,
    userName : String,
    bio : String,
    companyName : String,
    city : String,
    portfolioLink : String,
    handle : String,
    followers : Number,
    following : Number,
    isOnline : { type: Boolean, default: false },
});

const Twitter = mongoose.model('Twitter', twitterSchema);
module.exports = Twitter;