import { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  MenuItem,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    accountType: "student",
    college: "",
  });

  const colleges = [
    "D. Y. Patil College of Engineering, Kolhapur",
    "KIT College of Engineering, Kolhapur",
    "Shivaji University, Kolhapur",
    "Government College of Engineering, Kolhapur",
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          accountType: form.accountType,
          college: form.college,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert("Registration successful!");

    navigate("/login");
  } catch (error) {
    console.log(error);
    alert("Unable to connect to server");
  }
};

  return (
    <>
      <Navbar />

      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Paper elevation={4} sx={{ p: 4 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            textAlign="center"
            gutterBottom
          >
            Create Account
          </Typography>

          <Typography
            color="text.secondary"
            textAlign="center"
            sx={{ mb: 3 }}
          >
            {form.accountType === "student"
              ? "Register to find your accommodation"
              : "Register to list and manage your properties"}
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              name="name"
              label="Full Name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="phone"
              label="Phone"
              value={form.phone}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="password"
              label="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            />

            <TextField
              select
              name="accountType"
              label="Account Type"
              value={form.accountType}
              onChange={handleChange}
              fullWidth
              required
              margin="normal"
            >
              <MenuItem value="student">Student</MenuItem>
              <MenuItem value="owner">Property Owner</MenuItem>
            </TextField>

            {form.accountType === "student" && (
              <TextField
                select
                name="college"
                label="College"
                value={form.college}
                onChange={handleChange}
                fullWidth
                required
                margin="normal"
              >
                {colleges.map((college) => (
                  <MenuItem key={college} value={college}>
                    {college}
                  </MenuItem>
                ))}
              </TextField>
            )}

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              sx={{ mt: 3 }}
            >
              Register
            </Button>
          </Box>

          <Typography textAlign="center" sx={{ mt: 3 }}>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </Typography>
        </Paper>
      </Container>
    </>
  );
}

export default Register;