import { Box, Container } from "@mui/material";
import { styled } from "@mui/system";

export const FullContainer = styled(Box)`
  width: 100vw;
  height: 100vh;
  overflow: auto;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  background: #fff8f8;
`;

export const LeftContainer = styled(Box)`
  width: 17%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 50px 0 0 0;
  background: #fff8f8;
`;

export const RightContainer = styled(Box)`
  width: 83%;
  height: 100%;
  background: #fff;
`;
export const MContainer = styled(Box)`
  padding: 1%;
  padding-left: 2%;

  background: #fff;
  overflow: auto;
  height: 90%;
`;
export const Image = styled("img")`
  margin-left: 31px;
  width: 100%;
  margin-bottom: 42px;
`;
