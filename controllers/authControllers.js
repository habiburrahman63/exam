const User = require("../model/userSchema")


const registrationController = async(req, res) => {
    const {username, password, confirmPassword, email} = req.body

    let existingUser = await User.findOne({email:email})
    if(existingUser){
        return res.send({success:false, message:"Email already Exist"})
    }

    if(password !== confirmPassword){
        return res.send({message: "Invalid password"})
    }

  

    let user = new User({
        username:username,
        password:password,
        email:email
    })

    user.save()

    return res.send({
        Success : true,
        message:"Registration Successfully Done"
    })

}

const getProfile = async(req, res) =>{
let data  = await User.find({})

res.send({
    success:true,
    message : "All Profile",
    data:data
})
}


module.exports = {registrationController, getProfile}