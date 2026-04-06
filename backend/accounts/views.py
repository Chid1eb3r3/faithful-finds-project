import base64
import os
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth import update_session_auth_hash
from django.contrib.auth import authenticate
from django.core.files.storage import default_storage
from rest_framework.permissions import IsAuthenticated
from .models import Address  
from .serializers import AddressSerializer
from django.conf import settings
from django.core.files.base import ContentFile

@api_view(['POST'])
@permission_classes([AllowAny])
def RegisterView(request):
    try:
        data = request.data
        username = data.get('username')
        email = data.get('email', '')
        password = data.get('password')
        
        if not all([username, password]):
            return Response({'error': 'Username and password required'}, status=400)
        
        if User.objects.filter(username=username).exists():
            return Response({'error': 'User already exists'}, status=400)
        
        user = User.objects.create_user(username=username, email=email, password=password)
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'success': True,
            'user': {'id': user.id, 'username': user.username, 'email': user.email},
            'access': str(refresh.access_token),
            'refresh': str(refresh),
        }, status=201)
    except Exception as e:
        return Response({'error': str(e)}, status=500)

@api_view(['POST'])
@permission_classes([AllowAny])
def MyTokenObtainPairView(request):
    try:
        data = request.data
        username = data.get('username')
        password = data.get('password')
        
        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'success': True,
                'access': str(refresh.access_token),
                'refresh': str(refresh),
            })
        else:
            return Response({'error': 'Invalid credentials'}, status=401)
    except Exception as e:
        return Response({'error': str(e)}, status=500)

# ✅ NEW: Profile picture upload
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def upload_profile_picture(request):
    try:
        data = request.data
        image_b64 = data.get('image')
        
        if not image_b64:
            return Response({'error': 'No image data'}, status=400)
        
        image_data = base64.b64decode(image_b64)
        filename = f"profile_{request.user.id}.jpg"
        path = default_storage.save(f'profile_pics/{filename}', ContentFile(image_data))
        full_url = request.build_absolute_uri(default_storage.url(path))  # ✅ FULL URL
        
        print(f"✅ Full image URL: {full_url}")
        
        return Response({
            'success': True, 
            'profile_pic': full_url  
        })
    except Exception as e:
        return Response({'error': str(e)}, status=500)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    try:
        user = request.user
        data = request.data

        current_password = data.get('currentPassword')
        new_password = data.get('newPassword')

        if not current_password or not new_password:
            return Response({'error': 'All fields are required'}, status=400)

        # Check current password
        if not user.check_password(current_password):
            return Response({'error': 'Current password is incorrect'}, status=400)

        # Set new password
        user.set_password(new_password)
        user.save()
        print(f"Password for user {user.username} changed successfully.")
        # Keep user logged in
        update_session_auth_hash(request, user)

        return Response({'success': True, 'message': 'Password updated successfully'})

    except Exception as e:
        return Response({'error': str(e)}, status=500)
    

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_email(request):
    try:
        user = request.user
        new_email = request.data.get('newEmail')

        if not new_email:
            return Response({'error': 'Email is required'}, status=400)

        # Check if email already exists
        if User.objects.filter(email=new_email).exclude(id=user.id).exists():
            return Response({'error': 'Email already in use'}, status=400)

        user.email = new_email
        user.username = new_email  # if you're using email as username
        user.save()

        return Response({'success': True, 'message': 'Email updated successfully'})

    except Exception as e:
        return Response({'error': str(e)}, status=500)


# ✅ GET and POST for addresses
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def address_list(request):
    user = request.user

    if request.method == 'GET':
        addresses = Address.objects.filter(user=user)
        serializer = AddressSerializer(addresses, many=True)
        return Response({'addresses': serializer.data}, status=200)

    elif request.method == 'POST':
        if Address.objects.filter(user=user).count() >= 3:
            return Response({'error': 'You can only save up to 3 addresses.'}, status=400)

        serializer = AddressSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=user)
            return Response({'success': True, 'address': serializer.data}, status=201)
        return Response({'error': serializer.errors}, status=400)


# ✅ DELETE an address
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def address_delete(request, id):
    user = request.user

    try:
        address = Address.objects.get(id=id, user=user)
        address.delete()
        return Response({'success': True, 'message': 'Address deleted.'}, status=200)
    except Address.DoesNotExist:
        return Response({'error': 'Address not found.'}, status=404)

@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
def address_detail(request, pk):
    from .models import Address
    from .serializers import AddressSerializer
    
    try:
        address = Address.objects.get(pk=pk)
    except Address.DoesNotExist:
        return Response({'error': 'Not found'}, status=404)

    if request.method == 'GET':
        serializer = AddressSerializer(address)
        return Response(serializer.data)

    elif request.method in ['PUT', 'PATCH']:
        print("🔥 UPDATE REQUEST RECEIVED:", request.data)  # ✅ DEBUG PRINT

        serializer = AddressSerializer(address, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    elif request.method == 'DELETE':
        address.delete()
        return Response({'success': True})

@api_view(['POST'])
@permission_classes([AllowAny])
def debug_auth(request):
    auth_header = request.headers.get('Authorization', 'MISSING')
    print(f"Auth header received: {auth_header}")
    return Response({'auth_header': auth_header})

