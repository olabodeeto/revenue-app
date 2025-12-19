import { Box, Select } from "@mui/material";
import { styled } from "@mui/system";

interface Props {
  bgColor: string;
}

export const ChartContainer = styled(Box)`
  border: 2px solid #d9d9d9;

  /* New website/style1 */
  box-shadow: 0px 4px 50px 0px rgba(0, 0, 0, 0.05);
`;

export const ChartHeader = styled(Box)`
  padding: 23px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ChartTitle = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 136%; /* 19.04px */
  letter-spacing: 0.28px;
`;

export const ChartDot = styled(Box)<Props>`
  background-color: ${(props) => props.bgColor};
  height: 12px;
  width: 12px;
  border-radius: 50%;
`;

export const ChartDotTitle = styled(Box)`
  color: rgba(0, 0, 0, 0.38);
  font-family: Poppins;
  font-size: 8.305px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const ChartBoxTop = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
`;

export const ChartLegend = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 5px;
`;

export const SelectBox = styled(Select)`
  display: inline-flex;
  padding: 7px 8px 6px 7px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 2px;
  border: 1px solid #d9d9d9;
  height: 28px;
  color: #7b7b7b;
  text-align: center;
  font-family: Poppins;
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;
