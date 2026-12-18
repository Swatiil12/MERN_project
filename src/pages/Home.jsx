import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  TextField,
} from "@mui/material";

import {
  Search,
  LocationOn,
  CompareArrows,
  CheckCircle,
} from "@mui/icons-material";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Box
        sx={{
          backgroundColor: "#F8FAFC",
          py: 10,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography
                variant="h2"
                fontWeight="bold"
                color="#1E293B"
                gutterBottom
              >
                Find Your Perfect Student Accommodation
              </Typography>

              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mb: 4 }}
              >
                Find comfortable and affordable accommodation
                near your college based on your preferences.
              </Typography>

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/select-college"
                  startIcon={<Search />}
                >
                  Find Accommodation
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/register"
                >
                  Get Started
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={5}>
              <Card elevation={4}>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h6" gutterBottom>
                    Quick Search
                  </Typography>

                  <TextField
                    fullWidth
                    label="Enter your college"
                    placeholder="Search college..."
                    InputProps={{
                      startAdornment: <Search sx={{ mr: 1 }} />,
                    }}
                  />

                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    component={Link}
                    to="/select-college"
                  >
                    Search
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h4"
          textAlign="center"
          fontWeight="bold"
          gutterBottom
        >
          Why Use StayFinder?
        </Typography>

        <Grid container spacing={3} sx={{ mt: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <FeatureCard
              icon={<Search />}
              title="Easy Search"
              text="Search accommodation easily using your preferences."
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FeatureCard
              icon={<LocationOn />}
              title="Nearby Locations"
              text="Find accommodation close to your college."
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FeatureCard
              icon={<CompareArrows />}
              title="Compare Properties"
              text="Compare different accommodation options."
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FeatureCard
              icon={<CheckCircle />}
              title="Easy Booking"
              text="Choose suitable accommodation conveniently."
            />
          </Grid>
        </Grid>
      </Container>

      {/* How It Works */}
      <Box sx={{ backgroundColor: "#F8FAFC", py: 8 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            textAlign="center"
            fontWeight="bold"
          >
            How It Works
          </Typography>

          <Grid container spacing={3} sx={{ mt: 3 }}>
            {[
              "Register or Login",
              "Select Your College",
              "Set Your Preferences",
              "View Accommodation",
            ].map((step, index) => (
              <Grid item xs={12} sm={6} md={3} key={step}>
                <Card>
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h4"
                      color="primary"
                      fontWeight="bold"
                    >
                      {index + 1}
                    </Typography>

                    <Typography variant="h6" sx={{ mt: 1 }}>
                      {step}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Footer />
    </>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <Card sx={{ height: "100%" }}>
      <CardContent sx={{ textAlign: "center" }}>
        <Box color="primary.main" sx={{ mb: 2 }}>
          {icon}
        </Box>

        <Typography variant="h6" fontWeight="bold">
          {title}
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {text}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default Home;