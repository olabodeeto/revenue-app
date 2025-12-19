import { ButtonBase } from "@mui/material";
import { styled } from "@mui/system";

interface Props {
  disabled?: boolean;
  normal?: boolean;
}

export const FormButton = styled(ButtonBase)<Props>`
  display: flex;
  margin-top: ${(props) => (props.normal ? undefined : "40px")};
  width: 100%;
  height: 54px;
  padding: 16px 0;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 5px;
  background: #760000;
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 106.25% */
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
`;
