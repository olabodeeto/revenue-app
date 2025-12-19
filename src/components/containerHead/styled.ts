import { Box, ButtonBase } from "@mui/material";
import { styled } from "@mui/system";

export const HContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 20px;
`;

export const LHContainer = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 70.833% */
`;

export const RHButton = styled(ButtonBase)`
  display: flex;
  height: 60px;
  padding: 22px 59px 21px 60px;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  background: var(--Primary-color, #760000);
  box-shadow: 0px 4px 4px 0px rgba(217, 217, 217, 0.25);
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 106.25% */
`;
