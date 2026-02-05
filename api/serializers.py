from rest_framework import serializers
from .models import Post, Comment
from django.contrib.auth.models import User

class CommentSerializer(serializers.ModelSerializer):
    # We want to show the author's username, not just their ID number
    author_username = serializers.ReadOnlyField(source='author.username')

    class Meta:
        model = Comment
        fields = ['id', 'post', 'author', 'author_username', 'text', 'created_at']
        read_only_fields = ['author', 'post'] # We will set these automatically

class PostSerializer(serializers.ModelSerializer):
    comments = CommentSerializer(many=True, read_only=True)
    
    # Add these two new fields
    likes_count = serializers.IntegerField(source='total_likes', read_only=True)
    is_liked = serializers.SerializerMethodField()

    class Meta:
        model = Post
        # Add 'likes_count' and 'is_liked' to fields
        fields = ['id', 'title', 'content', 'author', 'created_at', 'comments', 'likes_count', 'is_liked']
        read_only_fields = ['author']

    # This figures out if the logged-in user has liked this post
    def get_is_liked(self, obj):
        user = self.context.get('request').user
        if user.is_authenticated:
            return obj.likes.filter(id=user.id).exists()
        return False
class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        # This secure function creates the user and hashes the password
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user