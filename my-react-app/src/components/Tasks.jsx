/*import { DataGrid } from "@mui/x-data-grid";
import { Box, Button } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import DeleteIcon from "@mui/icons-material/Delete";

const Tasks = ({ tasks, onDelete, toggleStatus }) => {
  const columns = [
    { field: "text", headerName: "Task", flex: 2, minWidth: 150 },
    { field: "day", headerName: "Day & Time", flex: 2, minWidth: 150 },
    { field: "status", headerName: "Status", flex: 1, minWidth: 100 },
    {
      field: "actions",
      headerName: "Actions",
      flex: 2,
      minWidth: 200,
      renderCell: (params) => (
        <>
          <Button
            size="small"
            startIcon={<DoneIcon />}
            onClick={() => toggleStatus(params.row.id)}
          >
            {params.row.status === "pending" ? "Complete" : "Pending"}
          </Button>

          <Button
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => onDelete(params.row.id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  const rows = tasks.map((task, index) => ({
    id: index,
    ...task,
  }));

  return (
    <Box mt={4} sx={{ width: "100%" }}>
      <DataGrid
        autoHeight
        rows={rows}
        columns={columns}
        pageSizeOptions={[5]}
        initialState={{
          pagination:{
            paginationModel:{pageSize:5,page:0},
          },
        }}
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default Tasks;
*/
import { DataGrid } from "@mui/x-data-grid";
import { Box, Button, Chip } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import DeleteIcon from "@mui/icons-material/Delete";

const Tasks = ({ tasks, onDelete, toggleStatus }) => {
  const columns = [
    { field: "text", headerName: "Task", flex: 2 },
    { field: "day", headerName: "Date & Time", flex: 2 },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => (
        <Chip
          label={params.row.status}
          color={
            params.row.status === "completed"
              ? "success"
              : "warning"
          }
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 2,
      renderCell: (params) => (
        <>
          <Button
            size="small"
            startIcon={<DoneIcon />}
            onClick={() => toggleStatus(params.row.id)}
          >
            Toggle
          </Button>

          <Button
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => onDelete(params.row.id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <Box mt={4}>
      <DataGrid
        autoHeight
        rows={tasks}
        columns={columns}
        pageSizeOptions={[5]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 5, page: 0 },
          },
        }}
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default Tasks;
