from django.contrib import admin

# Register your models here.
from .models import Child, Vaccine, VaccinationRecord, User

class UserAdmin(admin.ModelAdmin):
    list_display = ('username', 'role', 'is_approved')
    list_filter = ('role', 'is_approved')

admin.site.register(User,UserAdmin)
admin.site.register(Child)
admin.site.register(Vaccine)
admin.site.register(VaccinationRecord)
