import { Outlet } from "react-router-dom";
import { FullContainer } from "./styled";

const ClientLayout = () => (
  <>
    <FullContainer>
      <Outlet />
    </FullContainer>
  </>
);
export default ClientLayout;
