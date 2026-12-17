
from .models import Student
from rest_framework.decorators  import api_view
from rest_framework.response import Response
from .serializers import StudentSerializer
from rest_framework import status
from  rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes
from django.contrib.auth import authenticate
from django.contrib.auth.models import User


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_student(request):
    if request.method=="POST":
        serializer=StudentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,
    status=status.HTTP_201_CREATED
    )
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
        
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def student_details(request,pk):
    try:
        students=Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response(
            {"error":"student not found"},
            status=status.HTTP_400_BAD_REQUEST
        )
    serializer=StudentSerializer(students)
    return Response(
        serializer.data
    )

@api_view(['GET','POST'])
@permission_classes([IsAuthenticated])
def student_list(request):
    if request.method=="GET":
        students=Student.objects.all()
        serializer=StudentSerializer(
            students,
            many=True
        )
        return Response(
        serializer.data
        )
    elif request.method=="POST":
        serializer=StudentSerializer(
            data=request.data
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
                )
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

@api_view(['PUT','PATCH'])
@permission_classes([IsAuthenticated])
def update_student(request,pk):
    try:
        students=Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response(
            {"error":"Employee not found"},
            status=status.HTTP_400_BAD_REQUEST
        )
    partial=request.method=='PATCH'
    serializer=StudentSerializer(
        students,
        data=request.data,
        partial=partial
    )
    if serializer.is_valid():
        serializer.save()
        return Response(
            serializer.data
        )
    return Response(serializer.errors,
    status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_student(request,pk):
    try:
        student=Student.objects.get(id=pk)
    except Student.DoesNotExist:
        return Response(
            {"error":"student not found"},
            status=status.HTTP_400_BAD_REQUEST
            
        )
    student.delete()
    return Response(
        {"message":"student deleted successfully"},
        status=status.HTTP_200_OK
    )

from rest_framework_simplejwt.tokens import RefreshToken
@api_view(['POST'])
def student_login(request):
    username=(request.data.get('username') or '').strip()
    password=request.data.get('password')

    user=authenticate(
        username=username,
        password=password
    )
    if user is None and '@' in username:
        email_matches=list(User.objects.filter(email__iexact=username)[:2])
        if len(email_matches)==1:
            user=authenticate(
                username=email_matches[0].username,
                password=password
            )

    if user is not None:
        refresh=RefreshToken.for_user(user)
        return Response({
            "message":"Login successfull",
            "refresh":str(refresh),
            "access":str(refresh.access_token)
        }
        )
    return Response(
        {"error":"Invalid username password!"},
        status=status.HTTP_401_UNAUTHORIZED

    )
@api_view(['POST'])
def register_student(request):
    username=request.data.get('username')
    email=request.data.get('email')
    password=request.data.get('password')

    if not username or not email or not password:
        return Response(
            {"error":"All feilds are required"},
            status=status.HTTP_400_BAD_REQUEST

        )
    if User.objects.filter(username=username).exists():
        return Response(
            {"error":"Username is allready exists"},
            status=status.HTTP_400_BAD_REQUEST

        )
    user=User.objects.create_user(
        username=username,
        email=email,
        password=password
    )
    return Response(
        {"message":"user registered successfully"},
        status=status.HTTP_201_CREATED
    )




    






# Create your views here.
