from rest_framework import generics
from .models import CryptoAddress
from .serializers import CryptoAddressSerializer

class CryptoAddressList(generics.ListAPIView):
    queryset = CryptoAddress.objects.all()
    serializer_class = CryptoAddressSerializer

class CryptoAddressCreate(generics.CreateAPIView):
    queryset = CryptoAddress.objects.all()
    serializer_class = CryptoAddressSerializer
