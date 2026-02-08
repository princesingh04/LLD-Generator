from django.urls import path
from .views import GenerateLLDView

urlpatterns = [
    path('generate-lld/', GenerateLLDView.as_view(), name='generate-lld'),
]
