import { Box, ButtonBase, Checkbox, Tab, TextField } from "@mui/material";
import { styled } from "@mui/system";

export const UContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  width: 60%;
  max-width: 519px;
`;

export const FUContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;
`;

export const FUText = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 85% */
`;

export const FUText2 = styled(Box)`
  color: #979797;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 112.4%; /* 15.736px */
`;

export const SUContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  gap: 24px;
`;

export const SUContBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  gap: 10px;
`;

export const SUInput = styled(TextField)`
  display: flex;
  max-width: 519px;
  width: 100%;
  padding: 18px 15px;
  justify-content: space-between;
  align-items: center;
  border-radius: 8px;
  background: linear-gradient(0deg, #edf2f6 0%, #edf2f6 100%),
    var(--Neutral-white, #fff);
`;

export const ChkBoxContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 11px;
`;

export const ChkBoxTitle = styled(Box)`
  color: var(--Color-Black-Normal, #121212);
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 25.888px; /* 161.8% */
  letter-spacing: 0.08px;
`;

export const ChkBoxCont = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
`;

export const CheckBoxField = styled(Checkbox)`
  color: #760000;
  padding-top: 0px;
  padding-bottom: 0px;
  &.Mui-checked {
    color: #760000;
  }
`;

export const SUINputText = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 112.4%; /* 17.984px */
`;
