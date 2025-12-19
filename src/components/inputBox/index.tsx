import { MenuItem, Select, TextField } from "@mui/material";
import RSelect from "react-select";

interface Props {
  fullWidth?: boolean;
  errorText?: string;
  type?: string;
  [x: string | number | symbol]: unknown;
  options?: any[];
  selectAll?: boolean;
}
export default ({
  fullWidth,
  type = "text",
  options,
  errorText,
  selectAll,
  ...props
}: Props) => {
  console.log(options, "opt");

  options = options instanceof Array ? options : [];
  return type === "select" ? (
    <Select error={!!errorText} {...props} fullWidth>
      {options.map((option: any, index: number) => (
        <MenuItem key={`${index}${option.value}`} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
  ) : type === "rselect" ? (
    <RSelect
      isMulti
      {...props}
      options={options}
      className="basic-multi-select"
      classNamePrefix="select"
      defaultValue={props?.value}
    />
  ) : (
    <TextField
      fullWidth={fullWidth}
      type={type}
      error={!!errorText}
      helperText={errorText}
      {...props}
    />
  );
};
