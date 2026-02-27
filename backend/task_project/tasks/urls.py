from django.urls import path
from tasks.views.task_list import task_list
from tasks.views.task_detail import task_detail

urlpatterns = [
    path("tasks/", task_list, name="task-list"),
    path("tasks/<int:pk>/", task_detail, name="task-detail"),
]
