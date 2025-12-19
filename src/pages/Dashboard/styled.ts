import { Box, Card, Grid } from "@mui/material";
import { styled } from "@mui/system";

interface Props {
  start: boolean;
}
interface PropsPad {
  addPad?: boolean;
}
interface PropsDuration {
  active?: boolean;
}

export const MiddleCard = styled(Card)<Props>`
  background: #f9e4e4;
  width: 90%;
  height: 200px;
  position: absolute;
  margin-top: ${(props) => (props?.start ? "1%" : 0)};
  left: 5%;
  z-index: 40;
  transition: margin-top 2s;
`;

export const BackCard = styled(Card)<Props>`
  background: #ee8787;
  width: 80%;
  height: 200px;
  margin-top: ${(props) => (props?.start ? "2%" : 0)};
  left: 10%;
  position: absolute;
  z-index: 30;
  transition: margin-top 3s;
`;

export const TopCard = styled(Card)`
  background: #902013;
  width: 100%;
  min-height: 200px;
  padding: 21px;
  z-index: 50;
  position: absolute;
  top: 0;
  left: 0;
`;

export const BoxHeader = styled(Box)`
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  height: 220px;
`;

export const BoxRightCard = styled(Card)`
  padding: 14px 12px 14px 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
`;

export const BoxHead = styled(Box)`
  height: max-content;
`;

export const GridHead = styled(Grid)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`;

export const BoxChart = styled(Box)`
  position: relative;
`;
export const InnerBox = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
`;
export const InnerBox1 = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;
export const InnerBox1_1 = styled(Box)`
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const InnerBox1_2 = styled(Box)`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const InnerBox1_2_Bx = styled(Box)<PropsDuration>`
  color: ${(props) => (props?.active ? "#902013" : "#fff")};
  background: ${(props) => (props?.active ? "#fff" : "#902013")};
  text-align: center;
  font-family: Poppins;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  border: 1px solid #fff;
  height: 18px;
  padding: 3px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const InnerBox2 = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 130px;
`;

export const InnerBox2_1 = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const InnerBox2_1_1 = styled(Box)<PropsPad>`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  padding-top: 8px;
  padding-left: ${(props) => props?.addPad && "28px"};
  border-left: ${(props) => props?.addPad && "1px solid #e5e5e5"};
  gap: 10px;
  padding-bottom: 29px;
`;

export const InnerBox2_1_1_topText = styled(Box)`
  color: #e5e5e5;
  text-align: center;
  font-family: Poppins;
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const InnerBox2_1_1_bottomText = styled(Box)`
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
`;

export const RInnerBox = styled(Box)`
  color: #292929;

  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 136%; /* 19.04px */
  letter-spacing: 0.28px;
`;

export const RInnerBoxF = styled(Box)`
  color: #292929;

  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 136%; /* 19.04px */
  letter-spacing: 0.28px;
  margin-bottom: 16px;
  margin-top: 32px;
`;
export const RInnerBoxL = styled(Box)`
  color: #760000;
  text-align: center;
  font-family: Poppins;
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  line-height: 136%; /* 13.6px */
  letter-spacing: 0.2px;
  text-decoration-line: underline;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  cursor: pointer;
`;

export const TabBoxF = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
