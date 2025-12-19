import { Box, OutlinedInput } from "@mui/material";
import { styled } from "@mui/system";

export const ClContainer = styled(Box)`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 10%;
`;

export const ImgLogo = styled("img")`
  height: 150px;
`;

export const InnerCont = styled(Box)`
  width: 60%;
  min-width: 320px;

  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 7px;
  flex-direction: column;
`;

export const SrchInput = styled(OutlinedInput)`
  height: 60px;
  padding: 15px 18px;
  border-radius: 100px;
  border: 0.5px solid #d9d9d9;
  background: #fff;

  /* Payrev */
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.02);
`;

export const Text = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const BoxCont = styled(Box)`
  display: flex;
  overflow: auto;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
  gap: 14px;
  margin-top: 21px;
`;

export const BoxCard = styled(Box)`
  display: flex;
  width: 150px;
  height: 108px;
  padding: 15px 18px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-radius: 10px;
  border: 0.5px solid #d9d9d9;
  background: #fff;

  /* Payrev */
  box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.02);
  cursor: pointer;
`;

export const BoxCardText = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const Footer = styled(Box)`
  width: 100%;
  height: auto;
  font-size: 15px;
  text-align: center;
  display: flex;
  flex-direction: row;
  gap: 10px;
  justify-content: center;
`