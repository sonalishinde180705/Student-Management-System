from  django.urls import path
from .import views
from rest_framework_simplejwt.views import( TokenRefreshView, )
urlpatterns = [
    path("students/" ,views.student_list , name='student_list'),
    path("students/add_student/",views.add_student,name="add_student"),
    path("students/<int:pk>/",views.student_details,name="student_details"),
    path("students/<int:pk>/updatestudent/",views.update_student,name='update_student'),
    path("students/<int:pk>/deletestudent/",views.delete_student,name='delete_student'),
    path("login/",views.student_login,name='student_login'),
    path("register/", views.register_student,name='register_student'),
    path("token/refresh/", TokenRefreshView.as_view()),
]
