import { CircularProgress } from "@mui/material";
import { FormButton } from "./styled";

interface Props {
  loading?: boolean;
  buttonText: string;
  [x: string]: any;
}

export default ({ buttonText, loading, normal, disabled, ...props }: Props) => {
  console.log(disabled, "disabled..");
  return (
    <FormButton normal={normal} disabled={loading || disabled} {...props}>
      {loading ? (
        <CircularProgress sx={{ color: "#fff" }} />
      ) : (
        <>{buttonText}</>
      )}
    </FormButton>
  );
};
