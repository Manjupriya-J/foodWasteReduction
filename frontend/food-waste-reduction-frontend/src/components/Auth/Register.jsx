import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../../services/authService'
import { connectAfterAuth } from '../../services/socket'


export default function Register(){
const [form, setForm] = useState({ name:'', email:'', password:'', role:'donor', phone:'' })
const navigate = useNavigate()


async function handleSubmit(e){
e.preventDefault()
try{
const user = await register({ ...form })
connectAfterAuth(localStorage.getItem('token'))
navigate('/donations')
}catch(err){
alert(err.response?.data?.message || 'Register failed')
}
}


return (
<div className="max-w-md mx-auto bg-white p-6 rounded shadow">
<h2 className="text-xl font-semibold mb-4">Register</h2>
<form onSubmit={handleSubmit}>
<input className="w-full p-2 border rounded mb-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
<select className="w-full p-2 border rounded mb-2" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
<option value="donor">Donor</option>
<option value="volunteer">Volunteer</option>
<option value="ngo">NGO</option>
</select>
<input type="password" className="w-full p-2 border rounded mb-2" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
<button className="mt-3 w-full p-2 bg-green-600 text-white rounded">Create account</button>
</form>
</div>
)
}