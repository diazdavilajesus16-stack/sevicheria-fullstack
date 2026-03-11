from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def menu_api(request):

    platos = [
        {"nombre": "Ceviche Tradicional"},
        {"nombre": "Pulpo al Olivo"},
        {"nombre": "Tiradito Cítrico"},
        {"nombre": "Leche de Tigre"}
    ]

    return Response(platos)