const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"user name already exist"],
        required:[true,"Usern name  is required"]
    },
    email:{
        type:String,
        unique:[true,"Email aleready exist"],
        required:[true,"Email is required"]
    },
    password:{
        type:String,
        unique:[true,"Password aleready exist"],
        required:[true,"Password is required"]
    },
    bio:String,
    profileImage:{
        type:String,
        default:"https://ik.imagekit.io/Somesh24/profile.jpg",
    }
})

const newModel = mongoose.model("users",userSchema)

module.exports = newModel