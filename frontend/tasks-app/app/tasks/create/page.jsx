"use client";

import { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
  Alert,
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createTask } from "@/lib/api/tasks";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { STATUS_OPTIONS } from "@/constants";

export default function CreateTaskPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [task, setTask] = useState({
    title: "",
    description: "",
    due_date: "", // DD-MM-YYYY
    status: "MAYBE",
  });

  const [errors, setErrors] = useState({});

  const mutation = useMutation({
    mutationFn: () => createTask(task),
    onError: (err) => {
      if (err?.response?.data) setErrors(err.response.data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      router.push("/");
    },
  });

  const handleChange = (field) => (e) => {
    setTask((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 2, textAlign: "left" }}>
        Create Task
      </Typography>

      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          mutation.mutate();
        }}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Title"
          required
          value={task.title}
          onChange={handleChange("title")}
          error={!!errors.title}
          helperText={errors.title ? errors.title.join(" ") : ""}
        />

        <TextField
          label="Description"
          multiline
          rows={3}
          value={task.description}
          onChange={handleChange("description")}
          error={!!errors.description}
          helperText={errors.description ? errors.description.join(" ") : ""}
        />

        <TextField
          label="Due Date (DD-MM-YYYY)"
          placeholder="DD-MM-YYYY"
          value={task.due_date}
          onChange={handleChange("due_date")}
          error={!!errors.due_date}
          helperText={errors.due_date ? errors.due_date.join(" ") : ""}
        />

        <TextField
          select
          label="Status"
          value={task.status}
          onChange={handleChange("status")}
        >
          {STATUS_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </TextField>

        {mutation.isError && !Object.keys(errors).length && (
          <Alert severity="error">Failed to create task</Alert>
        )}

        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={mutation.isLoading}
          >
            {mutation.isLoading ? "Creating..." : "Create Task"}
          </Button>
          <Button variant="outlined" component={Link} href="/">
            Cancel
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
