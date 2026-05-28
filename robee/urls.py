from django.contrib import admin
from django.urls import path
from django.contrib.auth import views
from . import views

# Right Tictactoe is being used as the homepage as well as /tictactoe. 
# later you can change the homepage to something else if you want.

urlpatterns = [
    path("admin/", admin.site.urls),
    path('',views.Tictactoe.as_view(),name='home'),
    path('tictactoe',views.Tictactoe.as_view(),name='tictactoe'),
]
