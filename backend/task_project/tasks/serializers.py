from tasks.models import Task
from rest_framework import serializers


class EmptyStringDateField(serializers.DateField):
    def to_internal_value(self, data):
        if data == "":
            return None
        return super().to_internal_value(data)


# used for input validation and output formatting
class TaskSerializer(serializers.ModelSerializer):
    due_date = EmptyStringDateField(
        input_formats=["%d-%m-%Y"],
        format="%d-%m-%Y",
        required=False,
        allow_null=True,
    )

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "description",
            "created_date",
            "due_date",
            "status",
        ]
        read_only_fields = ["id", "created_date"]
        ordering = ["-created_date"]
