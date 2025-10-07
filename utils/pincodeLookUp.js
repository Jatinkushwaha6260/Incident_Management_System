


/*
//--- FILE: utils/pincodeLookup.js ---
import axios from 'axios';

// This helper tries to fetch city & country for a given pincode using public APIs.
// It first attempts india post API (api.postalpincode.in) for Indian pincodes.
// If that fails it returns null and caller should handle fallback.

export async function lookupPincode(pincode) {
  if (!pincode) return null;
  try {
    // India Post API
    //const res = await axios.get(https://api.postalpincode.in/pincode/${pincode});
    const res = await axios.get(`https://api.postalpincode.in/pincode/${pincode}`);

    const data = res.data;
    if (Array.isArray(data) && data[0].Status === 'Success') {
      const postOffice = data[0].PostOffice && data[0].PostOffice[0];
      if (postOffice) {
        return { city: postOffice.District, country: postOffice.Country };
      }
    }
  } catch (err) {
    // ignore and fallback
  }
  return null;
}

*/



import axios from 'axios';

// This helper tries to fetch city & country for a given pincode using public APIs.
// It first attempts India Post API (api.postalpincode.in) for Indian pincodes.
// If that fails it returns null and caller should handle fallback.

export async function lookupPincode(pincode) {
  if (!pincode) return null;
  try {
    // India Post API
    const res = await axios.get(`https://api.postalpincode.in/pincode/${pincode}`);
    const data = res.data;
    if (Array.isArray(data) && data[0].Status === 'Success') {
      const postOffice = data[0].PostOffice && data[0].PostOffice[0];
      if (postOffice) {
        return { city: postOffice.District, country: postOffice.Country };
      }
    }
  } catch (err) {
    // ignore and fallback
    console.log("Error fetching pincode:", err.message);

  }
  return null;
}

