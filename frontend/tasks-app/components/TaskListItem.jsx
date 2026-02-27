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
import { useRouter } from "next/navigation";

export default function TaskListItem({ task }) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: () => deleteTask(task.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  return (
    <Paper
      onClick={() => router.push(`/tasks/${task.id}`)}
      elevation={2}
      sx={{
        p: 2,
        mb: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        textDecoration: "none",
        cursor: "pointer",
        "&:hover": {
          backgroundColor: "action.hover",
        },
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
        <IconButton
          component={Link}
          href={`/tasks/edit/${task.id}`}
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/tasks/edit/${task.id}`);
          }}
        >
          <EditIcon />
        </IconButton>

        <IconButton
          color="error"
          onClick={(e) => {
            e.stopPropagation();
            mutation.mutate();
          }}
          disabled={mutation.isPending}
        >
          <DeleteIcon />
        </IconButton>
      </Box>
    </Paper>
  );
}
