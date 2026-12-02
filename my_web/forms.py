from django import forms
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from .models import *


class RegisterForm(UserCreationForm):
    email = forms.EmailField(required=True)
    class Meta:
        model = CustomUser
        fields = ["username", "email"]





class LoginForm(AuthenticationForm):
    username = forms.CharField()
    password = forms.CharField( widget=forms.PasswordInput)






class ProfileForm(forms.ModelForm):
    class Meta:
        model = CustomUser
        fields = ["first_name","last_name","email","phone_number","age","avatar"]






class CompanyForm(forms.ModelForm):
    class Meta:
        model = CompanyOrTeam
        fields = ["name","logo","description","latitude","longitude"]
        widgets = {"latitude": forms.HiddenInput(),"longitude": forms.HiddenInput(),}






class JobForm(forms.ModelForm):
    class Meta:
        model = JobVacancy
        exclude = ["author","created_at"]

    def __init__(self, *args, user=None, **kwargs):
        super().__init__(*args, **kwargs)

        if user:
            self.fields["company"].queryset = (CompanyOrTeam.objects.filter(owner=user))




class ApplicationForm(forms.ModelForm):
    class Meta:
        model = JobApplication
        fields = [ "full_name", "age", "phone_number"]
