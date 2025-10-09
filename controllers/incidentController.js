
import { validationResult } from 'express-validator';
import Incident from '../models/incidentModel.js';
import User from "../models/userModel.js";
import { generateUniqueIncidentId } from '../utils/generateIncidentId.js';

export const createIncident = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  // reporter id jo token se aa rahi hai

  // check user already exist in DB
  const existingUser = await User.findById(req.user._id);
 
  if(!existingUser){
    return res.status(404).json({ error: "Reporter not found" });

  }

  const {details, priority,status} = req.body;
  try {
    const incidentId = await generateUniqueIncidentId();
    const incident = new Incident({
      incidentId,
      details,
      priority,
      status,
      

      // auto fill reporter details
      
       reporter: existingUser._id,
       reporterName: existingUser.name,
       email: existingUser.email,
       phone: existingUser.phone,
       password: existingUser.password
    });

    await incident.save();
    res.status(201).json(incident);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const listIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({ reporter: req.user._id }).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getIncident = async (req, res) => {
  try {
    const incidentId= req.params.id;
    console.log(incidentId);
    const reporter=req.user._id;
    console.log(reporter)

    const incident = await Incident.findOne({
       _id: req.params.id ,
        reporter: req.user._id
      
    });
    
    if (!incident) return res.status(404).json({ error: 'Incident not found' });
    res.json(incident);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const updateIncident = async (req, res) => {
  const { details, priority, status } = req.body;
  try {
    const incidentId= req.params.id;
    console.log(incidentId);
    const reporter=req.user._id;
    console.log(reporter);

    const incident = await Incident.findOne({ 
      _id: req.params.id ,
       reporter: req.user._id 
      });

    if (!incident) return res.status(404).json({ error: 'Incident not found' });
    if (incident.status === 'Closed') return res.status(400).json({ error: 'Closed incidents cannot be edited' });

    if (details) incident.details = details;
    if (priority) incident.priority = priority;
    if (status) incident.status = status;

    await incident.save();
    res.json(incident);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};




















