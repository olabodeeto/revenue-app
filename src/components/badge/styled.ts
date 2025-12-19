import { Box } from "@mui/material";
import { styled } from "@mui/system";

interface Props {
  bgColor?: string;
  color?: string;
  borderColor?: string;
}

export const BContainer = styled(Box)<Props>`
  background: ${(props) => props?.bgColor ?? "#FFF"};
  display: flex;
  border-radius: 100px;
  border: 0.5px solid ${(props) => props?.borderColor ?? "#828282"};

  padding: 8.682px 13.023px;
  justify-content: center;
  align-items: center;

  color: ${(props) => props?.color ?? "#292929"};
  text-align: center;
  font-family: Inter;
  font-size: 10.129px;
  font-style: normal;
  font-weight: 400;
  line-height: 12.3px; /* 121.429% */
`;
