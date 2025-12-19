import {
  Box,
  ButtonBase,
  MenuItem,
  Select,
  Tab,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import PersonIcon from "@mui/icons-material/Person";

import { styled } from "@mui/system";

interface Props {
  active?: boolean;
  disabled?: boolean;
}

export const STab = styled(Tab)<Props>`
  color: ${(props) => (props?.active ? "rgba(118, 0, 0, 0.95)" : "#7B7B7B")};
  font-family: Poppins;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  padding-bottom: 9px;
  text-transform: none;

  border-bottom: 2px solid
    ${(props) => (props?.active ? "rgba(118, 0, 0, 0.95)" : "#7B7B7B")};
  margin-top: 30px;
  margin-right: 10px;
`;

export const SContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
  gap: 9px;
`;

export const SText = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;

export const SLine = styled(Box)`
  height: 2px;
  background: #e0e4ec;
  width: 100%;
  margin: 34px auto;
`;

export const InputBox = styled(Box)`
  width: 45%;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  gap: 11px;
  margin-bottom: 24px;
`;

export const InputForm = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 5%;
  margin-bottom: 20px;
`;
export const InputLabel = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 112.4%; /* 17.984px */
`;

export const InputField = styled(TextField)`
  border-radius: 8px;
  background: linear-gradient(0deg, #edf2f6 0%, #edf2f6 100%), #fff;
`;

export const SelectField = styled(Select)`
  border-radius: 8px;
  background: linear-gradient(0deg, #edf2f6 0%, #edf2f6 100%), #fff;
`;

export const MenuItemField = styled(MenuItem)``;

export const ButtonBox = styled(Box)`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 10px;
`;

export const Button1 = styled(ButtonBase)`
  display: inline-flex;
  padding: 12px 36px 12px 35px;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  background: rgba(118, 0, 0, 0.95);
  color: #fff;
  font-family: Poppins;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const Button2 = styled(ButtonBase)`
  display: inline-flex;
  padding: 12px 26px 12px 25px;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  color: #979797;
  font-family: Poppins;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;

export const SContainer2 = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
  gap: 14px;
`;

export const SText1 = styled(Box)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 85% */
`;

export const SText2 = styled(Box)`
  color: #979797;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 112.4%; /* 15.736px */
`;

export const InputForm2 = styled(Box)`
  margin-top: 40px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-direction: column;
  width: 100%;
  min-width: 400px;
  gap: 15px;
  margin-bottom: 20px;
`;
export const TabsBox = styled(Box)`
  margin-bottom: 20px;
`;

export const TitleBox = styled(Box)`
  font-family: Poppins;
  font-size: 20px;
  font-weight: 500;
  line-height: 30px;
  text-align: center;
  color: #292929;
  width: 100%;
  display: flex;
  justify-content: space-between;
`;
export const FullBox = styled(Box)`
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: flex-start;
  margin-top: 20px;
`;
export const SectionBox = styled(Box)`
  display: flex;
  width: 48%;
  justify-content: space-between;
  align-items: flex-start;
  flex-direction: column;
  gap: 14px;
`;

export const TopSectionBox = styled(Box)`
  font-family: Poppins;
  font-size: 16px;
  font-weight: 500;
  line-height: 17.98px;
  text-align: left;
  color: #828282;
`;

export const ContentSectionBox = styled(Box)<Props>`
  width: 100%;
  height: ${(props) => (props.disabled ? "150px" : "250px")};
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  padding: 16px 16px 16px 30px;
  gap: 8px;
  border-radius: 8px;
  border: 1px solid #828282;
`;

export const ContentSectionBoxInner = styled(Box)`
  width: 100%;
  height: 100%;
  gap: 24px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

export const ContentSectionBoxInnerInp = styled(Box)`
  width: 100%;
  padding: 0px 24px 0px 0px;
  gap: 11px;

  display: flex;
  flex-direction: column;
`;

export const ContentSectionBoxInnerInpLbl = styled(Box)`
  font-family: Poppins;
  font-size: 16px;
  font-weight: 500;
  line-height: 17.98px;
  text-align: left;
  color: #292929;
`;

export const TableBox = styled(Box)`
  margin-top: 41px;
`;

export const ActionBox = styled(Box)`
  display: flex;
  justify-content: flex-start;
  gap: 10px;
  align-items: center;
  min-width: 100px;
`;

export const EditIconCust = styled(EditIcon)`
  &:hover {
    color: #760000;
  }
`;

export const UserIcon = styled(PersonIcon)`
  &:hover {
    color: #760000;
  }
`;
