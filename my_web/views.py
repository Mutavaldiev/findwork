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
from .models import CustomUser, CompanyOrTeam, JobVacancy, JobApplication
from .forms import RegisterForm, LoginForm, ProfileForm, CompanyForm, JobForm, ApplicationForm

User = get_user_model()





def register(request):
    if request.method == "POST":
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.is_active = False
            user.is_verified = False
            user.save()
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = default_token_generator.make_token(user)
            link = request.build_absolute_uri(
                reverse("activate", kwargs={"uidb64": uid,"token": token}))
            send_mail(
                "Activate Your Account",
                f"Click this link to activate your account:\n{link}",
                None,
                [user.email]
            )
            messages.success(request, "Check your email.")
            return redirect("login")
    else:
        form = RegisterForm()
    return render(request, "register.html", {"form": form})










def activate(request, uidb64, token):
    try:
        uid = urlsafe_base64_decode(uidb64).decode()
        user = User.objects.get(pk=uid)
    except (TypeError, ValueError, OverflowError, User.DoesNotExist):
        user = None
    if user and default_token_generator.check_token(user, token):
        user.is_active = True
        user.is_verified = True
        user.save()
        messages.success(request, "Account activated.")
        return redirect("login")
    messages.error(request, "Invalid activation link.")
    return redirect("register")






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
        jobs = jobs.filter(
            Q(title__icontains=search) |
            Q(company__name__icontains=search) |
            Q(location__icontains=search)
        )
    if category:
        jobs = jobs.filter(category=category)
    if salary:
        jobs = jobs.filter(salary__gte=salary)
    if days:
        jobs = jobs.filter(work_days_per_week=days)
    jobs = jobs.select_related("company", "author")
    jobs = jobs.annotate(application_count=Count("applications"))
    jobs = jobs.order_by("-created_at")
    paginator = Paginator(jobs, 12)
    page = request.GET.get("page")
    jobs = paginator.get_page(page)
    return render(request, "home.html", {"jobs": jobs,"categories": JobVacancy.CATEGORIES})








def job_detail(request, pk):
    job = get_object_or_404(
        JobVacancy.objects.select_related("company", "author"),pk=pk,is_active=True)
    applications = []
    if request.user.is_authenticated and request.user == job.author:
        applications = JobApplication.objects.filter(job=job)
    my_application = None
    if request.user.is_authenticated:
        my_application = JobApplication.objects.filter(job=job,applicant=request.user).first()
    return render(request, "job_detail.html", {"job": job,"applications": applications,"my_application": my_application})









@login_required
def create_company(request):
    if request.method == "POST":
        form = CompanyForm(request.POST)
        if form.is_valid():
            company = form.save(commit=False)
            company.owner = request.user
            company.save()
            messages.success(request, "Company created.")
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
    job = get_object_or_404(JobVacancy,pk=pk,author=request.user)
    if request.method == "POST":
        form = JobForm(request.POST,instance=job,user=request.user)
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
    job = get_object_or_404(JobVacancy,pk=pk,author=request.user)
    job.is_active = False
    job.save()
    messages.success(request, "Job deactivated.")
    return redirect("home")










@login_required
def join_job(request, pk):
    job = get_object_or_404(JobVacancy, pk=pk, is_active=True)

    if job.author == request.user:
        messages.error(request, "You cannot apply for your own job.")
        return redirect("job_detail", pk=pk)

    if JobApplication.objects.filter(job=job, applicant=request.user).exists():
        messages.error(request, "You have already applied.")
        return redirect("job_detail", pk=pk)

    count = JobApplication.objects.filter(
        applicant=request.user,
        status="pending"
    ).count()

    if count >= 10:
        messages.error(request, "You cannot have more than 10 pending applications.")
        return redirect("job_detail", pk=pk)
    if request.method == "POST":
        form = ApplicationForm(request.POST)
        if form.is_valid():
            application = form.save(commit=False)
            application.job = job
            application.applicant = request.user
            try:
                application.save()
                messages.success(request, "Application submitted.")
                return redirect("my_jobs")
            except IntegrityError:
                messages.error(request, "You have already applied.")
                return redirect("job_detail", pk=pk)
    else:
        form = ApplicationForm()
    return render(request, "application.html", {"form": form,"job": job})






@login_required
def my_jobs(request):
    my_applications = JobApplication.objects.filter(applicant=request.user).select_related("job", "job__company").order_by("-applied_at")
    created_jobs = JobVacancy.objects.filter(author=request.user).select_related("company").order_by("-created_at")
    return render(request, "my_jobs.html", {"my_applications": my_applications,"created_jobs": created_jobs})












@login_required
@require_POST
def cancel_application(request, pk):
    application = get_object_or_404(JobApplication,pk=pk,applicant=request.user,status="pending")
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
    return render(request, "applicants.html", {"job": job,"applications": applications})













@login_required
@require_POST
def decide_application(request, pk):
    application = get_object_or_404(JobApplication.objects.select_related("job"),pk=pk)
    job = application.job
    status = request.POST.get("status")
    if job.author != request.user and not request.user.is_staff:
        return render(request, "403.html", status=403)
    if status not in ["accepted", "rejected"]:
        messages.error(request, "Invalid status.")
        return redirect("applicants", pk=job.pk)
    if application.status != "pending":
        messages.error(request, "Application already processed.")
        return redirect("applicants", pk=job.pk)
    if status == "accepted":
        count = JobApplication.objects.filter( job=job, status="accepted").count()
        if count >= job.required_people:
            messages.error(request, "Required workers reached.")
            return redirect("applicants", pk=job.pk)
    application.status = status
    application.save()
    messages.success(request, "Application status updated.")
    return redirect("applicants", pk=job.pk)









@login_required
def profile(request):
    if request.method == "POST":
        form = ProfileForm(request.POST,request.FILES,instance=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, "Profile updated.")
            return redirect("profile")
    else:
        form = ProfileForm(instance=request.user)
    return render(request, "profile.html", {"form": form})
