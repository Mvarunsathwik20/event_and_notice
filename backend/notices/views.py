from rest_framework import viewsets, filters
from .models import Notice, Event
from .serializers import NoticeSerializer, EventSerializer

class NoticeViewSet(viewsets.ModelViewSet):
    queryset = Notice.objects.order_by("-created_at")
    serializer_class = NoticeSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "description", "category"]
    ordering_fields = ["date", "created_at"]

class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.order_by("-created_at")
    serializer_class = EventSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "description", "category", "location"]
    ordering_fields = ["event_date", "created_at"]


