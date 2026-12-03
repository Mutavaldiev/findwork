from django.urls import path, include
from . import views
from django.contrib.auth import views as auth_views
from django.urls import reverse_lazy





urlpatterns = [
    path("", views.home, name="home"),
    path("accounts/register/", views.register, name="register"),
    path("accounts/login/", views.user_login, name="login"),
    path("accounts/logout/", views.user_logout, name="logout"),
    path("accounts/activate/<uidb64>/<token>/",views.activate,name="activate"),
    path("profile/", views.profile, name="profile"),
    path("companies/create/",views.create_company,name="company_create"),
    path("jobs/create/",views.create_job,name="job_create"),
    path("jobs/<int:pk>/",views.job_detail,name="job_detail"),
    path("jobs/<int:pk>/update/",views.update_job,name="job_update"),
    path("jobs/<int:pk>/delete/",views.deactivate_job,name="job_delete"),
    path("jobs/<int:pk>/join/",views.join_job,name="join_job"),
    path("my-jobs/",views.my_jobs,name="my_jobs"),
    path("applications/<int:pk>/cancel/",views.cancel_application,name="cancel_application"),
    path("applications/<int:pk>/decide/",views.decide_application,name="decide_application"),
    path("jobs/<int:pk>/applicants/",views.applicants,name="applicants"),
    path("accounts/", include("django.contrib.auth.urls")),
    path("messenger/", views.messenger, name="messenger"),
    path("messenger/users/", views.messenger_users, name="messenger_users"),
    path("messenger/conversations/", views.messenger_conversations, name="messenger_conversations"),
    path("messenger/conversations/create/", views.create_conversation, name="create_conversation"),
    path("messenger/messages/", views.messenger_messages, name="messenger_messages"),
    path("messenger/messages/send/", views.send_message, name="send_message"),
    path("messenger/messages/<int:pk>/action/", views.message_action, name="message_action"),
    path("messenger/heartbeat/", views.messenger_heartbeat, name="messenger_heartbeat"),
    path("messenger/stories/", views.messenger_stories, name="messenger_stories"),
    path("messenger/stories/create/", views.create_story, name="create_story"),
    path("accounts/verify/", views.verify_email, name="verify_email"),
    path("accounts/forgot-password/",auth_views.PasswordResetView.as_view(    template_name="password_reset_form.html",    email_template_name="password_reset_email.html",    success_url=reverse_lazy("password_reset_done"),),name="forgot_password",),
    path("accounts/password_reset/done/",auth_views.PasswordResetDoneView.as_view(    template_name="password_reset_done.html",),name="password_reset_done",),
    path("accounts/reset/<uidb64>/<token>/",auth_views.PasswordResetConfirmView.as_view(    template_name="password_reset_confirm.html",    success_url=reverse_lazy("password_reset_complete"),),name="password_reset_confirm",),
    path("accounts/reset/done/",auth_views.PasswordResetCompleteView.as_view(    template_name="password_reset_complete.html",),name="password_reset_complete",),

]
