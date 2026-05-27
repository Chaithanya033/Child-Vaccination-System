from django.db import models
from datetime import timedelta
from django.contrib.auth.models import AbstractUser
from django.conf import settings

#  Custom User (Parent / Hospital)
class User(AbstractUser):
    ROLE_CHOICES = (
        ('parent', 'Parent'),
        ('hospital', 'Hospital'),
        ('admin', 'Admin'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    is_approved = models.BooleanField(default=False)
    name=models.CharField(max_length=255, blank=True, null=True)

#  Child Model
class Child(models.Model):
    parent = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    date_of_birth = models.DateField()
    parent_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)

    def save(self, *args, **kwargs):
        is_new = self.pk is None
        super().save(*args, **kwargs)

        if is_new:
            vaccines = Vaccine.objects.all()
            for vaccine in vaccines:
                VaccinationRecord.objects.create(
                    child=self,
                    vaccine=vaccine,
                    due_date=self.date_of_birth + timedelta(days=vaccine.recommended_age)
                )

    def __str__(self):
        return self.name

#  Vaccine Model
class Vaccine(models.Model):
    vaccine_name = models.CharField(max_length=100)
    recommended_age = models.IntegerField()

    def __str__(self):
        return self.vaccine_name

# Vaccination Record
class VaccinationRecord(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('completed', 'Completed'),
    )

    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    vaccine = models.ForeignKey(Vaccine, on_delete=models.CASCADE)
    due_date = models.DateField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')

    def __str__(self):
        return f"{self.child.name} - {self.vaccine.vaccine_name}"
    

#  Appointment Model (NEW 🔥)
class Appointment(models.Model):
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    hospital = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    vaccine = models.ForeignKey(Vaccine, on_delete=models.CASCADE)
    date = models.DateField()
    status = models.CharField(max_length=20, default='pending')

    def __str__(self):
        return f"{self.child.name} - {self.date}"