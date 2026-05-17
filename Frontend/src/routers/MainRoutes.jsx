  import React from 'react'
  import { Route, Routes, Navigate } from 'react-router-dom'
  import AdminRoutes from './AdminRoutes';
  import GuestRoutes from './GuestRoutes';
  import UserRouters from './UserRouters';
  import StationRoutes from './StationRoutes';

  const MainRoutes = () => {
    return (
      <Routes>
          <Route path="/" element={<Navigate to="/guest" replace />} />
          <Route path='/admin/*' element={<AdminRoutes />} />
          <Route path='/guest/*' element={<GuestRoutes />} />
          <Route path='/station/*' element={<StationRoutes />} />
          <Route path='/user/*' element={<UserRouters />} />
      </Routes>
    )
  }

  export default MainRoutes;