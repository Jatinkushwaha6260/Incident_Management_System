


//--- FILE: utils/generateIncidentId.js ---
import Incident from '../models/incidentModel.js';

export async function generateUniqueIncidentId() {
  const year = new Date().getFullYear();
  // Try until unique (should be quick because space is large)
  while (true) {
    const rand = Math.floor(10000 + Math.random() * 90000); // 5-digit
 
    const id = `FW${rand}${year}`;

    const exists = await Incident.findOne({ incidentId: id }).lean();
    if (!exists) {
      return id
    }
  }
}

