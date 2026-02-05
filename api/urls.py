from django.urls import path
from .views import (
    PostListView, 
    PostDetailView, 
    CommentCreateView, 
    LikePostView, 
    UserDashboardView, 
    RegisterView 
)

urlpatterns = [
    path('posts/', PostListView.as_view(), name='post-list'),
    path('posts/<int:pk>/', PostDetailView.as_view(), name='post-detail'),
    path('posts/<int:pk>/comment/', CommentCreateView.as_view(), name='create-comment'),
    path('posts/<int:pk>/like/', LikePostView.as_view(), name='like-post'),
    path('dashboard/', UserDashboardView.as_view(), name='user-dashboard'),
    path('register/', RegisterView.as_view(), name='register'),
]