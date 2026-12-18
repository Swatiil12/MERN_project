import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
} from "@mui/material";

function AccommodationCard({ accommodation }) {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          {accommodation.name}
        </Typography>

        <Typography color="primary" variant="h6" sx={{ mt: 1 }}>
          ₹{accommodation.rent}/month
        </Typography>

        <Typography color="text.secondary">
          {accommodation.distance} km from college
        </Typography>

        <Typography sx={{ mt: 1 }}>
          {accommodation.type} • {accommodation.room}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
          sx={{ mt: 2 }}
        >
          {accommodation.facilities.map((facility) => (
            <Chip
              key={facility}
              label={facility}
              size="small"
            />
          ))}
        </Stack>

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}

export default AccommodationCard;