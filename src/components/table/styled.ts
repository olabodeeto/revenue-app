import { Box, ButtonBase, Typography } from "@mui/material";
import { styled } from "@mui/system";

interface Props {
  active?: boolean;
  right?: boolean;
}

interface ExportBoxProps {
  exportActive: boolean;
}
interface FilterBoxProps {
  filterActive: boolean;
}

export const TContainer = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  margin-bottom: 20px;
`;

export const TitleBox = styled(Box)`
  color: #292929;

  font-family: Poppins;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
`;

export const ButtonBox = styled(Box)`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 19px;

  position: relative;
`;

export const PlainButton = styled(ButtonBase)`
  display: flex;
  padding: 8px 16px;

  align-items: center;
  gap: 8px;
  border-radius: 4px;
  border: 0.5px solid var(--body-color-grey, #828282);
  box-shadow: 0px 4px 4px 0px rgba(217, 217, 217, 0.25);
`;

export const PlainText = styled(Typography)`
  color: #292929;
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 17px; /* 106.25% */
`;

export const ColoredButton = styled(ButtonBase)`
  display: flex;
  padding: 11px 20px 9px 18px;
  justify-content: center;
  align-items: flex-start;
  gap: 12px;
  border-radius: 4px;
  background: #760000;
  box-shadow: 0px 4px 4px 0px rgba(217, 217, 217, 0.25);
`;

export const ExportBoxUl = styled("ul")<ExportBoxProps>`
  background: white;
  position: absolute;
  top: 80%;
  min-width: 120px;
  padding: 10px 0 0 0;
  box-shadow: 0px 0px 10px #cbd5e1;
  border-radius: 10px;
  z-index: 99;
  font-family: Poppins;
  display: ${(props) => (props.exportActive ? "flex" : "none")};
  flex-direction: column;
  justify-content: center;
`;

export const ExportBoxLi = styled("li")`
  cursor: pointer;
  margin-bottom: 10px;
  list-style: none;
  padding: 8px 15px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 7px;
  &:hover {
    background: #f9f9f9;
  }
`;

export const FilterContainer = styled("div")<FilterBoxProps>`
  position: relative;
  // top: 80%;
  width: 100%;
  min-height: 150px !important;
  border-radius: 15px;
  padding: 0 15px;
  box-shadow: 0px 0px 10px #cbd5e1;
  font-family: Poppins;
  background: white;
  margin-bottom: 20px;
  display: ${(props) => (props.filterActive ? "block" : "none")};
`;

export const FlexBox = styled("div")`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CloseImg = styled("img")`
  cursor: pointer;
`;

export const FilterBoxInputContainer = styled("div")`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
  flex-wrap: wrap;
`;

export const FilterBoxInputAndLabel = styled("div")`
  width: 32%;
  margin-bottom: 20px;
  height: 50px;
  display: flex;
  flex-direction: column;
`;

export const FilterBoxInput = styled("input")`
  width: 100%;
  height: 40px;
  border-radius: 5px;
  outline: none;
  padding: 10px;
  background: white;
  color: black;
  outline: none;
  border: 1px solid #d9d9d9;
`;

export const ResetButtonContainer = styled("div")`
  width: 100%;
  margin-top: 20px;
  padding-bottom: 30px;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: flex-end;
`;

export const ColoredText = styled(Typography)`
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 17px; /* 106.25% */
`;

export const BottomPagiBox = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin-top: 20px;
`;

export const ItemPAgiBoxArrow = styled(ButtonBase)<Props>`
  display: flex;
  width: 42px;
  height: 38px;
  padding: 11px 13px;
  justify-content: center;
  align-items: center;
  border-radius: ${(props) =>
    props?.right ? "0px 4px 4px 0px" : "4px 0px 0px 4px"};
  border: 1px solid #ccc;
  &:hover {
    background-color: ${(props) => (props?.active ? "#760000" : undefined)};
  }
`;
export const ItemPAgiBoxContent = styled(ButtonBase)<Props>`
  display: flex;
  width: 41px;
  height: 38px;
  padding: 9px 17px;
  border: 1px solid #ccc;
  justify-content: center;
  align-items: center;
  background: ${(props) => (props?.active ? "rgba(118, 0, 0, 0.95)" : "#fff")};
  color: ${(props) => (!props?.active ? "rgba(118, 0, 0, 0.95)" : "#fff")};
  &:hover {
    background: ${(props) =>
      !props?.active ? "rgba(118, 0, 0, 0.95)" : "#fff"};
    color: ${(props) => (props?.active ? "rgba(118, 0, 0, 0.95)" : "#fff")};
  }
`;
