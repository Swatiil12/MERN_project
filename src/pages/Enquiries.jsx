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

function Enquiries() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (!savedUser) {
        alert("Please login first.");
        navigate("/login");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/enquiries/owner/${savedUser.id}`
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

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/enquiries/${id}/status`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert(`Enquiry ${status} successfully!`);

      setEnquiries(
        enquiries.map((enquiry) =>
          enquiry._id === id
            ? {
                ...enquiry,
                status: status,
              }
            : enquiry
        )
      );
    } catch (error) {
      console.log(error);
      alert("Unable to connect to server");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <Container sx={{ py: 6 }}>
          <Typography textAlign="center">
            Loading enquiries...
          </Typography>
        </Container>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
        >
          Student Enquiries
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          sx={{ mt: 1, mb: 5 }}
        >
          View and manage enquiries from students.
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
              sx={{ mt: 1 }}
            >
              Student enquiries will appear here.
            </Typography>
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
                  mb: 2,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                >
                  {enquiry.student?.name || "Student"}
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
                📧 <strong>Email:</strong>{" "}
                {enquiry.student?.email || "Not provided"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                📱 <strong>Phone:</strong>{" "}
                {enquiry.student?.phone || "Not provided"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                🏠 <strong>Property:</strong>{" "}
                {enquiry.property?.propertyName ||
                  "Property"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                📍 <strong>Location:</strong>{" "}
                {enquiry.property?.location ||
                  "Not provided"}
              </Typography>

              <Typography sx={{ mb: 1 }}>
                💰 <strong>Rent:</strong> ₹
                {enquiry.property?.rent || "N/A"}
              </Typography>

              <Typography sx={{ mb: 2 }}>
                🛏️ <strong>Room:</strong>{" "}
                {enquiry.property?.roomType ||
                  "Not provided"}
              </Typography>

              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  mb: 3,
                  backgroundColor: "#fafafa",
                }}
              >
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  Student Message
                </Typography>

                <Typography>
                  {enquiry.message}
                </Typography>
              </Paper>

              {enquiry.status === "pending" && (
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                  }}
                >
                  <Button
                    variant="contained"
                    color="success"
                    fullWidth
                    onClick={() =>
                      updateStatus(
                        enquiry._id,
                        "accepted"
                      )
                    }
                  >
                    Accept
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    fullWidth
                    onClick={() =>
                      updateStatus(
                        enquiry._id,
                        "rejected"
                      )
                    }
                  >
                    Reject
                  </Button>
                </Box>
              )}
            </Paper>
          ))
        )}

        <Button
          variant="text"
          sx={{ mt: 2 }}
          onClick={() =>
            navigate("/owner-dashboard")
          }
        >
          ← Back to Dashboard
        </Button>
      </Container>
    </>
  );
}

export default Enquiries;