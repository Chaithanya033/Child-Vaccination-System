from rest_framework import serializers
from .models import User,Child, Vaccine, VaccinationRecord, Appointment
from django.contrib.auth.password_validation import validate_password

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role', 'name']

    def create(self, validated_data):
        role = validated_data.get('role')

        if role == 'parent':
            is_approved = True
        else:
            is_approved = False

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            name=validated_data['name'],
                    role=validated_data['role'],
            password=validated_data['password'],
            is_approved=is_approved
        )
        return user

class ChildSerializer(serializers.ModelSerializer):
    class Meta:
        model = Child
        fields = '__all__'
        extra_kwargs = {
            'parent': {'read_only' :True}
        }


class VaccineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vaccine
        fields = '__all__'


class VaccinationRecordSerializer(serializers.ModelSerializer):
    child = ChildSerializer()
    vaccine = VaccineSerializer()

    class Meta:
        model = VaccinationRecord
        fields = '__all__'


class AppointmentSerializer(serializers.ModelSerializer):
    child_name = serializers.CharField(source="child.name", read_only=True)
    hospital_name = serializers.CharField(source="hospital.name", read_only=True)
    vaccine_name = serializers.CharField(source="vaccine.vaccine_name", read_only=True)
    class Meta:
        model = Appointment
        fields = '__all__'