import React from 'react'
import { Route, Routes } from 'react-router'
import StationHomePage from '../station/pages/StationHomePage/StationHomePage'
import StationMyProfile from '../station/pages/StationMyProfile/StationMyProfile'
import StationEditProfile from '../station/pages/StationEditProfile/StationEditProfile'
import StationChangePassword from '../station/pages/StationChangePassword/StationChangePassword'
import AddCharger from '../station/pages/AddCharger/AddCharger'
import ApprovedChargerList from '../station/pages/ApprovedChargerList/ApprovedChargerList'
import BookingList from '../station/pages/BookingList/BookingList'
// import BystanderViewRequest from '../bystander/pages/BystanderViewRequest/BystanderViewRequest'
// import BystanderViewFeedback from '../bystander/pages/BystanderViewFeedback/BystanderViewFeedback'
// import PostComplaint from '../bystander/pages/PostComplaint/PostComplaint'
// import ComplaintList from '../bystander/pages/ComplaintList/ComplaintList'

const StationRoutes = () => {
  return (
     <Routes>
      {/* /bystander/bystander_home */}
      <Route path="station_home" element={<StationHomePage />} />
      <Route path="station_profile" element={<StationMyProfile />} />
      <Route path="station_edit_Profile" element={<StationEditProfile />} />
      <Route path="station_change_password" element={<StationChangePassword/>} />

      <Route path="add_charger" element={<AddCharger/>} />
      <Route path="approved_charger_list" element={<ApprovedChargerList/>} />
      <Route path="booking_list" element={<BookingList />} />
    </Routes>
  )
}

export default StationRoutes