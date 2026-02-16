/*import { useState, useMemo } from "react";
import {
  Box,
  Paper,
  Stack,
  Button,
  Typography,
  IconButton,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";

import Header from "./components/Header";
import Tasks from "./components/Tasks";
import AddTaskDialog from "./components/AddTaskDialog";
import getTheme from "./components/theme";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [day, setDay] = useState(null);
  const [filter, setFilter] = useState("all");
  const [mode, setMode] = useState("light");
  const [open, setOpen] = useState(false);

  const theme = useMemo(() => getTheme(mode), [mode]);

  {
    /*const addTask = () => {
    if (!text || !day) return;
    setTasks([...tasks, { text, day, status: "pending" }]);
    setText("");
    setDay("");
  };
  const addTask = () => {
    if (!text.trim() || !day) return false;

    const newTask = {
      id: Date.now(),
      text,
      day: day.format("DD/MM/YYYY hh:mm A"), // 👈 date + time format
      status: "pending",
    };

    setTasks([...tasks, newTask]);
    setText("");
    setDay(null);
    return true;
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleStatus = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index
          ? {
              ...task,
              status: task.status === "pending" ? "completed" : "pending",
            }
          : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#524f4f",
          p: 2,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            width: "100%",
            maxWidth: {
              xs: "95%", // mobile
              sm: 520, // small tablets
              md: 720, // tablets / small laptops
              lg: 850, // desktops
            },
            minHeight: {
              xs: "auto",
              sm: 420,
              md: 500,
            },
            borderRadius: 4,
            p: {
              xs: 2,
              sm: 3,
              md: 4,
            },
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Header />
            <IconButton
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              {mode === "light" ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
          </Stack>

          <Button
            startIcon={<AddIcon />}
            fullWidth
            variant="contained"
            sx={{ mt: 3, borderRadius: 2 }}
            onClick={() => setOpen(true)}
          >
            Add Task
          </Button>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={3}>
            {["all", "pending", "completed"].map((f) => (
              <Button
                key={f}
                fullWidth
                variant={filter === f ? "contained" : "outlined"}
                onClick={() => setFilter(f)}
              >
                {f.toUpperCase()}
              </Button>
            ))}
          </Stack>

          {filteredTasks.length ? (
            <Tasks
              tasks={filteredTasks}
              onDelete={deleteTask}
              toggleStatus={toggleStatus}
            />
          ) : (
            <Typography align="center" mt={4}>
              No tasks available
            </Typography>
          )}
        </Paper>

        <AddTaskDialog
          open={open}
          onClose={() => setOpen(false)}
          text={text}
          setText={setText}
          day={day}
          setDay={setDay}
          addTask={addTask}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
*/


/*
import { useState, useMemo, useEffect } from "react";
import {
  Box,
  Paper,
  Stack,
  Button,
  Typography,
  IconButton,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";

import Header from "./components/Header";
import Tasks from "./components/Tasks";
import AddTaskDialog from "./components/AddTaskDialog";
import getTheme from "./components/theme";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );
  const [text, setText] = useState("");
  const [day, setDay] = useState(null);
  const [mode, setMode] = useState("light");
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all"); // 👈 FILTER STATE

  const theme = useMemo(() => getTheme(mode), [mode]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim() || !day) return false;

    const newTask = {
      id: Date.now(),
      text,
      day: day.format("MMM D, YYYY • h:mm A"),
      status: "pending",
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");
    setDay(null);
    return true;
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "pending" ? "completed" : "pending",
            }
          : task,
      ),
    );
  };

  // 👇 FILTER LOGIC
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: theme.palette.background.default,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 3,
        }}
      >
        <Paper sx={{ width: "100%", maxWidth: 900, p: 4 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Header />
            <IconButton
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              {mode === "light" ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
          </Stack>

          <Button
            startIcon={<AddIcon />}
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            onClick={() => setOpen(true)}
          >
            Add Task
          </Button>

          {/* 👇 FILTER BUTTONS 
          <Stack direction="row" spacing={2} mt={3}>
            {["all", "pending", "completed"].map((f) => (
              <Button
                key={f}
                fullWidth
                variant={filter === f ? "contained" : "outlined"}
                onClick={() => setFilter(f)}
              >
                {f.toUpperCase()}
              </Button>
            ))}
          </Stack>

          {filteredTasks.length ? (
            <Tasks
              tasks={filteredTasks}
              onDelete={deleteTask}
              toggleStatus={toggleStatus}
            />
          ) : (
            <Typography align="center" mt={4}>
              No tasks available
            </Typography>
          )}
        </Paper>

        <AddTaskDialog
          open={open}
          onClose={() => setOpen(false)}
          text={text}
          setText={setText}
          day={day}
          setDay={setDay}
          addTask={addTask}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
*/

import { useState, useMemo, useEffect } from "react";
import {
  Box,
  Paper,
  Stack,
  Button,
  Typography,
  IconButton,
  TextField,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";

import Header from "./components/Header";
import Tasks from "./components/Tasks";
import AddTaskDialog from "./components/AddTaskDialog";
import getTheme from "./components/theme";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [text, setText] = useState("");
  const [day, setDay] = useState(null);
  const [mode, setMode] = useState("light");
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const theme = useMemo(() => getTheme(mode), [mode]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim() || !day) return false;

    const newTask = {
      id: Date.now(),
      text,
      day: day.toISOString(), // store raw date
      status: "pending",
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");
    setDay(null);
    return true;
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "pending"
                  ? "completed"
                  : "pending",
            }
          : task
      )
    );
  };

  // Dashboard Counters
  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  // Filter + Search Logic
  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "all") return true;
      return task.status === filter;
    })
    .filter((task) =>
      task.text.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: theme.palette.background.default,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 3,
        }}
      >
        <Paper sx={{ width: "100%", maxWidth: 950, p: 4 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Header />
            <IconButton
              onClick={() =>
                setMode(mode === "light" ? "dark" : "light")
              }
            >
              {mode === "light" ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
          </Stack>

          <Button
            startIcon={<AddIcon />}
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            onClick={() => setOpen(true)}
          >
            Add Task
          </Button>

          {/* 🔥 Dashboard Counters */}
          <Stack direction="row" spacing={2} mt={3}>
            <Paper sx={{ p: 2, flex: 1, textAlign: "center" }}>
              <Typography variant="h6">{totalTasks}</Typography>
              <Typography variant="body2">
                Total Tasks
              </Typography>
            </Paper>

            <Paper sx={{ p: 2, flex: 1, textAlign: "center" }}>
              <Typography
                variant="h6"
                color="warning.main"
              >
                {pendingTasks}
              </Typography>
              <Typography variant="body2">
                Pending
              </Typography>
            </Paper>

            <Paper sx={{ p: 2, flex: 1, textAlign: "center" }}>
              <Typography
                variant="h6"
                color="success.main"
              >
                {completedTasks}
              </Typography>
              <Typography variant="body2">
                Completed
              </Typography>
            </Paper>
          </Stack>

          {/* 🔍 Search Bar */}
          <TextField
            label="Search Tasks..."
            fullWidth
            sx={{ mt: 3 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* 🔘 Filter Buttons */}
          <Stack direction="row" spacing={2} mt={3}>
            {["all", "pending", "completed"].map((f) => (
              <Button
                key={f}
                fullWidth
                variant={
                  filter === f ? "contained" : "outlined"
                }
                onClick={() => setFilter(f)}
              >
                {f.toUpperCase()}
              </Button>
            ))}
          </Stack>

          {filteredTasks.length ? (
            <Tasks
              tasks={filteredTasks}
              onDelete={deleteTask}
              toggleStatus={toggleStatus}
            />
          ) : (
            <Typography align="center" mt={4}>
              No tasks found
            </Typography>
          )}
        </Paper>

        <AddTaskDialog
          open={open}
          onClose={() => setOpen(false)}
          text={text}
          setText={setText}
          day={day}
          setDay={setDay}
          addTask={addTask}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
