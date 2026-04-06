from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('register/', views.RegisterView, name='register'),
    path('login/', views.MyTokenObtainPairView, name='login'), 
    path('change-password', views.change_password),
    path('update-email', views.update_email),
    path('addresses/', views.address_list),
    path('addresses/<int:id>/', views.address_delete),
    path('debug/', views.debug_auth),
    path('token/refresh/', TokenRefreshView.as_view()),
    path('profile-pic/', views.upload_profile_picture),
]
