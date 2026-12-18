import { TextField } from "@mui/material";

function Input({
  label,
  type = "text",
  value,
  onChange,
  required = false,
  fullWidth = true,
}) {
  return (
    <TextField
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      fullWidth={fullWidth}
      margin="normal"
    />
  );
}

export default Input;