import { Box, Card } from "@mui/material";
import { styled } from "@mui/system";

export const MDContainer = styled(Card)`
  width: 200px;
  height: 150px;
  flex-shrink: 0;
  border-radius: 4px;
  border: 2px solid #d9d9d9;

  /* New website/style1 */
  box-shadow: 0px 4px 50px 0px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-direction: column;
  padding: 13px 3px 10px 13px;
  cursor: pointer;
`;

export const MDBox1 = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  width: 100%;
`;
export const MDBoxT = styled(Box)`
  text-align: center;
  width: 100%;
`;

export const MDBoxText1 = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 10px;
  font-style: normal;
  font-weight: 400;
  line-height: 17px; /* 170% */
  letter-spacing: 0.5px;
  width: 100%;
`;

export const MDBoxText2 = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 17px; /* 121.429% */
  letter-spacing: 0.7px;
  width: 100%;
`;

export const MDBox2 = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 17px; /* 141.667% */
  letter-spacing: 0.6px;
  text-transform: uppercase;
  width: 100%;
`;
