import React from "react";
import { Route, Routes } from "react-router-dom";
import Dashboard from "../admin/dashboard/Dashboard";
import District from "../admin/pages/District/District";
import Category from "../admin/pages/Category/Category";
import Place from "../admin/pages/Place/Place";
import SubCategory from "../admin/pages/SubCategory/SubCategory";
import AllFeedbackList from "../admin/pages/AllFeedbackList/AllFeedbackList";
import StationVerificationList from "../admin/pages/StationVerificationList/StationVerificationList";
import ChargingVerificationList from "../admin/pages/ChargingVerificationList/ChargingVerificationList";

const AdminRoutes = () => {
  return (
    <Routes>
      {/* /admin/register */}
      <Route path="admin_home" element={<Dashboard />} />
      <Route path="district" element={<District />} />
      <Route path="place" element={<Place />} />
      <Route path="category" element={<Category />} />
      <Route path="sub_category" element={<SubCategory />} />
      <Route path="station_list" element={<StationVerificationList />} />
      <Route path="charger_list" element={<ChargingVerificationList />} />
      <Route path="all_feedback" element={<AllFeedbackList />} />
    </Routes>
  );
};

export default AdminRoutes;
