import React from 'react'
import { Link } from 'react-router-dom'


export default function Home(){
return (
<div className="text-center py-12">
<h1 className="text-3xl font-bold mb-4">Welcome to FoodDonate</h1>
<p className="mb-6">Find, reserve, and deliver surplus food quickly.</p>
<div className="flex justify-center gap-4">
<Link to="/donations" className="px-4 py-2 bg-blue-600 text-white rounded">Browse Donations</Link>
<Link to="/register" className="px-4 py-2 bg-green-600 text-white rounded">Create account</Link>
</div>
</div>
)
}