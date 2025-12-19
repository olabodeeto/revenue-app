import { Box, ButtonBase, TableBody, TableCell, TableRow } from "@mui/material";
import { styled } from "@mui/system";

interface Props {
  kind?: string;
}

export const TBody = styled(TableBody)`
  border-radius: 8.956px;
  border: 2.239px solid #b9b9b9;

  background: #fff;
  width: 100%;
`;
export const TTableBox = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  gap: 40px;
`;

export const TBox = styled(Box)`
  width: 100%;
  margin-bottom: 10px;
`;

export const TCell = styled(TableCell)`
  border: 1px solid #ccc;
`;

export const TButtonBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
`;

export const ButtonT = styled(ButtonBase)<Props>`
  display: flex;
  padding: 15px 72px;
  align-items: center;
  gap: 8px;
  border-radius: 5px;
  color: #fff;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 170%; /* 27.2px */
  background: ${(props) =>
    props?.kind === "success"
      ? "rgba(211, 47, 47, 0.95)"
      : "rgba(46, 125, 50, 0.95)"};
`;
