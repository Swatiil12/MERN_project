import { useState } from "react";

import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Grid,
  Box,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Preferences() {
  const navigate = useNavigate();

  const [preferences, setPreferences] = useState({
    minBudget: "",
    maxBudget: "",
    maxDistance: "",
    accommodationType: "",
    room: "",
    gender: "Any",
    facilities: [],
  });

  const facilities = [
    "Wi-Fi",
    "Food",
    "AC",
    "Laundry",
    "CCTV",
    "Parking",
    "Power Backup",
    "Attached Bathroom",
  ];

  const handleChange = (e) => {
    setPreferences({
      ...preferences,
      [e.target.name]: e.target.value,
    });
  };

  const handleFacilityChange = (facility) => {
    const current = preferences.facilities;

    const updated = current.includes(facility)
      ? current.filter((item) => item !== facility)
      : [...current, facility];

    setPreferences({
      ...preferences,
      facilities: updated,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "preferences",
      JSON.stringify(preferences)
    );

    navigate("/accommodations");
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
            Set Your Preferences
          </Typography>

          <Typography
            color="text.secondary"
            textAlign="center"
            sx={{ mb: 4 }}
          >
            Tell us what type of accommodation you need.
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Minimum Budget"
                  name="minBudget"
                  type="number"
                  value={preferences.minBudget}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Maximum Budget"
                  name="maxBudget"
                  type="number"
                  value={preferences.maxBudget}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Maximum Distance (km)"
                  name="maxDistance"
                  type="number"
                  value={preferences.maxDistance}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Accommodation Type</InputLabel>

                  <Select
                    name="accommodationType"
                    value={preferences.accommodationType}
                    label="Accommodation Type"
                    onChange={handleChange}
                  >
                    <MenuItem value="PG">PG</MenuItem>
                    <MenuItem value="Hostel">Hostel</MenuItem>
                    <MenuItem value="Flat">Flat</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Room Type</InputLabel>

                  <Select
                    name="room"
                    value={preferences.room}
                    label="Room Type"
                    onChange={handleChange}
                  >
                    <MenuItem value="Single">Single</MenuItem>
                    <MenuItem value="Double">Double</MenuItem>
                    <MenuItem value="Triple">Triple</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <FormControl sx={{ mt: 4 }}>
              <FormLabel>Gender Preference</FormLabel>

              <RadioGroup
                row
                name="gender"
                value={preferences.gender}
                onChange={handleChange}
              >
                <FormControlLabel
                  value="Male"
                  control={<Radio />}
                  label="Male"
                />

                <FormControlLabel
                  value="Female"
                  control={<Radio />}
                  label="Female"
                />

                <FormControlLabel
                  value="Any"
                  control={<Radio />}
                  label="Any"
                />
              </RadioGroup>
            </FormControl>

            <Typography variant="h6" sx={{ mt: 4 }}>
              Required Facilities
            </Typography>

            <Grid container>
              {facilities.map((facility) => (
                <Grid item xs={12} sm={6} key={facility}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={preferences.facilities.includes(
                          facility
                        )}
                        onChange={() =>
                          handleFacilityChange(facility)
                        }
                      />
                    }
                    label={facility}
                  />
                </Grid>
              ))}
            </Grid>

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 4 }}
            >
              Find Accommodation
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
}

export default Preferences;