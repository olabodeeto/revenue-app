import { Box, Grid } from "@mui/material";
import { styled } from "@mui/system";

export const LContainer = styled(Box)`
  width: 100%;
  height: 100%;
  justify-content: flex-start;
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: 6rem;
  background: #fbfbfb;
`;

export const ImgPgTop = styled("img")`
  width: 100%;
  height: 50%;
  //   margin-top: -30%;
`;

export const ImgBox = styled(Box)`
  width: 100%;
  //   margin-left: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
  flex-direction: column;
`;

export const ImgBoxText = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 180%;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.208px;
`;

export const ImgBoxText2 = styled(Box)`
  color: #828282;
  text-align: center;
  font-family: Poppins;
  //   font-size: 20.769px;
  font-size: 140%;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  letter-spacing: 0.104px;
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

export const FCGrid = styled(Grid)`
  @media (max-width: 600px) {
    display: none;
  }
`;
