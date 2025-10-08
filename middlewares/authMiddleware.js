//--- FILE: middlewares/auth.js ---
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

export const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ error: 'Not authorized' });
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
     // console.log("Decoded token:", decoded); 
    const user = await User.findById(decoded.userId).select('-password');
   // console.log(user);
    if (!user) return res.status(401).json({ error: 'Invalid token' });
    req.user = user;
    next();
  } catch (err) {
      console.error("JWT Error:", err.message);
    return res.status(401).json({ error: 'Not authorized' });
  }
};



