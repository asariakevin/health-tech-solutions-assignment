"use client";

import { Container, Typography, Button, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import TaskListItem from "@/components/TaskListItem";
import { getTasks } from "@/lib/api/tasks";

export default function TasksPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ mb: 2, textAlign: "left" }}>
        Tasks
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          component={Link}
          href="/tasks/create"
        >
          Add Task
        </Button>
      </Box>

      {isLoading && <Typography>Loading...</Typography>}
      {error && <Typography color="error">Failed to load tasks</Typography>}

      {data && data.map((task) => <TaskListItem key={task.id} task={task} />)}
    </Container>
  );
}
