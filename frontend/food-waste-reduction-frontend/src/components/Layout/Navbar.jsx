import React from 'react'
import { Link } from 'react-router-dom'
import { getCurrentUser, logout } from '../../services/authService'


export default function Navbar(){
const user = getCurrentUser()
return (
<nav className="bg-white shadow">
<div className="container mx-auto p-3 flex justify-between items-center">
<Link to="/" className="font-bold text-lg">FoodDonate</Link>
<div className="flex items-center gap-3">
<Link to="/donations" className="hover:underline">Donations</Link>
{user ? (
<>
<Link to="/dashboard" className="hover:underline">Dashboard</Link>
{user.role === 'donor' && <Link to="/donations/create" className="hover:underline">Create</Link>}
<button className="ml-2 text-sm text-red-600" onClick={()=>{ logout(); window.location.href='/'}}>Logout</button>
</>
) : (
<>
<Link to="/login" className="hover:underline">Login</Link>
<Link to="/register" className="hover:underline">Register</Link>
</>
)}
</div>
</div>
</nav>
)
}