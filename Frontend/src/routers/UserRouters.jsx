import React from 'react'
import UserHomePage from '../user/pages/UserHomePage/UserHomePage'
import { Route, Routes } from 'react-router'
import UserProfile from '../user/pages/UserProfile/UserProfile'
import EditUserProfile from '../user/pages/UserEditProfile/EditUserProfile'
import UserChangePassword from '../user/pages/UserChangePassword/UserChangePassword'
import UserFeedback from '../user/pages/UserFeedback/UserFeedback'
import UserFeedbackList from '../user/pages/UserFeedbackList/UserFeedbackList'
import SearchStations from '../user/pages/SearchStations/SearchStations'
import BookSlot from '../user/pages/BookSlot/BookSlot'
import BookingSummary from '../user/pages/BookingSummary/BookingSummary'
import PaymentGateway from '../user/pages/PaymentGateway/PaymentGateway'
import PaymentSuccess from '../user/pages/PaymentSuccess/PaymentSuccess'
import ViewBookings from '../user/pages/ViewBookings/ViewBookings'
import BookingReceipt from '../user/pages/BookingReceipt/BookingReceipt'

const UserRouters = () => {
  return (
    <Routes>
      {/* /user/user_home */}
      <Route path="user_home" element={<UserHomePage />} />
      <Route path="user_profile" element={<UserProfile />} />
      <Route path="edit_profile" element={<EditUserProfile />} />
      <Route path="change_password" element={<UserChangePassword />} />

      <Route path="search_stations" element={<SearchStations />} />
      <Route path="book_slot/:id" element={<BookSlot />} />
      <Route path="booking-summary/:id" element={<BookingSummary />} />
      <Route path="payment-gateway/:id" element={<PaymentGateway />} />
      <Route path="payment-success/:id" element={<PaymentSuccess />} />
      <Route path="view-bookings" element={<ViewBookings />} />
      <Route path="booking-receipt/:id" element={<BookingReceipt />} />

      <Route path="post_feedback" element={<UserFeedback />} />
      <Route path="feedback_list" element={<UserFeedbackList />} />
    </Routes>
  )
}

export default UserRouters