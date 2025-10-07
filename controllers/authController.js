
/*
import User from "../models/userModel.js"
import bcrypt from "bcrypt"
import genToken from "../utils/token.js"

export const signUp = async (req,res) => {
    try{
        const {fullName,email,password,mobile,role} = req.body
        let user = await User.findOne({email})
        if(user){
            return res.status(400).json({message: "user already exist"})
        }
        if(password.length<6){
            return res.status(400).json({message:"password must be at least 6 charactor" })
        }
        if(mobile.length<10){
             return res.status(400).json({message:"mobile number must be at least 10 digits" })
        }

        const hashedPassword = await bcrypt.hash(password,10)
         user = await User.create({
            fullName,
            email,
            role,
            mobile,
            password:hashedPassword
         })

        
        const token = await genToken(user._id)

        res.cookie("token",token,{
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000,
            httpOnly:true
        })


          return res.status(201).json(user , {
            message: "Account created successfully.",
            success: true
        })

        

    }catch(error){
        return res.status(500).json(`sign up error ${error}`)

    }
}

export const signIn = async (req,res) => {
    try{
        const {email,password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"user does not exist"})
        }
        const isMatch = bcrypt.compare(password , user.password)
        if(!isMatch){
            return res.status(400).json({message:"incorrect password"})
        }

        const token = await genToken(user._id)

        res.cookie("token",token,{
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000,
            httpOnly:true

        })

        return res.status(200).json(user)

    }catch(error){
        return res.status(500).json(`sign In error ${error}`)

    }
}

export const signOut  = async (req,res) => {
    try{
        res.clearCookie("token")
        return res.status(200).json({message:"log out successfully"})

    }catch(error){
        return res.status(500).json(`sign out error ${error}`)

    }
}
*/



//--- FILE: controllers/authController.js ---
import bcrypt from 'bcrypt';

import { validationResult } from 'express-validator';
import User from '../models/userModel.js';
import { lookupPincode } from '../utils/pincodeLookUp.js';
import crypto from 'crypto';
import genToken from "../utils/token.js"

//const signToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

export const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, phone, password, address } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ error: 'Email already registered' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

        // Auto-fill city & country via pincode lookup if provided and missing
    let addr = address || {};
    if (addr.pincode && (!addr.city || !addr.country)) {
      const loc = await lookupPincode(addr.pincode);
      if (loc) {
        addr.city = addr.city || loc.city;
        addr.country = addr.country || loc.country;
      }
    }

    user = new User({ name, email, phone, password: hashed, address: addr });
    await user.save();

    const token = await genToken(user._id);

       res.cookie("token",token,{
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000,
            httpOnly:true
        })

         

         return res.status(201).json({
        user,
        token,
        success: true,
        message: "Account created successfully"     
});


    // res.status(201).json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};


export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });
    const token = await genToken(user._id);

      res.cookie("token",token,{
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000,
            httpOnly:true

        })

    // res.json({ token });
    //return res.status(200).json({user,token})
    return res.status(200).json({
        user,
        token,
        success: true,
        message: "User Login successfully"      
});



  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(200).json({ message: 'If the email exists, a reset token has been generated' });

     const token = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    // NOTE: In production, send token via email to user. For assignment we return token in response.
    res.json({ message: 'Reset token generated', resetToken: token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ error: 'Invalid or expired token' });
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.json({ message: 'Password reset successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};


