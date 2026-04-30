const mongoose = require("mongoose")

const {Schema} = mongoose

const userSchema = new Schema({
    username:{
        type:String,
        
    },
    email:{
    type: String,
    required: [true, 'Email address is required'], // Enforces d presence
    unique: true,                                  // Prevents duplicate emails
    lowercase: true,                               // Converts input to lowercase before saving
    trim: true,                                    // Removes whitespace from both ends
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 
      'Please fill a valid email address'          // Regex validation for format
    ]

    },
    password:{
        type:String,
        required: [true, 'Email address is required'], 
    },
    // confirmPassword:{
    //     type:String,
    //     required: [true, 'Email address is required'], 
    // }
})

module.exports = mongoose.model("User", userSchema)