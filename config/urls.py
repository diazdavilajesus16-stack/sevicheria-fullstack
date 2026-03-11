from django.contrib import admin
from django.urls import path
from core.views import home, historia, menu, experiencias, reservas  # 👈 aquí

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', home, name='home'),
    path('historia/', historia, name='historia'),
    path('menu/', menu, name='menu'),
    path('experiencias/', experiencias, name='experiencias'),
    path('reservas/', reservas, name='reservas'),
]