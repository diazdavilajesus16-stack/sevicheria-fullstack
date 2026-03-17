from django.contrib import admin
from django.urls import path
from core.views import menu_api

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', menu_api),  # página principal
    path('api/menu/', menu_api),
]