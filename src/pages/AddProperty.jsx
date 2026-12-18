import { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  MenuItem,
  FormControlLabel,
  Checkbox,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddProperty() {
  const navigate = useNavigate();

  const [property, setProperty] = useState({
    propertyName: "",
    location: "",
    nearbyCollege: "",
    roomType: "",
    rent: "",
    deposit: "",
    roomsAvailable: "",
    gender: "",
    description: "",
    wifi: false,
    food: false,
    parking: false,
    laundry: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProperty({
      ...property,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Get logged-in user
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (!savedUser) {
        alert("Please login first.");
        navigate("/login");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/properties",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...property,
            rent: Number(property.rent),
            deposit: Number(property.deposit),
            roomsAvailable: Number(property.roomsAvailable),
            owner: savedUser.id,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Property added successfully!");

      navigate("/my-properties");
    } catch (error) {
      console.log(error);
      alert("Unable to connect to server");
    }
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Paper elevation={4} sx={{ p: 4 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            gutterBottom
          >
            Add New Property
          </Typography>

          <Typography
            color="text.secondary"
            textAlign="center"
            sx={{ mb: 3 }}
          >
            Add details about your accommodation
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              name="propertyName"
              label="Property Name"
              value={property.propertyName}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="location"
              label="Location / Address"
              value={property.location}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              select
              name="nearbyCollege"
              label="Nearby College"
              value={property.nearbyCollege}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              <MenuItem value="D. Y. Patil College of Engineering, Kolhapur">
                D. Y. Patil College of Engineering, Kolhapur
              </MenuItem>

              <MenuItem value="KIT College of Engineering, Kolhapur">
                KIT College of Engineering, Kolhapur
              </MenuItem>

              <MenuItem value="Shivaji University, Kolhapur">
                Shivaji University, Kolhapur
              </MenuItem>

              <MenuItem value="Government College of Engineering, Kolhapur">
                Government College of Engineering, Kolhapur
              </MenuItem>
            </TextField>

            <TextField
              select
              name="roomType"
              label="Room Type"
              value={property.roomType}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              <MenuItem value="Single Room">Single Room</MenuItem>
              <MenuItem value="Double Sharing">Double Sharing</MenuItem>
              <MenuItem value="Triple Sharing">Triple Sharing</MenuItem>
              <MenuItem value="PG">PG</MenuItem>
              <MenuItem value="Hostel">Hostel</MenuItem>
            </TextField>

            <TextField
              name="rent"
              label="Monthly Rent (₹)"
              type="number"
              value={property.rent}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="deposit"
              label="Security Deposit (₹)"
              type="number"
              value={property.deposit}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="roomsAvailable"
              label="Rooms Available"
              type="number"
              value={property.roomsAvailable}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              select
              name="gender"
              label="Suitable For"
              value={property.gender}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Any">Any</MenuItem>
            </TextField>

            <TextField
              name="description"
              label="Property Description"
              value={property.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={4}
              margin="normal"
              placeholder="Describe your property, facilities, rules, etc."
            />

            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ mt: 3, mb: 1 }}
            >
              Facilities
            </Typography>

            <FormControlLabel
              control={
                <Checkbox
                  name="wifi"
                  checked={property.wifi}
                  onChange={handleChange}
                />
              }
              label="Wi-Fi"
            />

            <FormControlLabel
              control={
                <Checkbox
                  name="food"
                  checked={property.food}
                  onChange={handleChange}
                />
              }
              label="Food"
            />

            <FormControlLabel
              control={
                <Checkbox
                  name="parking"
                  checked={property.parking}
                  onChange={handleChange}
                />
              }
              label="Parking"
            />

            <FormControlLabel
              control={
                <Checkbox
                  name="laundry"
                  checked={property.laundry}
                  onChange={handleChange}
                />
              }
              label="Laundry"
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 3 }}
            >
              Add Property
            </Button>

            <Button
              variant="outlined"
              size="large"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => navigate("/owner-dashboard")}
            >
              Back to Dashboard
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
}

export default AddProperty;