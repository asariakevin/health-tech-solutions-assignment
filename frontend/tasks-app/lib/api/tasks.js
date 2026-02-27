import { apiFetch } from "./client";

const TASKS_ROUTE = "/tasks";

export function getTasks() {
  return apiFetch(TASKS_ROUTE);
}

export function getTask(id) {
  return apiFetch(`/${TASKS_ROUTE}/${id}`);
}

export function createTask(data) {
  return apiFetch(TASKS_ROUTE, {
    method: "POST",
    body: JSON.stringify(data),
  });
}
export function updateTask(data) {
  return apiFetch(TASKS_ROUTE, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}
export function deleteTask(id) {
  return apiFetch(`/${TASKS_ROUTE}/${id}`, { method: "DELETE" });
}
