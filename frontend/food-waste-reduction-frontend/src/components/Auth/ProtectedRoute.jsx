import React from 'react'
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../../services/authService'


export default function ProtectedRoute({ children, roles }){
const user = getCurrentUser()
if (!user) return <Navigate to="/login" replace />
if (roles && !roles.includes(user.role)) return <div className="max-w-md mx-auto p-6 bg-white rounded">Forbidden</div>
return children
}