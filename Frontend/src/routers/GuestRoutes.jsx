import React from 'react'
import { Route, Routes } from 'react-router'
import User_Register from '../guest/pages/User_Register/User_Register'
import Login from '../guest/pages/Login/Login'
import GuestLayout from '../guest/layout/GuestLayout'
import Index from '../guest/pages/Index/Index'
import Station_Register from '../guest/pages/Station_Register/Station_Register'
import ForgotPassword from '../guest/pages/ForgotPassword/ForgotPassword' 
const GuestRoutes = () => {
  return (
    <Routes>
      <Route element={<GuestLayout />}>
      {/* /guest/register */}
      <Route index element={<Index />} />
      <Route path="user_register" element={<User_Register />} />
      <Route path="station_register" element={<Station_Register />} />
      <Route path="login" element={<Login />} />
      <Route path="forgot_password" element={<ForgotPassword />} />
      </Route>
    </Routes>
  )
}

export default GuestRoutes