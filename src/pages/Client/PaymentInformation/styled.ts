import { Box, ButtonBase, Container, Typography } from "@mui/material";
import { styled } from "@mui/system";

export const HeadContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const HeadContainerText1 = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 32px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.16px;
`;
export const HeadContainerText2Box = styled(Box)`
  display: flex;
`;
export const HeadContainerText2_1 = styled(Typography)`
  color: #828282;
  font-family: Poppins;
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.12px;
`;
export const HeadContainerText2_2 = styled(Typography)`
  color: #828282;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.07px;
  padding-top: 10px;
`;

export const Containner = styled(Container)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`;

export const ContainBox = styled(Box)`
  width: 484px;
  min-height: 90%;
  // height: 646px;
  flex-shrink: 0;
  max-width: 80%;
  border-radius: 16px;
  border: 0.5px solid #828282;
  background: #fff;
  padding: 43px 37px 26px 37px;
  margin: 20px;
`;

export const ContainBox1 = styled(Box)`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 17px;
  padding: auto 14px;
  width: 100%;
`;

export const ContainBox1_2 = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 100%;
`;
export const ContainBox1imgBox = styled(Box)`
  position: relative;
  display: flex;
  justify-content: space-around;
`;
export const ContainBox1img = styled(`img`)`
  width: 51.2px;
  height: 51.2px;
  flex-shrink: 0;
`;

export const ContainBox1img2 = styled(`img`)`
  width: 32.439px;
  height: 32.439px;
  flex-shrink: 0;
  position: absolute;
  top: 50%;
  right: -15%;
`;

export const ContainBox1Text1 = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.12px;
`;

export const ContainBox1Text2 = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 15px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-align: center;
`;

export const MiddleBox = styled(Box)`
  display: inline-flex;
  padding: 19px 26px;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  border-radius: 10px;
  background: #fbfbfb;
  width: 100%;
  margin-top: 35px;
`;

export const MiddleBoxItem = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  width: 100%;
`;

export const Text1Item = styled(Box)`
  color: var(--body-color-grey, #828282);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const Text2Item = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const ButtonBox = styled(Box)`
  margin-top: 26px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const Button1 = styled(ButtonBase)`
  display: flex;
  width: 48%;
  height: 40px;
  padding: 16px 0;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-radius: 5px;
  background: #760000;
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 17px; /* 121.429% */
`;

export const Button2 = styled(ButtonBase)`
  display: flex;
  width: 48%;
  height: 40px;
  padding: 16px 0;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  border-radius: 5px;
  border: 1px solid #760000;
  color: #760000;
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 17px; /* 121.429% */
`;
export const RevalBox = styled(Box)`
  padding: 16px;
  gap: 8px;
  background: #fad6d6;
  color: #760000;
  font-family: Poppins;
  font-size: 14px;
  font-weight: 500;
  line-height: 17px;
  text-align: center;
  cursor: pointer;
  border-radius: 5px;
`;
