import { InputAdornment, OutlinedInput } from "@mui/material";
import {
  HContainer,
  HPrContainer,
  HPrText,
  HRContainer,
  HSrchInput,
  HTitle,
} from "./styled";
import SearchIcon from "../../assets/icons/search.svg";
import NotifyIcon from "../../assets/icons/notify.svg";
import CaretDown from "../../assets/icons/caretdown.svg";
import ProfilePic from "../../assets/images/profile.svg";

interface Props {
  user: any;
}

const Header = ({ user }: Props) => {
  return (
    <HContainer>
      <HTitle>Dashboard</HTitle>
      <HRContainer>
        <HSrchInput
          id="search"
          placeholder="Search..."
          startAdornment={
            <InputAdornment position="start">
              <img src={SearchIcon} alt="" />
            </InputAdornment>
          }
          inputProps={{
            "aria-label": "search",
          }}
        />
        <img src={NotifyIcon} alt="" style={{ width: "40px" }} />
        <HPrContainer>
          <img
            src={user?.avatar ?? ProfilePic}
            alt=""
            style={{ width: "30px", borderRadius: "50%", height: "30px" }}
          />
          <HPrText>{user?.names}</HPrText>
          {/* <img src={CaretDown} alt="" /> */}
        </HPrContainer>
      </HRContainer>
    </HContainer>
  );
};
export default Header;
