from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import CryptoAddress
from .serializers import CryptoAddressSerializer

class CryptoAddressViewSet(viewsets.ModelViewSet):
    queryset = CryptoAddress.objects.all()
    serializer_class = CryptoAddressSerializer
