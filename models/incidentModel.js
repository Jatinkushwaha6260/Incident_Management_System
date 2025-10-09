
import mongoose from 'mongoose';

const incidentSchema = new mongoose.Schema({
  incidentId: { type: String, required: true, unique: true },
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reporterName: { type: String, required: true },
  details: { type: String, required: true },
  reportedAt: { type: Date, default: Date.now },
  priority: { type: String, enum: ['High','Medium','Low'], default: 'Low' },
  status: { type: String, enum: ['Open','In Progress','Closed'], default: 'Open' },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Incident', incidentSchema);

