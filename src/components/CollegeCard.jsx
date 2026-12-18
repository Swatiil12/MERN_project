import {
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

function CollegeCard({
  college,
  selected,
  onSelect,
}) {
  return (
    <Card
      sx={{
        height: "100%",
        border: selected
          ? "2px solid #4F46E5"
          : "1px solid #E2E8F0",
        boxShadow: selected ? 4 : 1,
      }}
    >
      <CardContent>
        <Typography variant="h6" fontWeight="bold">
          {college.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {college.location}
        </Typography>

        <Button
          variant={selected ? "contained" : "outlined"}
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => onSelect(college)}
        >
          {selected ? "Selected" : "Select College"}
        </Button>
      </CardContent>
    </Card>
  );
}

export default CollegeCard;