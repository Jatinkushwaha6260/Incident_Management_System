
import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  line: { type: String },
  pincode: { type: String },
  city: { type: String },
  country: { type: String }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  address: addressSchema,
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date }
}, { timestamps: true });

export default mongoose.model('User', userSchema);





















/*
--- FILE: models/User.js ---
import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  line: { type: String },
  pincode: { type: String },
  city: { type: String },
  country: { type: String }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  address: addressSchema,
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date }
}, { timestamps: true });

export default mongoose.model('User', userSchema);

*/