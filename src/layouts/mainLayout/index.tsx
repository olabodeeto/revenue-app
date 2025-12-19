import { Outlet, useNavigate } from "react-router-dom";
import {
  FullContainer,
  Image,
  LeftContainer,
  MContainer,
  RightContainer,
} from "./styled";
import Logo from "../../assets/logo.svg";
import Sidebar, { BottomSidebar } from "../../components/sidebar";
import Header from "../../components/header";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const MainLayout = () => {
  const user = useSelector((state: any) => state?.auth?.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      //protection
      navigate("/login");
    }
  }, [user]);

  return (
    <>
      <FullContainer>
        <LeftContainer>
          <Image src={Logo} />
          <Sidebar />
          <BottomSidebar />
        </LeftContainer>
        <RightContainer>
          <Header user={user} />
          <MContainer>
            <Outlet />
          </MContainer>
        </RightContainer>
      </FullContainer>
    </>
  );
};
export default MainLayout;
