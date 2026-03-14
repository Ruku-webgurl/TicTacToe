import express from 'express'
import User from '../models/userSchema.js'
import createToken from '../utils/createToken.js'
import bcrypt from 'bcrypt'

const router = express.Router()

router.post('/register', async (req, res) => {
 const {username, email, password, } = req.body;
    
   if (!username || !email || !password){
    throw new Error ("Please fill all the inputs.");
   }
   const userExists = await User.findOne({ email });
   if(userExists) res.status(400).send("User already exists")

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({username, email, password: hashedPassword })

    try {
        await newUser.save()
        createToken(res, newUser._id)

        res
        .status(201)
        .json({
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email,
            

        })
       
    } catch (error){
        console.error(error)
        res.status(400)
        throw new Error("Invalid user data")
    }


})

router.post('/login', async (req, res) => {
    const {email, password} = req.body

    const existingUser = await User.findOne({email})

    if (!existingUser) {
        return res.status(400).json({ message: "User not found" })
    }

    const isPasswordValid = await bcrypt.compare(password, existingUser.password)

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid password" })
    }

    createToken(res, existingUser._id)

    res.status(200).json({
        _id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
    })
})

router.get('/logout', async (req, res) => {
      res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0),
    })
    res.status(200).json({ message: "Logout successfully" })
})

export default router

