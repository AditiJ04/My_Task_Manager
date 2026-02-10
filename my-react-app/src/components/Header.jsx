import { Typography, Paper } from "@mui/material";

const Header = ({ title = "Task Manager" }) => {
  return (
    <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h4" align="center" fontWeight="bold">
        {title}
      </Typography>
    </Paper>
  );
};

export default Header;
