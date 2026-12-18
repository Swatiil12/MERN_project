import { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Chip,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function MyProperties() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch owner's properties
  const fetchProperties = async () => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (!savedUser) {
        alert("Please login first.");
        navigate("/login");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/properties/my-properties/${savedUser.id}`
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      setProperties(data);
    } catch (error) {
      console.log(error);
      alert("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Delete property
  const deleteProperty = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/properties/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Property deleted successfully!");

      // Remove deleted property from screen
      setProperties(
        properties.filter((property) => property._id !== id)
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
            Loading properties...
          </Typography>
        </Container>
      </>
    );
  }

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
              My Properties
            </Typography>

            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Manage your listed accommodations
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={() => navigate("/add-property")}
          >
            + Add Property
          </Button>
        </Box>

        {properties.length === 0 ? (
          <Paper
            elevation={3}
            sx={{
              p: 5,
              textAlign: "center",
            }}
          >
            <Typography variant="h6">
              No properties added yet.
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1, mb: 3 }}
            >
              Add your first property to start receiving student enquiries.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/add-property")}
            >
              Add Property
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {properties.map((property) => (
              <Grid
                item
                xs={12}
                md={6}
                lg={4}
                key={property._id}
              >
                <Paper
                  elevation={3}
                  sx={{
                    p: 3,
                    height: "100%",
                  }}
                >
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    gutterBottom
                  >
                    {property.propertyName}
                  </Typography>

                  <Chip
                    label={
                      property.roomsAvailable > 0
                        ? "Available"
                        : "Full"
                    }
                    color={
                      property.roomsAvailable > 0
                        ? "success"
                        : "error"
                    }
                    size="small"
                    sx={{ mb: 2 }}
                  />

                  <Typography sx={{ mb: 1 }}>
                    📍 <strong>Location:</strong>{" "}
                    {property.location}
                  </Typography>

                  <Typography sx={{ mb: 1 }}>
                    🏫 <strong>College:</strong>{" "}
                    {property.nearbyCollege}
                  </Typography>

                  <Typography sx={{ mb: 1 }}>
                    🛏️ <strong>Room:</strong>{" "}
                    {property.roomType}
                  </Typography>

                  <Typography sx={{ mb: 1 }}>
                    💰 <strong>Rent:</strong> ₹
                    {property.rent}/month
                  </Typography>

                  <Typography sx={{ mb: 1 }}>
                    🚪 <strong>Rooms:</strong>{" "}
                    {property.roomsAvailable}
                  </Typography>

                  <Typography sx={{ mb: 2 }}>
                    👤 <strong>Suitable for:</strong>{" "}
                    {property.gender}
                  </Typography>

                  <Button
                    variant="outlined"
                    color="error"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() =>
                      deleteProperty(property._id)
                    }
                  >
                    Delete Property
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}

        <Button
          variant="text"
          sx={{ mt: 4 }}
          onClick={() => navigate("/owner-dashboard")}
        >
          ← Back to Dashboard
        </Button>
      </Container>
    </>
  );
}

export default MyProperties;