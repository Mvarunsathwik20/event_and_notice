from django.contrib import admin
from .models import Notice, Event

@admin.register(Notice)
class NoticeAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "date", "created_at")
    search_fields = ("title", "category", "description")

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "event_date", "location", "created_at")
    search_fields = ("title", "category", "description", "location")


