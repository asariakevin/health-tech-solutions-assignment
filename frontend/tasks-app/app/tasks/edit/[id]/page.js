"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { getTask, updateTask } from "@/lib/api/tasks";
import { STATUS_OPTIONS } from "@/constants";

export default function EditTaskPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams();

  const [form, setForm] = useState({
    title: "",
    description: "",
    due_date: "",
    status: "MAYBE",
  });

  const [errors, setErrors] = useState({});

  const { data: task, isLoading } = useQuery({
    queryKey: ["task", id],
    queryFn: () => getTask(id),
  });

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        due_date: task.due_date ? task.due_date : "",
        status: task.status || "MAYBE",
      });
    }
  }, [task]);

  const mutation = useMutation({
    mutationFn: () => updateTask(id, form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task", id] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      router.push(`/`);
    },
    onError: (error) => {
      setErrors(error?.response?.data || {});
    },
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      due_date: form.due_date || null,
    };

    mutation.mutate(payload);
  };

  if (isLoading) return <Container>Loading...</Container>;

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 2, textAlign: "left" }}>
        Edit Task
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          margin="normal"
          error={!!errors.title}
          helperText={errors.title?.[0]}
        />

        <TextField
          fullWidth
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          margin="normal"
          multiline
          rows={3}
          error={!!errors.description}
          helperText={errors.description?.[0]}
        />

        <TextField
          fullWidth
          label="Due Date (DD-MM-YYYY)"
          name="due_date"
          value={form.due_date}
          onChange={handleChange}
          margin="normal"
          error={!!errors.due_date}
          helperText={errors.due_date?.[0]}
        />

        <TextField
          select
          fullWidth
          label="Status"
          name="status"
          value={form.status}
          onChange={handleChange}
          margin="normal"
        >
          {STATUS_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={mutation.isPending}
          >
            Save
          </Button>

          <Button variant="outlined" onClick={() => router.push("/")}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
