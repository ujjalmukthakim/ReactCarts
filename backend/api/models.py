from django.db import models

# Create your models here.

class TodoModel(models.Model):
    task_name=models.CharField(max_length=20)
    description=models.TextField()
