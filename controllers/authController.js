
import bcrypt from 'bcrypt';

import { validationResult } from 'express-validator';
import User from '../models/userModel.js';
import { lookupPincode } from '../utils/pincodeLookUp.js';
import crypto from 'crypto';
import genToken from "../utils/token.js";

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

    const token = await genToken(user);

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

    //  In production, send token via email to user. For assignment we return token in response.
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


