import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  Grid,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function OwnerDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Owner Dashboard
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Manage your properties and student enquiries
            </Typography>
          </Box>

          <Button
            variant="outlined"
            color="error"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                textAlign: "center",
                height: "100%",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                My Properties
              </Typography>

              <Typography color="text.secondary" sx={{ my: 2 }}>
                View and manage your listed accommodations.
              </Typography>

              <Button
                variant="contained"
                onClick={() => navigate("/my-properties")}
              >
                View Properties
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                textAlign: "center",
                height: "100%",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                Add Property
              </Typography>

              <Typography color="text.secondary" sx={{ my: 2 }}>
                Add a new hostel, PG, room, or accommodation.
              </Typography>

              <Button
                variant="contained"
                onClick={() => navigate("/add-property")}
              >
                Add Property
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                textAlign: "center",
                height: "100%",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                Student Enquiries
              </Typography>

              <Typography color="text.secondary" sx={{ my: 2 }}>
                Check messages and enquiries from students.
              </Typography>

              <Button
                variant="contained"
                onClick={() => navigate("/enquiries")}
              >
                View Enquiries
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default OwnerDashboard;