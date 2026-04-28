import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../services/authService'
import { connectAfterAuth } from '../../services/socket'


export default function Login(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [loading, setLoading] = useState(false)
const navigate = useNavigate()


async function handleSubmit(e){
e.preventDefault()
try{
setLoading(true)
const user = await login(email, password)
connectAfterAuth(localStorage.getItem('token'))
// join room
const socket = await import('../../services/socket')
socket.getSocket?.()?.emit?.('join', user.id)
navigate('/donations')
}catch(err){
alert(err.response?.data?.message || 'Login failed')
}finally{ setLoading(false) }
}


return (
<div className="max-w-md mx-auto bg-white p-6 rounded shadow">
<h2 className="text-xl font-semibold mb-4">Login</h2>
<form onSubmit={handleSubmit}>
<label className="block mb-2">Email
<input className="w-full p-2 border rounded" value={email} onChange={e=>setEmail(e.target.value)} />
</label>
<label className="block mb-2">Password
<input type="password" className="w-full p-2 border rounded" value={password} onChange={e=>setPassword(e.target.value)} />
</label>
<button className="mt-3 w-full p-2 bg-blue-600 text-white rounded" disabled={loading}>{loading? 'Signing in...':'Sign in'}</button>
</form>
</div>
)
}