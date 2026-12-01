from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import *




@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):

    list_display = ("id","username","email","phone_number","is_verified","is_active","is_staff",)
    list_filter = ("is_verified","is_active","is_staff",)
    search_fields = ("username","email","phone_number",)
    fieldsets = UserAdmin.fieldsets + (
        ("Additional Information", {
            "fields": ("phone_number","age","avatar","is_verified","last_seen",)}),)

    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Additional Information", {
            "fields": ("email","phone_number","age","avatar",)}),)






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






from .models import Conversation, Message, Story


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "is_group", "created_at")
    list_filter = ("is_group",)
    search_fields = ("title",)


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("id", "sender", "conversation", "created_at")
    search_fields = ("content", "sender__username")


@admin.register(Story)
class StoryAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "created_at", "expires_at")
