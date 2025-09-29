from django.db import models

# Create your models here.
from django.db import models

class CryptoAddress(models.Model):
    address = models.CharField(max_length=255, unique=True)
    category = models.CharField(max_length=100, blank=True, null=True)
    source = models.CharField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.address
