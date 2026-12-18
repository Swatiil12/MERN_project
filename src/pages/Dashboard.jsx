import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Chip,
  Divider,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      navigate("/login");
      return;
    }

    setUser(savedUser);

    if (savedUser.accountType === "student") {
      fetchEnquiries(savedUser.id);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchEnquiries = async (studentId) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/enquiries/student/${studentId}`
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setEnquiries(data);
    } catch (error) {
      console.log(error);
      alert("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  if (!user || loading) {
    return (
      <>
        <Navbar />

        <Container sx={{ py: 6 }}>
          <Typography textAlign="center">
            Loading dashboard...
          </Typography>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Welcome, {user.name}! 👋
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Manage your accommodation search and enquiries.
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            mb: 5,
          }}
        >
          <Button
            variant="contained"
            onClick={() => navigate("/select-college")}
          >
            Find Accommodation
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/accommodations")}
          >
            View Accommodations
          </Button>
        </Box>

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mb: 3 }}
        >
          My Enquiries
        </Typography>

        {enquiries.length === 0 ? (
          <Paper
            elevation={3}
            sx={{
              p: 5,
              textAlign: "center",
            }}
          >
            <Typography variant="h6">
              No enquiries yet.
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1, mb: 3 }}
            >
              Browse accommodations and contact an owner
              when you find a property you like.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/accommodations")}
            >
              Browse Accommodations
            </Button>
          </Paper>
        ) : (
          enquiries.map((enquiry) => (
            <Paper
              key={enquiry._id}
              elevation={3}
              sx={{
                p: 3,
                mb: 3,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                  mb: 2,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                >
                  {enquiry.property?.propertyName ||
                    "Property"}
                </Typography>

                <Chip
                  label={enquiry.status}
                  color={
                    enquiry.status === "accepted"
                      ? "success"
                      : enquiry.status === "rejected"
                      ? "error"
                      : "warning"
                  }
                  sx={{
                    textTransform: "capitalize",
                  }}
                />
              </Box>

              <Divider sx={{ mb: 2 }} />

              <Typography sx={{ mb: 1 }}>
                📍 <strong>Location:</strong>{" "}
                {enquiry.property?.location ||
                  "Not provided"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                🏫 <strong>College:</strong>{" "}
                {enquiry.property?.nearbyCollege ||
                  "Not provided"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                💰 <strong>Rent:</strong> ₹
                {enquiry.property?.rent || "N/A"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                🛏️ <strong>Room:</strong>{" "}
                {enquiry.property?.roomType ||
                  "Not provided"}
              </Typography>

              <Typography sx={{ mb: 2 }}>
                👤 <strong>Owner:</strong>{" "}
                {enquiry.owner?.name ||
                  "Property Owner"}
              </Typography>

              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  backgroundColor: "#fafafa",
                }}
              >
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  Your Message
                </Typography>

                <Typography>
                  {enquiry.message}
                </Typography>
              </Paper>

              {enquiry.status === "pending" && (
                <Typography
                  color="text.secondary"
                  sx={{ mt: 2 }}
                >
                  ⏳ Waiting for the owner to respond.
                </Typography>
              )}

              {enquiry.status === "accepted" && (
                <Typography
                  color="success.main"
                  sx={{ mt: 2, fontWeight: "bold" }}
                >
                  ✓ Your enquiry has been accepted!
                </Typography>
              )}

              {enquiry.status === "rejected" && (
                <Typography
                  color="error.main"
                  sx={{ mt: 2, fontWeight: "bold" }}
                >
                  ✕ Your enquiry was rejected.
                </Typography>
              )}
            </Paper>
          ))
        )}
      </Container>
    </>
  );
}

export default Dashboard;