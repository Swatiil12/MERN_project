import { Button as MuiButton } from "@mui/material";

function Button({
  children,
  onClick,
  type = "button",
  variant = "contained",
  fullWidth = false,
}) {
  return (
    <MuiButton
      type={type}
      onClick={onClick}
      variant={variant}
      fullWidth={fullWidth}
      sx={{
        backgroundColor: "#4F46E5",
        "&:hover": {
          backgroundColor: "#4338CA",
        },
      }}
    >
      {children}
    </MuiButton>
  );
}

export default Button;