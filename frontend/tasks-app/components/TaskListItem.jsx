"use client";

import {
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
  Paper,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "@/lib/api/tasks";
import { statusColorMap } from "@/utils/status-color-mapping";

export default function TaskListItem({ task }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => deleteTask(task.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  return (
    <Paper
      elevation={2}
      sx={{
        p: 2,
        mb: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Typography variant="h6">{task.title}</Typography>

        <Chip
          label={task.status}
          color={statusColorMap[task.status.toLocaleLowerCase()] || "primary"}
          size="small"
        />
      </Box>

      <Box>
        <IconButton component={Link} href={`/tasks/${task.id}/edit`}>
          <EditIcon />
        </IconButton>

        <IconButton
          color="error"
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
        >
          <DeleteIcon />
        </IconButton>
      </Box>
    </Paper>
  );
}
