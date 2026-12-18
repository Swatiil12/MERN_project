import { Box, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1E293B",
        color: "white",
        textAlign: "center",
        py: 4,
        mt: 6,
      }}
    >
      <Typography variant="h6">StayFinder</Typography>

      <Typography variant="body2" sx={{ mt: 1 }}>
        Find suitable student accommodation easily.
      </Typography>

      <Typography variant="body2" sx={{ mt: 2, opacity: 0.7 }}>
        © 2026 StayFinder. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;