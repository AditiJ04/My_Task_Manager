import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

const AddTaskDialog = ({
  open,
  onClose,
  text,
  setText,
  day,
  setDay,
  addTask,
}) => {
  const handleAdd = () => {
    addTask();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add New Task</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Task"
            fullWidth
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          {/*<TextField
            label="Day & Time"
            fullWidth
            value={day}
            onChange={(e) => setDay(e.target.value)}
          />*/}

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateTimePicker
              label="Select Date & Time"
              value={day}
              onChange={(newValue) => setDay(newValue)}
              slotProps={{
                textField: { fullWidth: true },
              }}
            />
          </LocalizationProvider>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          startIcon={<CloseIcon />}
          variant="contained"
          color="error"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button startIcon={<AddIcon />} variant="contained" onClick={handleAdd}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTaskDialog;
