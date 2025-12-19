import { Box, ButtonBase } from "@mui/material";
import { styled } from "@mui/system";
import Modal from "@mui/material/Modal";

export const MDAModal = styled(Modal)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
`;

export const MDAImage = styled("img")`
  cursor: pointer;
`;

export const MDAMHead = styled(Box)`
  display: flex;
  width: 100%;
  height: 70px;
  color: #292929;
  font-family: Poppins;
  font-size: 18px;
  font-style: normal;
  font-weight: 600;
  line-height: 17px; /* 94.444% */
  text-align: center;
  display: flex;
  justify-content: space-between;
  border-radius: 10px 10px 0px 0px;
  border-bottom: 1px solid #d9d9d9;
  padding: 23px 28px 23px 24px;
`;

export const MDATitle = styled(Box)``;

export const MDAInputBox = styled(Box)<any>`
  gap: 8px;
  justify-content: flex-start;
  align-items: flex-start;
  width: ${(props) => props?.inputWidth};
  flex-direction: column;
`;
export const MDAInputBoxText = styled(Box)`
  color: #292929;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const MDAFormBox = styled(Box)<any>`
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 32px;
  flex-direction: ${(props) => props?.flexDirection};
  flex-wrap: ${(props) => (props?.flexWrap ? "wrap" : undefined)};
  width: 100%;
  padding: 36px 60px 107.636px 60px;
`;

export const MDAButton = styled(ButtonBase)`
  display: flex;
  width: 100%;
  padding: 15px 79px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 10px;
  background: rgba(118, 0, 0, 0.95);
  color: #fff;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
`;
export const MDAContent = styled(Box)`
  position: absolute;
  // top: 10%;
  // left: 40%;
  min-width: 400px;
  max-width:60%;
  display: flex;
  // height: 500px;
  overflow: auto


  justify-content: flex-start;
  align-items: flex-start;
  border-radius: 10px;

  background: #fff;
  flex-direction: column;
`;

export const RselectBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const CLBox = styled(Box)`
  cursor: pointer;
`;
