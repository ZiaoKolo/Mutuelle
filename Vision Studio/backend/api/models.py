from django.db import models
from django.utils import timezone


class Project(models.Model):
    """Model for portfolio projects"""
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=100, default='solar:code-square-linear')
    image = models.ImageField(upload_to='projects/', null=True, blank=True)
    url = models.URLField(blank=True, null=True)
    technologies = models.CharField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Contact(models.Model):
    """Model for contact form submissions"""
    name = models.CharField(max_length=100)
    email = models.EmailField()
    service = models.CharField(max_length=100)
    message = models.TextField()
    created_at = models.DateTimeField(default=timezone.now)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.email}"


class Service(models.Model):
    """Model for services offered"""
    title = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=100)
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title
