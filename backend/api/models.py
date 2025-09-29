from django.db import models

# ----------------------
# Table 1: CryptoWallet
# ----------------------
class CryptoWallet(models.Model):
    CRYPTO_TYPES = [
        ("BTC", "Bitcoin"),
        ("ETH", "Ethereum"),
        ("USDT", "Tether"),
        ("XMR", "Monero"),
        ("OTH", "Other"),
    ]

    wallet_address = models.CharField(max_length=200, unique=True)
    crypto_type = models.CharField(max_length=10, choices=CRYPTO_TYPES, default="BTC")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.wallet_address} ({self.crypto_type})"


# ----------------------
# Table 2: Category
# ----------------------
class Category(models.Model):
    name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


# ----------------------
# Table 3: Source
# ----------------------
class Source(models.Model):
    WEB = "web"
    SOCIAL = "social"
    DARK = "dark"
    PASTE = "paste"
    NEWS = "news"
    OTHER = "other"

    SOURCE_TYPES = [
        (WEB, "Website"),
        (SOCIAL, "Social Platform"),
        (DARK, "Dark Web / Tor"),
        (PASTE, "Paste / Leak"),
        (NEWS, "News Portal"),
        (OTHER, "Other"),
    ]

    name = models.CharField(max_length=255)
    url = models.URLField(blank=True, null=True)
    source_type = models.CharField(max_length=20, choices=SOURCE_TYPES, default=WEB)
    discovered_at = models.DateTimeField(blank=True, null=True)  # when the content was published (if known)
    scraped_at = models.DateTimeField(auto_now_add=True)          # when we scraped it
    credibility_score = models.IntegerField(default=50, help_text="0-100 (higher = more credible)")
    notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.get_source_type_display()})"


# ----------------------
# Table 4: WalletDetail
# ----------------------
class WalletDetail(models.Model):
    wallet = models.ForeignKey(CryptoWallet, on_delete=models.CASCADE, related_name="details")
    name = models.CharField(max_length=255, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    phone = models.CharField(max_length=40, blank=True, null=True)
    categories = models.ManyToManyField(Category, blank=True, related_name="wallets")
    sources = models.ManyToManyField(Source, blank=True, related_name="wallet_details")
    context_text = models.TextField(blank=True, null=True)  # snippet of content around the address
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.wallet.wallet_address} detail @ {self.timestamp}"
