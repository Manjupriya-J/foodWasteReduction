import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import DonationCard from './DonationCard'


export default function DonationList(){
const [donations, setDonations] = useState([])
const [coords, setCoords] = useState({ lat: 12.9716, lng: 77.5946 }) // default (Bengaluru)


useEffect(()=>{
navigator.geolocation?.getCurrentPosition((p)=>{
setCoords({ lat: p.coords.latitude, lng: p.coords.longitude })
}, ()=>{}, { timeout: 5000 })
},[])


useEffect(()=>{
async function fetchNearby(){
try{
const res = await api.get('/donations/nearby', { params: { lat: coords.lat, lng: coords.lng, radiusKm: 10 } })
setDonations(res.data)
}catch(err){ console.error(err) }
}
fetchNearby()
},[coords])


return (
<div>
<h2 className="text-xl font-semibold mb-4">Nearby Donations</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
{donations.length ? donations.map(d => <DonationCard key={d._id} donation={d} />) : <p>No nearby donations.</p>}
</div>
</div>
)
}