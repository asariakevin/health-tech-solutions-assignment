"use client";

import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import {
  Paper,
  Container,
  Typography,
  Divider,
  Box,
  Button,
} from "@mui/material";
import Link from "next/link";
import { format } from "date-fns";
import { getTask, deleteTask } from "@/lib/api/tasks"; // your API functions

export default function ViewTaskPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { id } = useParams();

  const {
    data: task,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["task", id],
    queryFn: () => getTask(id),
  });

  const mutation = useMutation({
    mutationFn: () => deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks"]);
      router.push("/");
    },
  });

  if (isLoading) return <Container>Loading...</Container>;
  if (isError) return <Container>Error loading task</Container>;

  const formattedCreated = format(
    new Date(task.created_date),
    "dd-MM-yyyy HH:mm",
  );

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box
        sx={{
          pl: 0,
          pb: 3,
          mb: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          textDecoration: "none",
        }}
      >
        <Typography variant="h5">Task</Typography>
        <Button component={Link} href="/" variant="outlined">
          Back to All Tasks
        </Button>
      </Box>

      <Paper
        elevation={4}
        sx={{
          p: 3,
          borderRadius: 2,
        }}
      >
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {task.title}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" gutterBottom>
          Created: {formattedCreated}
        </Typography>

        <Typography variant="body2" gutterBottom>
          Due: {task.due_date || "UNSPECIFIED"}
        </Typography>

        <Typography variant="body2" gutterBottom>
          Status: {task.status || "UNSPECIFIED"}
        </Typography>

        <Divider sx={{ my: 3 }} />
        <Typography variant="h5" gutterBottom>
          Description
        </Typography>

        <Typography variant="body1" gutterBottom>
          {task.description || "Description Not Provided"}
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          <Button
            component={Link}
            href={`/tasks/edit/${id}`}
            variant="contained"
            color="primary"
          >
            Edit
          </Button>
          <Button
            onClick={() => mutation.mutate()}
            variant="outlined"
            color="error"
          >
            Delete
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
