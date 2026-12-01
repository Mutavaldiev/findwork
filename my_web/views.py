
from datetime import timedelta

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

from .models import (
    CustomUser,
    CompanyOrTeam,
    JobVacancy,
    JobApplication,
    Conversation,
    Message,
    Story,
)

from .forms import (
    RegisterForm,
    LoginForm,
    ProfileForm,
    CompanyForm,
    JobForm,
    ApplicationForm,
)


User = get_user_model()


# =========================
# AUTHENTICATION
# =========================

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
                reverse(
                    "activate",
                    kwargs={
                        "uidb64": uid,
                        "token": token,
                    }
                )
            )

            send_mail(
                "Activate Your Account",
                f"Click this link to activate your account:\n{link}",
                None,
                [user.email],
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

    except (
        TypeError,
        ValueError,
        OverflowError,
        User.DoesNotExist,
    ):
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


# =========================
# HOME
# =========================

def home(request):
    jobs = JobVacancy.objects.filter(is_active=True)

    search = request.GET.get("q", "")
    category = request.GET.get("category", "")
    salary = request.GET.get("salary", "")
    days = request.GET.get("days", "")

    if search:
        jobs = jobs.filter(
            Q(title__icontains=search)
            | Q(company__name__icontains=search)
            | Q(location__icontains=search)
        )

    if category:
        jobs = jobs.filter(category=category)

    if salary:
        jobs = jobs.filter(salary__gte=salary)

    if days:
        jobs = jobs.filter(work_days_per_week=days)

    jobs = jobs.select_related("company", "author")
    jobs = jobs.annotate(
        application_count=Count("applications")
    )
    jobs = jobs.order_by("-created_at")

    paginator = Paginator(jobs, 12)
    page = request.GET.get("page")
    jobs = paginator.get_page(page)

    return render(
        request,
        "home.html",
        {
            "jobs": jobs,
            "categories": JobVacancy.CATEGORIES,
        }
    )


# =========================
# JOB DETAILS
# =========================

def job_detail(request, pk):
    job = get_object_or_404(
        JobVacancy.objects.select_related("company", "author"),
        pk=pk,
        is_active=True,
    )

    applications = []

    if request.user.is_authenticated and request.user == job.author:
        applications = JobApplication.objects.filter(job=job)

    my_application = None

    if request.user.is_authenticated:
        my_application = JobApplication.objects.filter(
            job=job,
            applicant=request.user,
        ).first()

    return render(
        request,
        "job_detail.html",
        {
            "job": job,
            "applications": applications,
            "my_application": my_application,
        }
    )


# =========================
# COMPANY
# =========================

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

    return render(
        request,
        "company_form.html",
        {"form": form},
    )


# =========================
# JOB CREATE / UPDATE
# =========================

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

    return render(
        request,
        "job_form.html",
        {"form": form},
    )


@login_required
def update_job(request, pk):
    job = get_object_or_404(
        JobVacancy,
        pk=pk,
        author=request.user,
    )

    if request.method == "POST":
        form = JobForm(
            request.POST,
            instance=job,
            user=request.user,
        )

        if form.is_valid():
            form.save()

            messages.success(request, "Job updated.")
            return redirect("home")

    else:
        form = JobForm(
            instance=job,
            user=request.user,
        )

    return render(
        request,
        "job_form.html",
        {"form": form},
    )


@login_required
@require_POST
def deactivate_job(request, pk):
    job = get_object_or_404(
        JobVacancy,
        pk=pk,
        author=request.user,
    )

    job.is_active = False
    job.save()

    messages.success(request, "Job deactivated.")
    return redirect("home")


# =========================
# JOB APPLICATIONS
# =========================

@login_required
def join_job(request, pk):
    job = get_object_or_404(
        JobVacancy,
        pk=pk,
        is_active=True,
    )

    if job.author == request.user:
        messages.error(request, "You cannot apply for your own job.")
        return redirect("job_detail", pk=pk)

    if JobApplication.objects.filter(
        job=job,
        applicant=request.user,
    ).exists():
        messages.error(request, "You have already applied.")
        return redirect("job_detail", pk=pk)

    count = JobApplication.objects.filter(
        applicant=request.user,
        status="pending",
    ).count()

    if count >= 10:
        messages.error(
            request,
            "You cannot have more than 10 pending applications.",
        )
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

    return render(
        request,
        "application.html",
        {
            "form": form,
            "job": job,
        }
    )


@login_required
def my_jobs(request):
    my_applications = (
        JobApplication.objects
        .filter(applicant=request.user)
        .select_related("job", "job__company")
        .order_by("-applied_at")
    )

    created_jobs = (
        JobVacancy.objects
        .filter(author=request.user)
        .select_related("company")
        .order_by("-created_at")
    )

    return render(
        request,
        "my_jobs.html",
        {
            "my_applications": my_applications,
            "created_jobs": created_jobs,
        }
    )


@login_required
@require_POST
def cancel_application(request, pk):
    application = get_object_or_404(
        JobApplication,
        pk=pk,
        applicant=request.user,
        status="pending",
    )

    application.status = "cancelled"
    application.save()

    messages.success(request, "Application cancelled.")
    return redirect("my_jobs")


@login_required
def applicants(request, pk):
    job = get_object_or_404(JobVacancy, pk=pk)

    if job.author != request.user and not request.user.is_staff:
        return render(request, "403.html", status=403)

    applications = (
        JobApplication.objects
        .filter(job=job)
        .select_related("applicant")
        .order_by("-applied_at")
    )

    return render(
        request,
        "applicants.html",
        {
            "job": job,
            "applications": applications,
        }
    )


@login_required
@require_POST
def decide_application(request, pk):
    application = get_object_or_404(
        JobApplication.objects.select_related("job"),
        pk=pk,
    )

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
        count = JobApplication.objects.filter(
            job=job,
            status="accepted",
        ).count()

        if count >= job.required_people:
            messages.error(request, "Required workers reached.")
            return redirect("applicants", pk=job.pk)

    application.status = status
    application.save()

    messages.success(request, "Application status updated.")
    return redirect("applicants", pk=job.pk)


# =========================
# PROFILE
# =========================

@login_required
def profile(request):
    if request.method == "POST":
        form = ProfileForm(
            request.POST,
            request.FILES,
            instance=request.user,
        )

        if form.is_valid():
            form.save()

            messages.success(request, "Profile updated.")
            return redirect("profile")

    else:
        form = ProfileForm(instance=request.user)

    return render(
        request,
        "profile.html",
        {"form": form},
    )


# =========================
# MESSENGER
# =========================

@login_required
def messenger(request):
    return render(request, "messenger.html")


# =========================
# MESSENGER USERS
# =========================

@login_required
def messenger_users(request):
    users = User.objects.exclude(
        id=request.user.id
    ).order_by("username")

    search = request.GET.get("q", "").strip()

    if search:
        users = users.filter(
            Q(username__icontains=search)
            | Q(first_name__icontains=search)
            | Q(last_name__icontains=search)
        )

    data = []

    for user in users[:100]:
        avatar = ""

        if user.avatar:
            avatar = user.avatar.url

        last_seen = getattr(user, "last_seen", None)

        data.append({
            "id": user.id,
            "username": user.username,
            "avatar": avatar,
            "online": bool(
                last_seen
                and last_seen >= timezone.now() - timedelta(minutes=2)
            ),
            "last_seen": (
                timezone.localtime(last_seen).strftime("%d %b %Y, %H:%M")
                if last_seen
                else "Never"
            ),
        })

    return JsonResponse({"users": data})


# =========================
# MESSENGER CONVERSATIONS
# =========================

@login_required
def messenger_conversations(request):
    conversations = (
        request.user.conversations
        .all()
        .order_by("-updated_at")
    )

    data = []

    for chat in conversations:
        last_message = chat.messages.last()

        members = chat.participants.exclude(
            id=request.user.id
        )

        if chat.is_group:
            name = chat.title
            avatar = ""

        else:
            other = members.first()

            name = other.username if other else "Unknown"
            avatar = (
                other.avatar.url
                if other and other.avatar
                else ""
            )

        if last_message:
            if last_message.attachment:
                last_message_text = "Attachment"
            else:
                last_message_text = last_message.content
        else:
            last_message_text = "Start a conversation"

        data.append({
            "id": chat.id,
            "name": name,
            "avatar": avatar,
            "is_group": chat.is_group,
            "last_message": last_message_text,
        })

    return JsonResponse({"conversations": data})


# =========================
# CREATE CONVERSATION / GROUP
# =========================

@login_required
@require_POST
def create_conversation(request):
    user_id = request.POST.get("user_id")
    title = request.POST.get("title", "").strip()
    member_ids = request.POST.getlist("members[]")

    # Private conversation
    if user_id:
        other = get_object_or_404(User, id=user_id)

        if other == request.user:
            return JsonResponse(
                {"error": "Invalid user."},
                status=400,
            )

        for chat in request.user.conversations.filter(is_group=False):
            if chat.participants.filter(id=other.id).exists():
                if chat.participants.count() == 2:
                    return JsonResponse({"id": chat.id})

        chat = Conversation.objects.create()
        chat.participants.add(request.user, other)

        return JsonResponse({"id": chat.id})

    # Group conversation
    if not title:
        return JsonResponse(
            {"error": "Group name is required."},
            status=400,
        )

    chat = Conversation.objects.create(
        title=title,
        is_group=True,
    )

    chat.participants.add(request.user)

    for member_id in member_ids:
        member = User.objects.filter(id=member_id).first()

        if member and member != request.user:
            chat.participants.add(member)

    return JsonResponse({"id": chat.id})


# =========================
# MESSAGES
# =========================

@login_required
def messenger_messages(request):
    chat_id = request.GET.get("chat_id")

    chat = get_object_or_404(
        Conversation,
        id=chat_id,
        participants=request.user,
    )

    messages_list = (
        chat.messages
        .select_related("sender", "reply_to__sender")
        .order_by("created_at")
    )

    data = []

    for msg in messages_list:
        if msg.is_deleted:
            content = "This message was deleted."
        else:
            content = msg.content

        file_url = ""

        if msg.attachment and not msg.is_deleted:
            file_url = msg.attachment.url

        file_name = ""

        if msg.attachment:
            file_name = msg.attachment.name.split("/")[-1]

        reply_content = ""

        if msg.reply_to and not msg.reply_to.is_deleted:
            reply_content = msg.reply_to.content[:100]

        data.append({
            "id": msg.id,
            "sender_id": msg.sender_id,
            "sender": msg.sender.username,
            "content": content,
            "file": file_url,
            "file_name": file_name,
            "time": timezone.localtime(
                msg.created_at
            ).strftime("%H:%M"),
            "edited": bool(msg.edited_at),
            "reply_to": msg.reply_to_id,
            "reply_content": reply_content,
            "is_deleted": msg.is_deleted,
        })

    return JsonResponse({"messages": data})


# =========================
# SEND MESSAGE
# =========================

@login_required
@require_POST
def send_message(request):
    chat = get_object_or_404(
        Conversation,
        id=request.POST.get("chat_id"),
        participants=request.user,
    )

    content = request.POST.get("content", "").strip()
    attachment = request.FILES.get("attachment")
    reply_id = request.POST.get("reply_to")

    if not content and not attachment:
        return JsonResponse(
            {"error": "Empty message."},
            status=400,
        )

    if attachment and attachment.size > 25 * 1024 * 1024:
        return JsonResponse(
            {"error": "File is too large. Maximum size is 25 MB."},
            status=400,
        )

    reply = None

    if reply_id:
        reply = chat.messages.filter(id=reply_id).first()

    msg = Message.objects.create(
        conversation=chat,
        sender=request.user,
        content=content,
        attachment=attachment,
        reply_to=reply,
    )

    chat.save()

    return JsonResponse({
        "success": True,
        "id": msg.id,
    })


# =========================
# EDIT / DELETE MESSAGE
# =========================

@login_required
@require_POST
def message_action(request, pk):
    msg = get_object_or_404(
        Message,
        id=pk,
        conversation__participants=request.user,
    )

    action = request.POST.get("action")

    if msg.sender != request.user:
        return JsonResponse(
            {"error": "Permission denied."},
            status=403,
        )

    if action == "edit":
        content = request.POST.get("content", "").strip()

        if not content:
            return JsonResponse(
                {"error": "Message cannot be empty."},
                status=400,
            )

        msg.content = content
        msg.edited_at = timezone.now()
        msg.save()

    elif action == "delete":
        msg.is_deleted = True
        msg.content = ""
        msg.attachment = None
        msg.save()

    else:
        return JsonResponse(
            {"error": "Invalid action."},
            status=400,
        )

    return JsonResponse({"success": True})


# =========================
# ONLINE STATUS
# =========================

@login_required
@require_POST
def messenger_heartbeat(request):
    request.user.last_seen = timezone.now()
    request.user.save(update_fields=["last_seen"])

    return JsonResponse({"success": True})


# =========================
# STORIES
# =========================

@login_required
def messenger_stories(request):
    stories = (
        Story.objects
        .filter(expires_at__gt=timezone.now())
        .select_related("user")
        .order_by("-created_at")
    )

    data = []

    for story in stories:
        avatar = ""

        if story.user.avatar:
            avatar = story.user.avatar.url

        data.append({
            "id": story.id,
            "username": story.user.username,
            "avatar": avatar,
            "media": story.media.url,
            "caption": story.caption,
            "is_video": story.media.name.lower().endswith(
                (".mp4", ".webm", ".mov")
            ),
        })

    return JsonResponse({"stories": data})


@login_required
@require_POST
def create_story(request):
    media = request.FILES.get("media")

    if not media:
        return JsonResponse(
            {"error": "Select a photo or video."},
            status=400,
        )

    if media.size > 25 * 1024 * 1024:
        return JsonResponse(
            {"error": "Maximum file size is 25 MB."},
            status=400,
        )

    allowed = (
        media.content_type.startswith("image/")
        or media.content_type.startswith("video/")
    )

    if not allowed:
        return JsonResponse(
            {"error": "Only images and videos are allowed."},
            status=400,
        )

    story = Story.objects.create(
        user=request.user,
        media=media,
        caption=request.POST.get("caption", ""),
        expires_at=timezone.now() + timedelta(hours=24),
    )

    return JsonResponse({
        "success": True,
        "id": story.id,
    })
