import { apiFetch } from "./client";
import { TASKS_ROUTE } from "@/constants";

export function getTasks() {
  return apiFetch(TASKS_ROUTE);
}

export function getTask(id) {
  return apiFetch(`${TASKS_ROUTE}/${id}`);
}

export function createTask(data) {
  return apiFetch(TASKS_ROUTE, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export function updateTask(id, data) {
  return apiFetch(`${TASKS_ROUTE}/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export function deleteTask(id) {
  return apiFetch(`${TASKS_ROUTE}/${id}`, { method: "DELETE" });
}
