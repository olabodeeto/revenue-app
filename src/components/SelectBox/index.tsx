import { MenuItem, Select, TextField } from "@mui/material";

interface Props {
  fullWidth?: boolean;
  errorText?: string;
  type?: string;
  arrItem?: any[];
  [x: string | number | symbol]: unknown;
}
export default ({ fullWidth, arrItem = [], errorText, ...props }: Props) => {
  return (
    <Select fullWidth displayEmpty {...props}>
      <MenuItem></MenuItem>
      {arrItem.map((category) => (
        <MenuItem key={category.id} value={category.id}>
          {category.name}
        </MenuItem>
      ))}
    </Select>
  );
};
