from tasks.models import Task
from rest_framework import serializers


# used for input validation and output formatting
class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = "__all__"
