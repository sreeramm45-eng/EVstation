from django.db import models

# Create your models here.

class tbl_admin(models.Model):
    admin_name = models.CharField(max_length=100)
    admin_email = models.EmailField(unique=True)
    admin_password = models.CharField(max_length=128)
    
class tbl_district(models.Model):
    district_name=models.CharField(max_length=100)

class tbl_place(models.Model):
    place_name = models.CharField(max_length=100)
    district = models.ForeignKey(tbl_district, on_delete=models.CASCADE)
    

class tbl_category(models.Model):
    category_name=models.CharField(max_length=100)


class tbl_sub_category(models.Model):
    sub_category_name = models.CharField(max_length=100)
    category = models.ForeignKey(tbl_category, on_delete=models.CASCADE)


class tbl_user(models.Model):
    user_name = models.CharField(max_length=100)          
    user_email = models.EmailField(unique=True)            
    user_contact = models.CharField(max_length=100)            
    user_address = models.TextField()  
    user_dob = models.DateField()  
    user_password  = models.CharField(max_length=128)
    user_photo = models.FileField(upload_to='Assets/UserPhoto/')
    place  = models.ForeignKey(tbl_place, on_delete=models.CASCADE)
    user_doj = models.DateField(auto_now_add=True)  


class tbl_station(models.Model):
    station_name = models.CharField(max_length=100)
    station_email = models.CharField(max_length=100)
    station_contact = models.CharField(max_length=100)
    station_address = models.TextField()
    
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    
    station_password  = models.CharField(max_length=128)
    station_photo = models.FileField(upload_to='Assets/StationPhoto/')
    station_proof = models.FileField(upload_to='Assets/StationProof/')
    place  = models.ForeignKey(tbl_place, on_delete=models.CASCADE)
    station_doj = models.DateField(auto_now_add=True)
    
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]
    
    station_status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Pending'
    )
    


class tbl_chargers(models.Model):
    station = models.ForeignKey(tbl_station, on_delete=models.CASCADE)
    subcategory = models.ForeignKey(tbl_sub_category, on_delete=models.CASCADE)

    power_output_kw = models.IntegerField()
    price_per_kwh = models.DecimalField(max_digits=6, decimal_places=2)
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]
    
    charger_status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Pending'
    )
    created_at = models.DateField(auto_now_add=True)
    
    

class tbl_booking(models.Model):
    user = models.ForeignKey(tbl_user, on_delete=models.CASCADE)
    charger = models.ForeignKey(tbl_chargers, on_delete=models.CASCADE)
    
    booking_created = models.DateTimeField(auto_now_add=True)
    
    charging_date = models.DateField()
    
    slot_start_time = models.TimeField(null=True, blank=True)
    slot_end_time = models.TimeField(null=True, blank=True)
    
    charging_start = models.DateTimeField(null=True, blank=True)
    charging_end = models.DateTimeField(null=True, blank=True)
    
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Accepted', 'Accepted'),
        ('Charging', 'Charging'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled'),
    ]

    booking_status = models.CharField(max_length=20, choices=STATUS_CHOICES,default='Pending')
    
    PAYMENT_CHOICES = [
        ('Pending', 'Pending'),
        ('Paid', 'Paid'),
        ('Failed', 'Failed'),
    ]
    
    payment_status = models.CharField(max_length=20, choices=PAYMENT_CHOICES, default='Pending')



class tbl_feedback(models.Model):
    title = models.CharField(max_length=100)
    content = models.CharField(max_length=500)
    feedback_date = models.DateTimeField(auto_now_add=True)
    user = models.ForeignKey(tbl_user, on_delete=models.CASCADE) 
    


    
    