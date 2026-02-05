from django.contrib import admin
from django.urls import path, include
# Import these two views from the library we just installed
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    
    # Login Endpoint (Get the Key Card)
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    
    # Refresh Endpoint (Renew the Key Card when it expires)
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]