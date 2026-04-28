// src/utils/haversine.js
// userLocation and donationLocation are objects { lat, lng } or arrays [lng, lat]
function toRad(n){ return n * Math.PI / 180; }

function haversine(a, b) {
  // accept array [lng,lat] or {lat,lng}
  let lat1, lon1, lat2, lon2;
  if (Array.isArray(a)) { lon1 = a[0]; lat1 = a[1]; } else { lat1 = a.lat; lon1 = a.lng; }
  if (Array.isArray(b)) { lon2 = b[0]; lat2 = b[1]; } else { lat2 = b.lat; lon2 = b.lng; }

  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const radLat1 = toRad(lat1);
  const radLat2 = toRad(lat2);

  const aHarv = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.sin(dLon/2) * Math.sin(dLon/2) * Math.cos(radLat1) * Math.cos(radLat2);
  const c = 2 * Math.atan2(Math.sqrt(aHarv), Math.sqrt(1-aHarv));
  return R * c;
}

module.exports = haversine;
