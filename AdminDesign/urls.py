"""
URL configuration for AdminDesign project.
"""
from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static

# Admin site customization
admin.site.site_header = "AdminPanel"
admin.site.site_title = "AdminPanel"
admin.site.index_title = "Dashboard"

urlpatterns = [
    path('admin/', admin.site.urls),
]

if settings.DEBUG:
    # Serve from the actual static source directory, not STATIC_ROOT
    urlpatterns += static(settings.STATIC_URL, document_root=settings.BASE_DIR / 'static')
