from django.db import models
class Student(models.Model):
    name=models.CharField(max_length=100)
    age=models.PositiveIntegerField()
    email=models.EmailField(unique=True)
    city=models.CharField(max_length=100)
    course=models.CharField(max_length=100)
    marks=models.FloatField()
    is_active=models.BooleanField(default=True)

    def __str__(self):
        return self.name