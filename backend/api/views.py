from django.shortcuts import render
from .models import TodoModel
from .serializers import TodoSerializers
from rest_framework.generics import ListCreateAPIView

# Create your views here.

class TodoViewSet(ListCreateAPIView):
    queryset=TodoModel.objects.all()
    serializer_class=TodoSerializers