import { Box, ButtonBase, Tab, TextField, Typography } from "@mui/material";
import { styled } from "@mui/system";

export const FullContainer = styled(Box)`
  width: 100vw;
  height: 100vh;
  overflow: auto;
  display: flex;
  // justify-content: flex-start;
  justify-content: center;
  align-items: flex-start;
`;
export const FContainer = styled(Box)`
  display: flex;
  //   height: 700px;
  //   padding: 5%;
  justify-content: flex-start;
  align-items: center;
  flex-shrink: 0;
  background: #fbfbfb;
  height: 100%;
  width: 100%;
`;

export const TContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background: #fbfbfb;
  height: 100%;
`;

export const RContainer = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  padding: 2% 100px 0 100px;
  // padding: 85px 100px 0 100px;
  width: 100%;
  background-color: #fff;
`;

export const ImgLogo = styled("img")`
  height: 48px;
  // margin-bottom: 53px;
  margin-bottom: 24px;
`;
export const ImgArrow = styled("img")`
  height: 24px;
  margin-bottom: 27px;
  cursor: pointer;
`;

export const FormCont = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const FormLabel = styled(Box)`
  color: #1d1d35;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.16px;
`;

export const FormInput = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const FormInputBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
`;

export const FormInputLabel = styled(Typography)`
  color: #393939;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const FormButton = styled(ButtonBase)`
  display: flex;
  margin-top: 40px;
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
`;
