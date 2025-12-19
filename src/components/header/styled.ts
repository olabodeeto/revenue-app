import { Box, OutlinedInput } from "@mui/material";
import { styled } from "@mui/system";

export const HContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  width: 100%;
  padding: 1% 1% 1% 2%;
  min-height: 10%;
  border-bottom: 1px solid #d9d9d9;
  background: #fff;
  flex-shrink: 0;
`;

export const HTitle = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 85% */
`;

export const HRContainer = styled(Box)`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  max-width: 70%;
  gap: 30px;
`;

export const HPrContainer = styled(Box)`
  display: inline-flex;
  padding: 5px 12px 5px 10px;
  justify-content: center;
  align-items: center;
  gap: 6px;
  border-radius: 50px;
  background: #393645;
`;

export const HPrText = styled(Box)`
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 18px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 94.444% */
`;

export const HSrchInput = styled(OutlinedInput)`
  height: 40px;
  border-radius: 5px;
  border: 1px solid #d9d9d9;
`;
