from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Child, VaccinationRecord,Appointment,User, Vaccine
from .serializers import ChildSerializer, VaccinationRecordSerializer, RegisterSerializer, AppointmentSerializer
from rest_framework import generics,status
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.permissions import IsAuthenticated

# Register API
class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer

# JWT Login API
class LoginView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)

        user = User.objects.get(username=request.data['username'])

        if user.role == 'hospital' and not user.is_approved:
            return Response({"error": "Hospital not approved yet"}, status=403)

        return response


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_users(request):
    if not request.user.is_superuser:
        return Response({"error": "Admin only"})

    users = User.objects.all()
    data = [{"id": u.id, "username": u.username, "role": u.role, "approved": u.is_approved} for u in users]

    return Response(data)


# Add Child API
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_child(request):
    if request.user.role != 'parent':   
        return Response({"error": "Only parents can add children"}, status=403)

    
    serializer = ChildSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(parent=request.user)
        return Response({"message": "Child added successfully"})
    return Response(serializer.errors)


# Get Vaccination Records
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_records(request):
    records = VaccinationRecord.objects.filter(child__parent=request.user)
    serializer = VaccinationRecordSerializer(records, many=True)
    return Response(serializer.data)
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_child_records(request, child_id):
    records = VaccinationRecord.objects.filter(child_id=child_id, child__parent=request.user)
    serializer = VaccinationRecordSerializer(records, many=True)
    return Response(serializer.data)

from datetime import date

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def upcoming_vaccines(request):
    today = date.today()
    records = VaccinationRecord.objects.filter(child__parent=request.user,
        due_date__gte=today,
        status='pending'
    )
    serializer = VaccinationRecordSerializer(records, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_children(request):
    children = Child.objects.filter(parent=request.user)
    serializer = ChildSerializer(children, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def mark_completed(request, id):
    try:
        record = VaccinationRecord.objects.get(id=id)

        # optional: ensure hospital role
        if request.user.role != 'hospital':
            return Response({"error": "Only hospital allowed"})

        record.status = 'completed'
        record.save()

        return Response({"message": "Vaccination completed"})
    except:
        return Response({"error": "Not found"})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def book_appointment(request):
    serializer = AppointmentSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Appointment booked"})
    return Response(serializer.errors)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_appointments(request):
    upcoming = Appointment.objects.filter(
        child__parent=request.user,
        status='pending'
    )
    completed = Appointment.objects.filter(
        child__parent=request.user,
        status='completed'
    )
    return Response({
        "upcoming": AppointmentSerializer(upcoming, many=True).data,
        "completed": AppointmentSerializer(completed, many=True).data
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def hospital_appointments(request):
    appointments = Appointment.objects.filter(hospital=request.user)  #  only this hospital
    serializer = AppointmentSerializer(appointments, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_appointment_status(request, id):
    try:
        appointment = Appointment.objects.get(id=id, hospital=request.user)

        status = request.data.get('status')
        appointment.status = status
        appointment.save()
        
        record = VaccinationRecord.objects.get(
            child = appointment.child, vaccine= appointment.vaccine)
        record.status = "completed"
        record.save()

        return Response({"message": "Appointment and vaccination updated"})
    except:
        return Response({"error": "Not found"})


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def approve_hospital(request, id):
    if not request.user.is_superuser:
        return Response({"error": "Admin only"})

    try:
        user = User.objects.get(id=id, role='hospital')
        user.is_approved = True
        user.save()

        return Response({"message": "Hospital approved"})
    except:
        return Response({"error": "Not found"})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_appointments(request):
    if not request.user.is_superuser:
        return Response({"error": "Admin only"})

    appointments = Appointment.objects.all()
    serializer = AppointmentSerializer(appointments, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_children(request):
    if not request.user.is_superuser:
        return Response({"error": "Admin only"})

    children = Child.objects.all()
    serializer = ChildSerializer(children, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def report(request):
    if not request.user.is_superuser:
        return Response({"error": "Admin only"})

    total_children = Child.objects.count()
    total_vaccinated = VaccinationRecord.objects.filter(status='completed').count()
    total_pending = VaccinationRecord.objects.filter(status='pending').count()

    return Response({
        "total_children": total_children,
        "vaccinated": total_vaccinated,
        "pending": total_pending
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    
    if request.user.is_superuser:
        return Response({
            "username": request.user.username,
            "role": "admin"
        })

    return Response({
        "username": request.user.username,
        "name" : request.user.name,
        "role": request.user.role
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_hospitals(request):
    hospitals = User.objects.filter(role='hospital', is_approved=True)

    data = [
        {
            "id": h.id,
            "name": h.name,
            "username": h.username
        }
        for h in hospitals
    ]

    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_vaccines(request):
    vaccines = Vaccine.objects.all()
    data = [{"id": v.id, "vaccine_name": v.vaccine_name} for v in vaccines]
    return Response(data)