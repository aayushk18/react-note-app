import { generateToken } from "../utils/generatetoken.js";
import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";



export const signup = async (req, res) => {



    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }




    try {
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }
        const user = await User.findOne({ email })
console.log(user);

        if (user) return res.status(400).json({ message: "Email already exist" });

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        })
        if (newUser) {
            generateToken(newUser._id, res)
            await newUser.save();


            res.status(201).json({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
             

            })
        } else {
            res.status(400).json({ message: "Invalid user data" })
        }
    } catch (error) {
        console.log("Error in signup controller", error.message)
        res.status(500).json({ message: "Internal server Error" })

    }
}

export const login = async (req, res) => {
    const { email, password } = req.body
    console.log(req.body)
    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ message: "Invalid Email or Password !!" })
        }

        const IsPassCorrect = await bcrypt.compare(password, user.password)
        if (!IsPassCorrect) {
            return res.status(400).json({ message: "Invalid Email or Password !!" })
        }

        generateToken(user._id, res)
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
         
        })



    } catch (error) {
        console.log("Error in login Controller", error.message)
        res.status(500).json({ message: "Internal Server Error" })

    }
}

export const logout = (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 })
        res.status(200).json({ message: "Logged Out Successfully!!" })
        console.log("Logged Out Successfully!!")
    } catch (error) {
        console.log("Error in Logout Controller", error.message)
        res.status(500).json({ message: "Internal server error" })

    }
}

export const updateProfile = async (req, res) => {
    try {
        const { fullName , email , oldPassword , newPassword ,  } = req.body;
        const userId = req.user._id;

        const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }


    if (newPassword) {
        if (!oldPassword) {
          return res
            .status(400).json({ message: "Old password is required" });
        }
  
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
          return res
            .status(400).json({ message: "Old password is incorrect" });
        }
  
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
      }


      if (email && email !== user.email) {
        const emailExists = await User.findOne({ email });
        if (emailExists) {
          return res.status(400).json({ message: "Email already exists" });
        }
        user.email = email;
      }

   
    if (fullName) {
      user.fullName = fullName;
    }

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
        

      

    } catch (error) {
        console.log("error in update profile controller:", error)
        res.status(500).json({ message: "Internal server error" })

    }
}

export const checkAuth = (req, res) => {
    try {
        res.status(200).json(req.user)
    } catch (error) {
        console.log("error in check Auth controller", error.message)
        res.status(500).json({ message: "Internal server error" })
    }
}
