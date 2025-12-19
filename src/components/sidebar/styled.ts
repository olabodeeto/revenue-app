import { Box, Typography } from "@mui/material";
import { styled } from "@mui/system";
import { NavLink } from "react-router-dom";
interface propT {
  active: boolean;
}
interface propTTop {
  addBorder?: boolean;
}

export const SContainer = styled(Box)<propTTop>`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-direction: column;
  width: 100%;
  gap: 13px;
  padding: ${(props) => (props?.addBorder ? `0 10px 30px 10px` : `10% 10px`)};
  border-bottom: ${(props) => props?.addBorder && `1px solid #ccc`};
`;
export const SItem = styled(Box)<propT>`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 20px;
  width: 100%;
  padding: 11.5px 0 12.5px 14px;
  ${(props) =>
    props?.active
      ? `
        border-radius: 10px;
        background:  #760000;
        color: #FFFFFF;
  `
      : ``}

  &:hover {
    border-radius: 10px;
    background: #760000;
    color: #fff;
  }
  @media screen and (max-width: 900px) {
    justify-content: center;
  }
`;

export const SLinkItem = styled(Box)<propT>`
  text-align: center;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px;
  &:hover {
    color: #fff;
  }
  @media screen and (max-width: 900px) {
    display: none;
  }
`;

export const NLink = styled(NavLink)`
  text-decoration: none;
  width: 100%;
  color: #292929;
  &:hover {
    color: #fff;
  }
`;
