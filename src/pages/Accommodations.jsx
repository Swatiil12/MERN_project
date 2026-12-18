import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Grid,
  Box,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import AccommodationCard from "../components/AccommodationCard";

function Accommodations() {
  const navigate = useNavigate();

  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/properties"
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      const formattedProperties = data.map((property) => ({
        id: property._id,
        name: property.propertyName,
        rent: property.rent,
        distance: "N/A",
        type: property.roomType,
        room: property.roomType,

        facilities: [
          property.wifi ? "Wi-Fi" : null,
          property.food ? "Food" : null,
          property.parking ? "Parking" : null,
          property.laundry ? "Laundry" : null,
        ].filter(Boolean),

        location: property.location,
        nearbyCollege: property.nearbyCollege,
        deposit: property.deposit,
        roomsAvailable: property.roomsAvailable,
        gender: property.gender,
        description: property.description,

        ownerId: property.owner?._id,
        ownerName: property.owner?.name || "Property Owner",
        ownerEmail: property.owner?.email || "Not provided",
        ownerPhone: property.owner?.phone || "Not provided",
      }));

      setAccommodations(formattedProperties);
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

  const sendEnquiry = async (accommodation) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    const message = window.prompt(
      `Send an enquiry to ${accommodation.ownerName}:`
    );

    if (!message) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/enquiries",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            student: user.id,
            owner: accommodation.ownerId,
            property: accommodation.id,
            message: message,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Enquiry sent successfully!");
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
            Loading accommodations...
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
          textAlign="center"
        >
          Accommodation Results
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          sx={{ mt: 1, mb: 5 }}
        >
          Accommodation options based on your preferences.
        </Typography>

        {accommodations.length === 0 ? (
          <Box textAlign="center" sx={{ py: 5 }}>
            <Typography variant="h6">
              No accommodations available yet.
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Please check again later.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {accommodations.map((accommodation) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={accommodation.id}
              >
                <AccommodationCard
                  accommodation={accommodation}
                />

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ mt: 1 }}
                  onClick={() =>
                    sendEnquiry(accommodation)
                  }
                >
                  Contact Owner
                </Button>
              </Grid>
            ))}
          </Grid>
        )}

        <Box textAlign="center" sx={{ mt: 5 }}>
          <Button
            variant="outlined"
            onClick={() => navigate("/preferences")}
          >
            Change Preferences
          </Button>
        </Box>
      </Container>
    </>
  );
}

export default Accommodations;