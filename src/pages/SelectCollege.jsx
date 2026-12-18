import { useState } from "react";

import {
  Container,
  Typography,
  TextField,
  Grid,
  Box,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import CollegeCard from "../components/CollegeCard";

const colleges = [
  {
    name: "D. Y. Patil College of Engineering",
    location: "Kolhapur",
  },
  {
    name: "KIT College of Engineering",
    location: "Kolhapur",
  },
  {
    name: "Shivaji University",
    location: "Kolhapur",
  },
  {
    name: "Government College of Engineering",
    location: "Kolhapur",
  },
];

function SelectCollege() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedCollege, setSelectedCollege] = useState(null);

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (college) => {
    setSelectedCollege(college);
    localStorage.setItem(
      "selectedCollege",
      JSON.stringify(college)
    );

    navigate("/preferences");
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          textAlign="center"
        >
          Select Your College
        </Typography>

        <Typography
          color="text.secondary"
          textAlign="center"
          sx={{ mt: 1, mb: 4 }}
        >
          Choose your college to find nearby accommodation.
        </Typography>

        <Box sx={{ maxWidth: 600, mx: "auto", mb: 5 }}>
          <TextField
            fullWidth
            label="Search College"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <Grid container spacing={3}>
          {filteredColleges.map((college) => (
            <Grid item xs={12} sm={6} key={college.name}>
              <CollegeCard
                college={college}
                selected={
                  selectedCollege?.name === college.name
                }
                onSelect={handleSelect}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export default SelectCollege;