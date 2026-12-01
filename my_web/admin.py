from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import *




@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    list_display = ("id","username","email","is_verified","is_active","is_staff")
    list_filter = ("is_verified","is_active","is_staff")
    search_fields = ("username","email")




@admin.register(CompanyOrTeam)
class CompanyAdmin(admin.ModelAdmin):
    list_display = ("id","name","owner")
    search_fields = ("name",)




@admin.register(JobVacancy)
class JobAdmin(admin.ModelAdmin):
    list_display = ("id","title","company","author","salary","is_active")
    list_filter = ( "category", "is_active")
    search_fields = ("title","location")




@admin.register(JobApplication)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ("id","full_name","job","applicant","status")
    list_filter = ("status",)
    search_fields = ("full_name","phone_number")
