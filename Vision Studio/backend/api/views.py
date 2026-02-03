from rest_framework import viewsets, status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Project, Contact, Service
from .serializers import ProjectSerializer, ContactSerializer, ServiceSerializer


class ProjectViewSet(viewsets.ModelViewSet):
    """
    ViewSet for viewing and editing projects
    """
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing services
    """
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class ContactViewSet(viewsets.ModelViewSet):
    """
    ViewSet for contact form submissions
    """
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    http_method_names = ['get', 'post']  # Only allow GET and POST


@api_view(['GET'])
def api_root(request):
    """
    API Root endpoint
    """
    return Response({
        'message': 'Welcome to Vision Studio API',
        'endpoints': {
            'projects': '/api/projects/',
            'services': '/api/services/',
            'contact': '/api/contact/',
        }
    })
