from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from server.models import *
from django.db.models import Avg
import json
from decimal import Decimal
from datetime import datetime
from django.utils import timezone
from datetime import date
from django.db.models import Sum

# ---------- helper ----------
def clean(data):
    for item in data:
        item.update({k.split('__')[-1]: item.pop(k) for k in list(item.keys()) if '__' in k})
    return data


# # ---------------------------------------------------------------------------------
# ADMIN MODULE
# # ---------------------------------------------------------------------------------

# ---------- DISTRICT ----------
@csrf_exempt
def District(request):
    if request.method == 'POST':
        body = json.loads(request.body)          # read JSON
        name = body.get("name") 
        tbl_district.objects.create(district_name=name)
    data = list(tbl_district.objects.values())
    return JsonResponse({
        'data': data,
        'message': 'District successfully inserted'
    })
    

@csrf_exempt
def DeleteDistrict(request, did):
    tbl_district.objects.get(id=did).delete()
    data = list(tbl_district.objects.values())
    return JsonResponse({
        'data': data,
        'message': 'District successfully deleted'
    })
    
@csrf_exempt
def EditDistrict(request, eid):
    if request.method == 'PUT':
        body = json.loads(request.body)
        name = body.get("name") 
        
        # update district
        tbl_district.objects.filter(id=eid).update(
            district_name = name
        )
    data = list(tbl_district.objects.values())
    return JsonResponse({
        'data': data,
        'message': 'District successfully updated'
    })
    
# ---------- PLACE ----------
@csrf_exempt
def Place(request):
    if request.method == 'POST':
        # Convert request body JSON to Python dict
        body = json.loads(request.body)
        place_name = body.get('place_name')
        district_id = body.get('district_id')
        tbl_place.objects.create(
            place_name = place_name,
            district_id = district_id
        )
    data = tbl_place.objects.values('id','place_name','district_id','district__district_name')
    return JsonResponse({
        'data': clean(list(data)),
        'message': 'Place successfully inserted'
    })

@csrf_exempt
def DeletePlace(request, did):
    tbl_place.objects.get(id=did).delete()
    data = tbl_place.objects.values('id','place_name','district_id','district__district_name')
    return JsonResponse({
        'data': clean(list(data)),
        'message': 'Place successfully deleted'
    })

@csrf_exempt
def EditPlace(request, eid):
    if request.method == 'PUT':
        body = json.loads(request.body)
        tbl_place.objects.filter(id=eid).update(
            place_name=body.get('place_name'),
            district_id=body.get('district_id')
        )
    return JsonResponse({
        'message': 'Place successfully updated'
    })

@csrf_exempt
def PlaceByDistrict(request, district_id):
    data = tbl_place.objects.filter(district_id=district_id).values(
        "id",
        "place_name",
        "district_id",
        "district__district_name"
    )
    return JsonResponse({
        "data": clean(list(data))
    })

    
# ---------- CATEGORY ----------
@csrf_exempt
def Category(request):
    if request.method == 'POST':
        body = json.loads(request.body)
        category = body.get("category")
        tbl_category.objects.create(category_name = category)
    categoryData = list(tbl_category.objects.values())
    return JsonResponse({
        'categoryData': categoryData,
        'message': 'Category successfully inserted'
    })
    
@csrf_exempt
def DeleteCategory(request, did):
    tbl_category.objects.get(id=did).delete()
    categoryData = list(tbl_district.objects.values())
    return JsonResponse({
        'categoryData': categoryData,
        'message': 'Category successfully deleted'
    })
    
@csrf_exempt
def EditCategory(request, eid):
    if request.method == 'PUT':
        body = json.loads(request.body)
        category = body.get("category") 
        
        # update category
        tbl_category.objects.filter(id=eid).update(
            category_name = category
        )
    data = list(tbl_category.objects.values())
    return JsonResponse({
        'data': data,
        'message': 'Category successfully updated'
    })
# ---------- SUBCATEGORY ----------
@csrf_exempt
def SubCategory(request):
    if request.method == "POST":
        body = json.loads(request.body)
        subcategory_name = body.get("subcategory_name")
        category_id = body.get("category_id")
        tbl_sub_category.objects.create(
            sub_category_name = subcategory_name,
            category_id = category_id
        )
    data = tbl_sub_category.objects.values('id','sub_category_name','category_id','category__category_name')
    return JsonResponse({
        'data': clean(list(data)),
        'message': 'SubCategory successfully inserted'
    })

@csrf_exempt
def DeleteSubCategory(request, did):
    tbl_sub_category.objects.get(id=did).delete()
    data = tbl_sub_category.objects.values('id','sub_category_name','category_id','category__category_name')
    return JsonResponse({
        'data': clean(list(data)),
        'message': 'SubCategory successfully deleted'
    })

@csrf_exempt
def EditSubCategory(request, eid):
    if request.method == 'PUT':
        body = json.loads(request.body)
        tbl_sub_category.objects.filter(id=eid).update(
            sub_category_name=body.get('subcategory_name'),
            category_id=body.get('category_id')
        )
    return JsonResponse({
        'message': 'SubCategory successfully updated'
    })
    
    
@csrf_exempt
def Sub_Category(request, cid):

    # If category id is given → filter
    if cid:
        subcategories = tbl_sub_category.objects.filter(category_id=cid).values(
            'id',
            'sub_category_name'
        )
    else:
        subcategories = tbl_sub_category.objects.values(
            'id',
            'sub_category_name'
        )

    return JsonResponse({
        "data": list(subcategories)
    })
    

#Station List
@csrf_exempt
def StationList(request):
    stationListData = tbl_station.objects.values(
        "id",
        "station_name",
        "station_email",
        "station_contact",
        "station_address",
        "station_photo",
        "place__place_name",
        "place__district__district_name", 
        "station_status",
        "station_doj",
    )
    
    return JsonResponse({
        "stationListData": list(stationListData)
    })

@csrf_exempt
def StationApprove(request, id):
    if request.method == "PUT":
        station = tbl_station.objects.filter(id=id).first()
        
        if not station:
            return JsonResponse({"message": "Ev Station not found"}, status=404)
        
        station.station_status = "Approved"
        station.save()
        
        return JsonResponse({"message": "Ev Station Approved Successfully"})
    
    return JsonResponse({"message": "Invalid request"}, status=400)



@csrf_exempt
def StationReject(request, id):
    if request.method == "PUT":
        station = tbl_station.objects.filter(id=id).first()
        
        if not station:
            return JsonResponse({"message": "Ev Station not found"}, status=404)
        
        station.station_status = "Rejected"
        station.save()
        
        return JsonResponse({"message": "Ev Station Rejected Successfully"})
    
    return JsonResponse({"message": "Invalid request"}, status=400)


#Charger List
@csrf_exempt
def ChargerList(request):
    chargerDataList = tbl_chargers.objects.values(
        "id",
        "station__station_name",
        "station__station_email",
        "station__station_contact",
        "station__station_address",
        "station__station_doj",
        "station__station_photo",
        "subcategory__sub_category_name",
        "subcategory__category__category_name",
        "power_output_kw",
        "price_per_kwh",
        "charger_status",
    )
    return JsonResponse({
        "chargerDataList": list(chargerDataList)
    })
    

@csrf_exempt
def ChargerApprove(request, id):
    if request.method == "PUT":
        chargers = tbl_chargers.objects.filter(id=id).first()
        
        if not chargers:
            return JsonResponse({"message": "Charger not found"}, status=404)
        
        chargers.charger_status = "Approved"
        chargers.save()
        
        return JsonResponse({"message": "Charger Approved Successfully"})
    
    return JsonResponse({"message": "Invalid request"}, status=400)



@csrf_exempt
def ChargerReject(request, id):
    if request.method == "PUT":
        chargers = tbl_chargers.objects.filter(id=id).first()
        
        if not chargers:
            return JsonResponse({"message": "Charger not found"}, status=404)
        
        chargers.charger_status = "Rejected"
        chargers.save()
        
        return JsonResponse({"message": "Charger Rejected Successfully"})
    
    return JsonResponse({"message": "Invalid request"}, status=400)

 
@csrf_exempt
def AllFeedbackList(request):
    feedbacks = tbl_feedback.objects.all().order_by("-id").values(
        "id",
        "title",
        "content",
        "feedback_date",
        "user__user_name"
    )

    return JsonResponse({
        "status": True,
        "data": list(feedbacks)
    })       

@csrf_exempt
def admin_dashboard_counts(request):
    if request.method == "GET":

        data = {
            # Users
            "total_users": tbl_user.objects.count(),

            # Stations
            "total_stations": tbl_station.objects.count(),
            "approved_stations": tbl_station.objects.filter(station_status="Approved").count(),
            "pending_stations": tbl_station.objects.filter(station_status="Pending").count(),

            # Bookings
            "total_bookings": tbl_booking.objects.count(),
            "pending_bookings": tbl_booking.objects.filter(booking_status="Pending").count(),
            "charging_bookings": tbl_booking.objects.filter(booking_status="Charging").count(),
            "completed_bookings": tbl_booking.objects.filter(booking_status="Completed").count(),

            # Today's activity
            "today_users": tbl_user.objects.filter(user_doj=date.today()).count(),
            "today_bookings": tbl_booking.objects.filter(
                booking_created__date=date.today()
            ).count(),

            # Revenue
            "total_revenue": tbl_booking.objects.filter(
                payment_status="Paid"
            ).aggregate(Sum("total_amount"))["total_amount__sum"] or 0,
        }

        return JsonResponse({"data": data})

    return JsonResponse({"message": "Invalid request"}, status=400)

# # ---------------------------------------------------------------------------------
# GUEST MODULE
# # ---------------------------------------------------------------------------------

# # ---------- USER ----------
@csrf_exempt
def User(request):
    if request.method == 'POST':
        tbl_user.objects.create(
            user_name = request.POST.get("user_name"),
            user_email = request.POST.get("user_email"),
            user_password = request.POST.get("user_password"),
            user_contact = request.POST.get("user_contact"),
            user_address = request.POST.get("user_address"),
            user_dob = request.POST.get("user_dob"),
            place_id = request.POST.get("place"),
            user_photo = request.FILES.get("user_photo")
        )
        return JsonResponse({"message": "User added successfully"})
    

# # ---------- STATION ----------
@csrf_exempt
def Station(request):
    if request.method == 'POST':
        name = request.POST.get("station_name")
        email = request.POST.get("station_email")
        contact = request.POST.get("station_contact")
        address = request.POST.get("station_address")
        password = request.POST.get("station_password")
        place = request.POST.get("place")

        photo = request.FILES.get("station_photo")
        proof = request.FILES.get("station_proof")
        
        latitude = request.POST.get("latitude")
        longitude = request.POST.get("longitude")
        
        tbl_station.objects.create(
            station_name = name,
            station_email = email,
            station_contact = contact,
            station_address = address,
            station_password = password,
            place_id = place,
            station_photo = photo,
            station_proof = proof,
            latitude = latitude,
            longitude = longitude
        )
        return JsonResponse({"message": "EV Station added successfully"})
    

# # ---------- LOGIN ----------
@csrf_exempt
def Login(request):
    if request.method == "POST":
        body = json.loads(request.body)
        
        email = body.get("email")
        password = body.get("password")
        
        # ---- user ----
        userData = tbl_user.objects.filter(user_email = email, user_password = password).first()
        if userData:
            return JsonResponse({
                'role':'user',
                'id': userData.id,
                'name':userData.user_name,
                'message': 'Login successful'
            })
        
        # ---- station ----
        stationData = tbl_station.objects.filter(station_email = email, station_password = password).first()
        if stationData:
            return JsonResponse({
                'role': 'station',
                'id': stationData.id,
                'name': stationData.station_name,
                'message': 'Login successful'
            })
            
        
        # ---- admin ----
        adminData = tbl_admin.objects.filter(admin_email = email, admin_password = password).first()
        if adminData:
            return JsonResponse({
                'role': 'admin',
                'id': adminData.id,
                'name': adminData.admin_name,
                'message': 'Login successful'
            })
            
            
        return JsonResponse({'message': 'Invalid email or password'}, status=401)
    return JsonResponse({'error': 'Method not allowed'}, status=405)


# # ---------------------------------------------------------------------------------
# USER MODULE
# # ---------------------------------------------------------------------------------
@csrf_exempt
def UserDetails(request, uid):
    user_data = tbl_user.objects.filter(id=uid).values(
        "id",
        "user_name",
        "user_email",
        "user_contact",
        "user_address",
        "user_dob",
        "user_photo",
        "user_doj",
        "place__place_name",
        "place__district__district_name"
    )

    return JsonResponse({
        "user_data": list(user_data)
    })
    

@csrf_exempt
def EditUser(request, uid):
    if request.method == "PUT":
        body = json.loads(request.body)

        tbl_user.objects.filter(id=uid).update(
            user_name = body.get("user_name"),
            user_email = body.get("user_email"),
            user_contact = body.get("user_contact"),
            user_address = body.get("user_address"),
            user_dob = body.get("user_dob"),
        )

        return JsonResponse({"message": "Profile updated successfully"})


@csrf_exempt
def ChangePasswordUser(request, uid):
    if request.method == "PUT":
        body = json.loads(request.body)

        current_password = body.get("current_password")
        new_password = body.get("new_password")
        confirm_password = body.get("confirm_password")

        user = tbl_user.objects.filter(id=uid).first()

        if not user:
            return JsonResponse({"message": "User not found"}, status=404)

        # Check current password
        if user.user_password != current_password:
            return JsonResponse({"message": "Current password is incorrect"}, status=400)

        # Check new password and confirm password
        if new_password != confirm_password:
            return JsonResponse({"message": "New passwords do not match"}, status=400)

        # Update password
        user.user_password = new_password
        user.save()

        return JsonResponse({"message": "Password updated successfully"})

    return JsonResponse({"message": "Invalid request"}, status=400)


@csrf_exempt
def SearchStations(request):
    
    if request.method == "POST":
        body = json.loads(request.body)
        
        name = body.get("name")
        district = body.get("district")
        place = body.get("place")
        uid = body.get("uid")
        
        # Always filter Approved
        chargers = tbl_chargers.objects.filter(charger_status="Approved")
        
        # Apply filters properly
        if name:
            chargers = chargers.filter(station__station_name__icontains=name)
        
        if district:
            chargers = chargers.filter(station__place__district_id=district)
        
        if place:
            chargers = chargers.filter(station__place_id=place)
            
        chargers = chargers.values(
            "id",
            "station__station_name",
            "station__station_email",
            "station__station_contact",
            "station__station_address",
            "station__station_photo",
            "station__latitude",
            "station__longitude",
            "station__place__place_name",
            "station__place__district__district_name",
            "subcategory__sub_category_name",
            "subcategory__category__category_name",
            "power_output_kw",
            "price_per_kwh",
        )

        data = list(chargers)

        return JsonResponse({
            "chargerDataList": data
        })

    return JsonResponse({"chargerDataList": []})


@csrf_exempt
def CreateBooking(request):
    if request.method == "POST":
        data = json.loads(request.body)
        
        user = tbl_user.objects.get(id=data["user_id"])
        charger = tbl_chargers.objects.get(id=data["charger_id"])
        
        charging_date=data["charging_date"]
        slot_start_time = datetime.strptime(data["slot_start_time"], "%H:%M").time()
        slot_end_time = datetime.strptime(data["slot_end_time"], "%H:%M").time()
        
        # 🔴 Prevent same start and end time
        if slot_start_time >= slot_end_time:
            return JsonResponse({
                "message": "End time must be greater than start time"
            }, status=400)
        
        # 🔹 Correct slot conflict check
        conflict = tbl_booking.objects.filter(
            charger=charger,
            charging_date=charging_date,
            slot_start_time__lt=slot_end_time,
            slot_end_time__gt=slot_start_time
        ).exists()
        
        
        if conflict:
            return JsonResponse({
                "status": "failed",
                "message": "Selected slot already booked"
            }, status=400)
        
        # 🔹 Create booking
        booking = tbl_booking.objects.create(
            user=user,
            charger=charger,
            charging_date=charging_date,
            slot_start_time=slot_start_time,
            slot_end_time=slot_end_time,  
            booking_status="Pending",
            payment_status="Pending"
        )
        
        return JsonResponse({
            "status": "success",
            "booking_id": booking.id,
            "message": "Slot reserved successfully"
        })


@csrf_exempt
def GetBookedSlots(request):
    if request.method == "POST":
        data = json.loads(request.body)

        charger_id = data["charger_id"]
        charging_date = data["charging_date"]

        bookings = tbl_booking.objects.filter(
            charger_id=charger_id,
            charging_date=charging_date
        ).values("slot_start_time", "slot_end_time")

        return JsonResponse({
            "slots": list(bookings)
        })
        
        
@csrf_exempt
def GetBookingSummary(request, id):
    booking = tbl_booking.objects.get(id=id)
    charger = booking.charger

    if booking.slot_start_time and booking.slot_end_time:
        start_dt = datetime.combine(datetime.today(), booking.slot_start_time)
        end_dt = datetime.combine(datetime.today(), booking.slot_end_time)
        duration_hours = Decimal(str((end_dt - start_dt).total_seconds() / 3600))
    else:
        duration_hours = Decimal("0")

    amount = Decimal(str(charger.power_output_kw)) * charger.price_per_kwh * duration_hours

    return JsonResponse({
        "station": charger.station.station_name,
        "power": charger.power_output_kw,
        "date": str(booking.charging_date),
        "start": booking.slot_start_time.strftime("%H:%M") if booking.slot_start_time else "",
        "end": booking.slot_end_time.strftime("%H:%M") if booking.slot_end_time else "",
        "amount": float(round(amount, 2))
    })

@csrf_exempt
def SaveBookingAmount(request):
    if request.method == "POST":
        data = json.loads(request.body)
        booking = tbl_booking.objects.get(id=data["booking_id"])
        booking = tbl_booking.objects.get(id=data["booking_id"])
        booking.total_amount = Decimal(data["amount"])
        booking.save()
        return JsonResponse({
            "status":"success",
            "message":"Proceed to pay"
        })

@csrf_exempt
def GetBookingAmount(request, booking_id):
        booking = tbl_booking.objects.get(id=booking_id)
        return JsonResponse({
            "total_amount": float(booking.total_amount),  # convert Decimal to float
            "status": "success"
        })

@csrf_exempt
def CompletePayment(request, booking_id):
    try:
        booking = tbl_booking.objects.get(id=booking_id)

        # update status
        booking.payment_status = "Paid"
        booking.booking_status = "Accepted"

        booking.save()

        return JsonResponse({
            "status": "success",
            "message": "Payment completed"
        })
    
    except tbl_booking.DoesNotExist:
        return JsonResponse({
            "status": "error",
            "message": "Booking not found"
        })


@csrf_exempt
def UserBookingList(request, user_id):
    bookings = tbl_booking.objects.select_related(
        'user',
        'charger',
        'charger__station',
        'charger__subcategory'
    ).filter(user_id=user_id).order_by('-id')

    data = []

    for i in bookings:
        # auto-complete if slot end time finished
        if i.booking_status == "Charging" and i.slot_end_time and i.charging_date:
            slot_end_naive = datetime.combine(i.charging_date, i.slot_end_time)
            current_tz = timezone.get_current_timezone()
            slot_end_aware = timezone.make_aware(slot_end_naive, current_tz)

            if timezone.now() >= slot_end_aware:
                i.charging_end = slot_end_aware
                i.booking_status = "Completed"
                i.save()

        data.append({
            "id": i.id,
            "user_name": i.user.user_name,
            "station_name": i.charger.station.station_name,
            "charger_type": i.charger.subcategory.sub_category_name,
            "charging_date": str(i.charging_date),
            "slot_start_time": i.slot_start_time.strftime("%H:%M") if i.slot_start_time else "",
            "slot_end_time": i.slot_end_time.strftime("%H:%M") if i.slot_end_time else "",
            "charging_start": i.charging_start.strftime("%Y-%m-%d %H:%M:%S") if i.charging_start else "",
            "charging_end": i.charging_end.strftime("%Y-%m-%d %H:%M:%S") if i.charging_end else "",
            "total_amount": float(i.total_amount),
            "booking_status": i.booking_status,
            "payment_status": i.payment_status,
        })

    return JsonResponse({
        "status": "success",
        "data": data
    })
    
    
@csrf_exempt
def StartCharging(request, booking_id):
    if request.method != "POST":
        return JsonResponse({
            "status": "error",
            "message": "Only POST allowed"
        }, status=405)

    try:
        booking = tbl_booking.objects.get(id=booking_id)

        if booking.payment_status != "Paid":
            return JsonResponse({
                "status": "error",
                "message": "Please complete payment first"
            }, status=400)

        if booking.booking_status == "Charging":
            return JsonResponse({
                "status": "error",
                "message": "Charging already started"
            }, status=400)

        if booking.booking_status == "Completed":
            return JsonResponse({
                "status": "error",
                "message": "Charging already completed"
            }, status=400)

        if not booking.slot_end_time or not booking.charging_date:
            return JsonResponse({
                "status": "error",
                "message": "Slot time not available"
            }, status=400)

        slot_end_naive = datetime.combine(booking.charging_date, booking.slot_end_time)
        current_tz = timezone.get_current_timezone()
        slot_end_aware = timezone.make_aware(slot_end_naive, current_tz)

        if timezone.now() >= slot_end_aware:
            return JsonResponse({
                "status": "error",
                "message": "Slot time already finished"
            }, status=400)

        booking.charging_start = timezone.now()
        booking.booking_status = "Charging"
        booking.save()

        return JsonResponse({
            "status": "success",
            "message": "Charging started"
        })

    except tbl_booking.DoesNotExist:
        return JsonResponse({
            "status": "error",
            "message": "Booking not found"
        }, status=404)


@csrf_exempt
def EndCharging(request, booking_id):
    if request.method != "POST":
        return JsonResponse({
            "status": "error",
            "message": "Only POST allowed"
        }, status=405)

    try:
        booking = tbl_booking.objects.get(id=booking_id)

        if booking.booking_status != "Charging":
            return JsonResponse({
                "status": "error",
                "message": "Charging has not started"
            }, status=400)

        booking.charging_end = timezone.now()
        booking.booking_status = "Completed"
        booking.save()

        return JsonResponse({
            "status": "success",
            "message": "Charging completed",
            "total_amount": float(booking.total_amount)
        })

    except tbl_booking.DoesNotExist:
        return JsonResponse({
            "status": "error",
            "message": "Booking not found"
        }, status=404)
        
        
@csrf_exempt
def BookingReceipt(request, booking_id):
    try:
        booking = tbl_booking.objects.select_related(
            "user",
            "charger",
            "charger__station",
            "charger__subcategory"
        ).get(id=booking_id)

        data = {
            "id": booking.id,
            "user_name": booking.user.user_name,
            "station_name": booking.charger.station.station_name,
            "charger_type": booking.charger.subcategory.sub_category_name,
            "charging_date": str(booking.charging_date),
            "slot_start_time": booking.slot_start_time.strftime("%H:%M") if booking.slot_start_time else "",
            "slot_end_time": booking.slot_end_time.strftime("%H:%M") if booking.slot_end_time else "",
            "charging_start": booking.charging_start.strftime("%Y-%m-%d %H:%M:%S") if booking.charging_start else "",
            "charging_end": booking.charging_end.strftime("%Y-%m-%d %H:%M:%S") if booking.charging_end else "",
            "total_amount": float(booking.total_amount),
            "booking_status": booking.booking_status,
            "payment_status": booking.payment_status,
        }

        return JsonResponse({
            "status": "success",
            "data": data
        })

    except tbl_booking.DoesNotExist:
        return JsonResponse({
            "status": "error",
            "message": "Booking not found"
        }, status=404)
        
@csrf_exempt   
def get_booking_count(request):
    if request.method == "POST":
        data = json.loads(request.body)
        uid = data.get("uid")
        
        booking_count = tbl_booking.objects.filter(user_id=uid).count()
        
        return JsonResponse({
            "booking_count": booking_count
        })

@csrf_exempt
def get_station_count(request):
    if request.method == "POST":
        data = json.loads(request.body)
        station_count = tbl_station.objects.count()
        return JsonResponse({
            "station_count": station_count
        })
        

@csrf_exempt
def get_chargers_count(request):
    if request.method == "POST":
        data = json.loads(request.body)
        
        chargers_count = tbl_chargers.objects.filter(
            charger_status="Approved",
            station__station_status="Approved"
        ).count()
        
        return JsonResponse({
            "chargers_count": chargers_count
        })


@csrf_exempt
def add_feedback(request):
    if request.method == "POST":
        data = json.loads(request.body)

        title = data.get("title")
        content = data.get("content")
        uid = data.get("user_id")

        tbl_feedback.objects.create(
            title   = title,
            content = content,
            user_id = uid
        )

        return JsonResponse({
            "message":"Feedback Submitted"
        })
    
@csrf_exempt
def feedbackList(request, uid):

    feedbacks = tbl_feedback.objects.filter(user_id=uid).order_by("-id").values(
        "id",
        "title",
        "content",
        "feedback_date",
        "user__user_name"
    )

    return JsonResponse({
        "status": True,
        "data": list(feedbacks)
    })
    

# # ---------------------------------------------------------------------------------
# CATER MODULE
# # ---------------------------------------------------------------------------------
@csrf_exempt
def StationDetails(request, sid):
    station_data = tbl_station.objects.filter(id=sid).values(
        "id",
        "station_name",
        "station_email",
        "station_contact",
        "station_address",
        "station_photo",
        "place__place_name",
        "place__district__district_name",
        "station_doj",
        "station_status",
    )
    return JsonResponse({
        "station_data": list(station_data)
    })


@csrf_exempt
def EditStation(request, sid):
    if request.method == "PUT":
        body = json.loads(request.body)
        
        tbl_station.objects.filter(id=sid).update(
            station_name = body.get("station_name"),
            station_email = body.get("station_email"),
            station_contact = body.get("station_contact"),
            station_address = body.get("station_address"),
        )

        return JsonResponse({"message": "Profile updated successfully"})


@csrf_exempt
def ChangePasswordStation(request, sid):
    if request.method == "PUT":
        body = json.loads(request.body)

        current_password = body.get("current_password")
        new_password = body.get("new_password")
        confirm_password = body.get("confirm_password")

        station = tbl_station.objects.filter(id=sid).first()

        if not station:
            return JsonResponse({"message": "Station not found"}, status=404)

        # Check current password
        if station.station_password != current_password:
            return JsonResponse({"message": "Current password is incorrect"}, status=400)

        # Check new password and confirm password
        if new_password != confirm_password:
            return JsonResponse({"message": "New passwords do not match"}, status=400)

        # Update password
        station.station_password = new_password
        station.save()

        return JsonResponse({"message": "Password updated successfully"})

    return JsonResponse({"message": "Invalid request"}, status=400)


@csrf_exempt
def AddCharger(request):
    if request.method == 'POST':
        tbl_chargers.objects.create(
            station_id = request.POST.get("station"),
            subcategory_id = request.POST.get("subcategory"),
            power_output_kw = request.POST.get("powerOutput"),
            price_per_kwh = request.POST.get("pricePerKwh"),
        )
        return JsonResponse({"message": "Charger successfully"})  

@csrf_exempt
def ApprovedChargerList(request):
    chargerDataList = tbl_chargers.objects.filter(
        charger_status="Approved"
    ).values(
        "id",
        "station__station_name",
        "station__station_email",
        "station__station_contact",
        "station__station_address",
        "station__station_doj",
        "station__station_photo",
        "subcategory__sub_category_name",
        "subcategory__category__category_name",
        "power_output_kw",
        "price_per_kwh",
        "charger_status",
    )
    return JsonResponse({
        "chargerDataList": list(chargerDataList)
    })
    

@csrf_exempt
def BoookingList(request, sid):
    bookings = tbl_booking.objects.filter(
        charger__station_id=sid
    ).values(
        "id",
        "charging_date",
        "slot_start_time",
        "slot_end_time",
        "booking_status",
        "payment_status",
        "total_amount",
        "user__user_name",
        "charger__power_output_kw"
    )

    return JsonResponse({
        "data": list(bookings)
    })  
        
    
@csrf_exempt
def ComplaintList(request, sid):
    complaints = tbl_complaint.objects.filter(
        station_id=sid
    ).values(
        "id",
        "title",
        "content",
        "complaint_date",
        "bystander__bystander_name"
    )

    return JsonResponse({
        "data": list(complaints)
    })

@csrf_exempt
def AddComplaint(request):  
    if request.method == "POST":
        data = json.loads(request.body)

        title = data.get("title")
        content = data.get("content")
        station_id = data.get("station_id")
        bystander_id = data.get("bystander_id")

        tbl_complaint.objects.create(
            title=title,
            content=content,
            station_id=station_id,
            bystander_id=bystander_id
        )

        return JsonResponse({
            "message": "Complaint submitted successfully"
        })



        

@csrf_exempt
def ForgotPassword(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            email = data.get("email")
            password = data.get("password", None)  # optional for reset step

            # ---- check in user table ----
            userData = tbl_user.objects.filter(user_email=email).first()
            if userData:
                if password:
                    userData.user_password = password  # store plain password if that's your current system
                    userData.save()
                    return JsonResponse({"message": "Password reset successful for user"})
                else:
                    return JsonResponse({"message": "User verified, you can reset password now"})

            # ---- check in bystander table ----
            stationData = tbl_station.objects.filter(station_email=email).first()
            if stationData:
                if password:
                    stationData.station_password = password
                    stationData.save()
                    return JsonResponse({"message": "Password reset successful for station"})
                else:
                    return JsonResponse({"message": "Station verified, you can reset password now"})

            # ---- check in admin table ----
            adminData = tbl_admin.objects.filter(admin_email=email).first()
            if adminData:
                if password:
                    adminData.admin_password = password
                    adminData.save()
                    return JsonResponse({"message": "Password reset successful for admin"})
                else:
                    return JsonResponse({"message": "Admin verified, you can reset password now"})

            # ---- if email not found in any table ----
            return JsonResponse({"message": "Email not found"}, status=404)

        except json.JSONDecodeError:
            return JsonResponse({"message": "Invalid JSON"}, status=400)

    return JsonResponse({"message": "Method not allowed"}, status=405)