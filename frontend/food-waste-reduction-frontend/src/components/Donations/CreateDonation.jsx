import React, { useState, useRef } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})


function LocationPicker({ position, setPosition }){
useMapEvents({
click(e){ setPosition({ lat: e.latlng.lat, lng: e.latlng.lng }) }
})
return null
}

export default function CreateDonation(){
const [form, setForm] = useState({ title:'', description:'', category:'cooked', servings:1, quantityUnit:'servings', expiryTime:'', lat:'', lng:'' })
const [image, setImage] = useState(null)
const [position, setPosition] = useState(null)
const navigate = useNavigate()


function updatePositionToForm(pos){
if (!pos) return
setForm(f => ({ ...f, lat: pos.lat, lng: pos.lng }))
}

React.useEffect(()=>{ updatePositionToForm(position) }, [position])


async function handleSubmit(e){
e.preventDefault()
try{
const data = new FormData()
data.append('title', form.title)
data.append('description', form.description)
data.append('category', form.category)
data.append('servings', form.servings)
data.append('quantityUnit', form.quantityUnit)
data.append('expiryTime', form.expiryTime)
data.append('location[lat]', form.lat)
data.append('location[lng]', form.lng)
if (image) data.append('image', image)

    await api.post('/donations', data, { headers: { 'Content-Type': 'multipart/form-data' } })
alert('Donation created')
navigate('/donations')
}catch(err){
alert(err.response?.data?.message || 'Create failed')
}
}

return (
<div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
<h2 className="text-xl mb-4">Create Donation</h2>
<form onSubmit={handleSubmit}>
<input required className="w-full p-2 border rounded mb-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
<textarea required className="w-full p-2 border rounded mb-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
<div className="grid grid-cols-2 gap-2 mb-2">
<input className="p-2 border rounded" placeholder="Servings" type="number" value={form.servings} onChange={e=>setForm({...form,servings:e.target.value})} />
<select className="p-2 border rounded" value={form.quantityUnit} onChange={e=>setForm({...form,quantityUnit:e.target.value})}>
<option value="servings">servings</option>
<option value="kg">kg</option>
<option value="liters">liters</option>
</select>
</div>


<input type="datetime-local" required className="w-full p-2 border rounded mb-2" value={form.expiryTime} onChange={e=>setForm({...form,expiryTime:e.target.value})} />


<div className="mb-2">
<div className="text-sm mb-1">Pick location (click on map)</div>
<MapContainer center={[12.9716,77.5946]} zoom={13} style={{ height: 300 }}>
<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
<LocationPicker position={position} setPosition={setPosition} />
{position && <Marker position={[position.lat, position.lng]} />}
</MapContainer>
<div className="grid grid-cols-2 gap-2 mt-2">
<input placeholder="Latitude" className="p-2 border rounded" value={form.lat} onChange={e=>setForm({...form,lat:e.target.value})} />
<input placeholder="Longitude" className="p-2 border rounded" value={form.lng} onChange={e=>setForm({...form,lng:e.target.value})} />
</div>
</div>


<label className="block mb-2">Image
<input type="file" accept="image/*" onChange={e=>setImage(e.target.files[0])} />
</label>


<button className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded">Create</button>
</form>
</div>
)
}