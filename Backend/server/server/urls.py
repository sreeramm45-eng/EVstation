from django.urls import path
from django.conf.urls.static import static
from django.conf import settings
from server import views
urlpatterns = [
    # # -----------------------------------------------------------------------------------
    # # Admin side
    # # -----------------------------------------------------------------------------------
    path('District/', views.District),
    path('DeleteDistrict/<int:did>/', views.DeleteDistrict),
    path('EditDistrict/<int:eid>/', views.EditDistrict),
    
    path('Place/', views.Place),
    path('DeletePlace/<int:did>/', views.DeletePlace),
    path('EditPlace/<int:eid>/', views.EditPlace),
    path("PlaceByDistrict/<int:district_id>/", views.PlaceByDistrict),
    
    path('Category/', views.Category),
    path('DeleteCategory/<int:did>/', views.DeleteCategory),
    path('EditCategory/<int:eid>/', views.EditCategory),
    
    path('SubCategory/', views.SubCategory),
    path("Sub_Category/<int:cid>/", views.Sub_Category),
    path('DeleteSubCategory/<int:did>/', views.DeleteSubCategory),
    path('EditSubCategory/<int:eid>/', views.EditSubCategory),
    
    path("StationList/", views.StationList),
    path("StationApprove/<int:id>/", views.StationApprove),
    path("StationReject/<int:id>/", views.StationReject),
    
    
    path("ChargerList/", views.ChargerList),
    path("ChargerApprove/<int:id>/", views.ChargerApprove),
    path("ChargerReject/<int:id>/", views.ChargerReject),
    path("BookingList/<int:sid>/", views.BoookingList),
    
    path("AllFeedbackList/", views.AllFeedbackList),
    
    path("admin_dashboard_counts/", views.admin_dashboard_counts),
    # # --------------------------------------------------------------------------------
    # # Guest Side
    # # --------------------------------------------------------------------------------
    path('UserRegister/', views.User),
    path('StationRegister/', views.Station),
    path('Login/', views.Login),
    # # # --------------------------------------------------------------------------------
    # # # User Side
    # # # --------------------------------------------------------------------------------
    path('UserDetails/<int:uid>/', views.UserDetails),
    path('EditUser/<int:uid>/', views.EditUser),
    path('ChangePasswordUser/<int:uid>/', views.ChangePasswordUser),
    
    path('SearchStations/', views.SearchStations),
    path('CreateBooking/', views.CreateBooking),
    path("GetBookedSlots/", views.GetBookedSlots),
    path("GetBookingSummary/<int:id>/", views.GetBookingSummary),
    path("SaveBookingAmount/", views.SaveBookingAmount),
    path("GetBookingAmount/<int:booking_id>/", views.GetBookingAmount),
    path("CompletePayment/<int:booking_id>/", views.CompletePayment),\
        
    path("UserBookingList/<int:user_id>/", views.UserBookingList),
    path("StartCharging/<int:booking_id>/", views.StartCharging),
    path("EndCharging/<int:booking_id>/", views.EndCharging),
    path("BookingReceipt/<int:booking_id>/", views.BookingReceipt),
    path("get_booking_count/", views.get_booking_count),
    path("get_station_count/", views.get_station_count),
    path("get_station_count/", views.get_station_count),
    path("get_chargers_count/", views.get_chargers_count),
    
    path("add_feedback/", views.add_feedback),
    path("feedbackList/<int:uid>/", views.feedbackList),
    # # --------------------------------------------------------------------------------
    # # CATERING Side
    # # --------------------------------------------------------------------------------
    path('StationDetails/<int:sid>/', views.StationDetails),
    path('EditStation/<int:sid>/', views.EditStation),
    path('ChangePasswordStation/<int:sid>/', views.ChangePasswordStation),
    
    path('AddCharger/', views.AddCharger),
    path('ApprovedChargerList/', views.ApprovedChargerList),
    
    path("forgot_password/", views.ForgotPassword),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL,
                          document_root=settings.MEDIA_ROOT)
