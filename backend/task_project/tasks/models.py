from django.db import models

# TODO: convert to enum
STATUS_CHOICES = [
    "MAYBE",
    "PENDING",
    "IN_PROGRESS",
    "COMPLETED",
]


# TODO: script to autogenerate some data
class Task(models.Model):
    title = models.CharField(max_length=100, blank=False)
    created_date = models.DateTimeField(auto_now_add=True)  # TODO: change to date
    # TODO: difference between blank and null
    due_date = models.DateTimeField(blank=True, null=True)
    description = models.TextField(blank=True)
    status = models.CharField(
        choices=[(status, status) for status in STATUS_CHOICES],
        default="MAYBE",
        max_length=20,
    )
