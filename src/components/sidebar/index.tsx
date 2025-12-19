import { NLink, SContainer, SItem, SLinkItem } from "./styled";
import HomeIcon from "../../assets/icons/home.svg";
import InvoicesIcon from "../../assets/icons/invoices.svg";
import PeopleIcon from "../../assets/icons/people.svg";
import SettingIcon from "../../assets/icons/setting.svg";
import TransIcon from "../../assets/icons/trans.svg";
import HelpIcon from "../../assets/icons/help.svg";
import LogoutIcon from "../../assets/icons/logout.svg";
import { useLocation, useNavigate } from "react-router-dom";

import HomeIconW from "../../assets/icons/home-w.svg";
import InvoicesIconW from "../../assets/icons/invoices-w.svg";
import PeopleIconW from "../../assets/icons/people-w.svg";
import SettingIconW from "../../assets/icons/setting-w.svg";
import TransIconW from "../../assets/icons/trans-w.svg";
import { logOutUser } from "../../redux/auth.slice";
import { useDispatch } from "react-redux";
import { useState } from "react";

interface MenuArray {
  link: string;
  title: string;
  logo: any;
  fn?: Function;
  wLogo: any;
}
const displayContent = (
  menuArray: MenuArray[],
  pathname: string,
  hoverState: string,
  setHoverState: Function
) => {
  return menuArray.map((menu, index) => {
    let pathArray = pathname.split("/staff");
    let menuPathArray = menu.link.split("/staff");
    let active =
      menu.link === "/staff"
        ? pathname === menu.link
        : pathArray[1]
        ? pathArray[1].includes(menuPathArray[1])
        : // ? pathArray[1] === menuPathArray[1]
          pathname === menuPathArray[1];
    // console.log(menu.link, pathname, pathname === menu.link);
    // menu.link === "/" ? pathname === menu.link : pathname.includes(menu.link);
    return (
      <NLink
        to={menu?.link}
        //   className={({ isActive, isPending }) =>
        //     isPending ? "pending" : isActive ? "active" : ""
        //   }
      >
        <SItem
          key={`S${index}`}
          active={active}
          onClick={() => menu.fn && menu.fn()}
          onMouseEnter={() => setHoverState(menu?.title)}
          onMouseLeave={() => setHoverState("")}
        >
          <img
            src={
              active || hoverState === menu?.title ? menu?.wLogo : menu?.logo
            }
            alt=""
          />
          <SLinkItem active={active}>{menu?.title}</SLinkItem>
        </SItem>
      </NLink>
    );
  });
};
const Sidebar = () => {
  let location = useLocation();
  const [hoverState, setHoverState] = useState("");
  let topMenu = [
    {
      title: "Dashboard",
      logo: HomeIcon,
      wLogo: HomeIconW,
      link: "/staff",
    },
    {
      title: "Transactions",
      logo: TransIcon,
      wLogo: TransIconW,

      link: "/staff/transactions",
    },
    {
      title: "Invoices",
      logo: InvoicesIcon,
      wLogo: InvoicesIconW,
      link: "/staff/invoices",
    },
    {
      title: "MDA",
      logo: PeopleIcon,
      wLogo: PeopleIconW,
      link: "/staff/mdas",
    },
    {
      title: "Settings",
      logo: SettingIcon,
      wLogo: SettingIconW,
      link: "/staff/settings",
    },
  ];

  return (
    <SContainer addBorder>
      {displayContent(topMenu, location.pathname, hoverState, setHoverState)}
    </SContainer>
  );
};
export default Sidebar;

export const BottomSidebar = () => {
  let location = useLocation();
  let dispatch = useDispatch();
  let navigate = useNavigate();
  const [hoverState, setHoverState] = useState("");

  let bottomMenu = [
    {
      title: "Help",
      logo: HelpIcon,
      wLogo: HelpIcon,
      link: "#",
    },
    {
      title: "Logout",
      logo: LogoutIcon,
      wLogo: LogoutIcon,
      link: "#",
      fn: () => {
        dispatch(logOutUser());
        navigate("/login");
      },
    },
  ];

  return (
    <SContainer>
      {displayContent(bottomMenu, location.pathname, hoverState, setHoverState)}
    </SContainer>
  );
};
