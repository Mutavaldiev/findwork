from datetime import timedelta
from random import randint
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from django.contrib.auth import login, logout, get_user_model
from django.contrib.auth.decorators import login_required
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.urls import reverse
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes
from django.db.models import Q, Count
from django.db import IntegrityError
from django.views.decorators.http import require_POST
from django.core.paginator import Paginator
from django.http import JsonResponse
from django.utils import timezone
from .models import CustomUser, CompanyOrTeam, JobVacancy, JobApplication, Conversation, Message, Story
from .forms import RegisterForm, LoginForm, ProfileForm, CompanyForm, JobForm, ApplicationForm

User = get_user_model()





def registraion(request):
    if request.method == 'POST':
        username = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password")
        user = User.objects.create_user(username=username,email=email,password=password,is_active=False)
        user.save()
        code = str(randint(100000, 999999))
        EmailConfirm.objects.update_or_create( user = user, code = code)
        send_mail(
            "Confirm your email",
            f"Your code {code}",
            'norep1y@softc1ub.tj',
            [user.email]
        )
        return redirect('confirm_email')
    return render(request, "registration.html")



def confirm_email(request):
    if request.method == 'POST':
        username = request.POST.get("username")
        code = request.POST.get("code")
        user = User.objects.filter(username = username).first()
        code_obj = EmailConfirm.objects.filter(user = user).first()
    
        if code_obj.code == code:
            user.is_active = True
            user.save()
            login(request, user)
            return redirect('profile')
        else:
            return redirect("confirm_email")
    return render(request, 'confirm_email.html')
    












def user_login(request):
    if request.method == "POST":
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            login(request, form.get_user())
            return redirect("home")
    else:
        form = LoginForm(request)
    return render(request, "login.html", {"form": form})





@login_required
@require_POST
def user_logout(request):
    logout(request)
    return redirect("home")







def home(request):
    jobs = JobVacancy.objects.filter(is_active=True)
    search = request.GET.get("q", "")
    category = request.GET.get("category", "")
    salary = request.GET.get("salary", "")
    days = request.GET.get("days", "")
    if search:
        jobs = jobs.filter(Q(title__icontains=search) | Q(company__name__icontains=search) | Q(location__icontains=search))
    if category:
        jobs = jobs.filter(category=category)
    if salary:
        jobs = jobs.filter(salary__gte=salary)
    if days:
        jobs = jobs.filter(work_days_per_week=days)
    jobs = jobs.select_related("company", "author").annotate(application_count=Count("applications")).order_by("-created_at")
    jobs = Paginator(jobs, 12).get_page(request.GET.get("page"))
    return render(request, "home.html", {"jobs": jobs, "categories": JobVacancy.CATEGORIES})








def job_detail(request, pk):
    job = get_object_or_404(JobVacancy.objects.select_related("company", "author"), pk=pk, is_active=True)
    applications = JobApplication.objects.filter(job=job) if request.user.is_authenticated and request.user == job.author else []
    my_application = JobApplication.objects.filter(job=job, applicant=request.user).first() if request.user.is_authenticated else None
    return render(request, "job_detail.html", {"job": job, "applications": applications, "my_application": my_application})








@login_required
def create_company(request):
    if request.method == "POST":
        form = CompanyForm(request.POST, request.FILES)
        if form.is_valid():
            company = form.save(commit=False)
            company.owner = request.user
            company.save()
            messages.success(request, "Company created successfully.")
            return redirect("home")
    else:
        form = CompanyForm()
    return render(request, "company_form.html", {"form": form})








@login_required
def create_job(request):
    if request.method == "POST":
        form = JobForm(request.POST, user=request.user)
        if form.is_valid():
            job = form.save(commit=False)
            job.author = request.user
            job.save()
            messages.success(request, "Job created.")
            return redirect("home")
    else:
        form = JobForm(user=request.user)
    return render(request, "job_form.html", {"form": form})









@login_required
def update_job(request, pk):
    job = get_object_or_404(JobVacancy, pk=pk, author=request.user)
    if request.method == "POST":
        form = JobForm(request.POST, instance=job, user=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, "Job updated.")
            return redirect("home")
    else:
        form = JobForm(instance=job, user=request.user)
    return render(request, "job_form.html", {"form": form})








@login_required
@require_POST
def deactivate_job(request, pk):
    job = get_object_or_404(JobVacancy, pk=pk, author=request.user)
    job.is_active = False
    job.save()
    messages.success(request, "Job deactivated.")
    return redirect("home")























@login_required
@require_POST
def cancel_application(request, pk):
    application = get_object_or_404(JobApplication, pk=pk, applicant=request.user, status="pending")
    application.status = "cancelled"
    application.save()
    messages.success(request, "Application cancelled.")
    return redirect("my_jobs")










@login_required
def applicants(request, pk):
    job = get_object_or_404(JobVacancy, pk=pk)
    if job.author != request.user and not request.user.is_staff:
        return render(request, "403.html", status=403)
    applications = JobApplication.objects.filter(job=job).select_related("applicant").order_by("-applied_at")
    return render(request, "applicants.html", {"job": job, "applications": applications})


















@login_required
def profile(request):
    if request.method == "POST":
        form = ProfileForm(request.POST, request.FILES, instance=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, "Profile updated.")
            return redirect("profile")
    else:
        form = ProfileForm(instance=request.user)
    return render(request, "profile.html", {"form": form})







