from rest_framework.routers import DefaultRouter
from .views import CryptoAddressViewSet

router = DefaultRouter()
router.register(r'addresses', CryptoAddressViewSet, basename="cryptoaddress")

urlpatterns = router.urls
