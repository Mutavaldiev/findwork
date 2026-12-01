from django.urls import path, include
from . import views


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
]
