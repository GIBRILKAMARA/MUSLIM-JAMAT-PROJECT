from django.urls import path
from accounts.views import csrf

urlpatterns = [path("api/auth/csrf/", csrf)]
