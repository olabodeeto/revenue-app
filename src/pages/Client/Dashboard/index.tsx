import React, { useEffect, useState } from "react";
import {
  BoxCard,
  BoxCardText,
  BoxCont,
  ClContainer,
  ImgLogo,
  InnerCont,
  SrchInput,
  Text,
  Footer,
} from "./styled";
import Logo from "../../../assets/logo.svg";
import { InputAdornment } from "@mui/material";
import SearchIcon from "../../../assets/icons/search.svg";
import HomeIcon from "../../../assets/images/homeRound.svg";
import api from "../../../utils/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [srch, setSrch] = useState("");
  const [items, setItems] = useState([]);
  const [today, setToday] = useState("");

  const navigate = useNavigate();

  const getDates = () => {
    const today = new Date();
    setToday(`${today.getFullYear()}`);
  };

  const searchFn = async () => {
    try {
      let resp = await api.get(`/business?searchByName=${srch}`);
      console.log(resp, "resp");
      let businessesArr: any = resp?.data?.data;
      businessesArr = businessesArr instanceof Array ? businessesArr : [];
      setItems(businessesArr);
    } catch (err) {}
  };

  useEffect(() => {
    getDates();
    let timer = setTimeout(searchFn, 500);
    return () => clearTimeout(timer);
  }, [srch]);

  return (
    <ClContainer>
      <img src={Logo} alt="" style={{ width: "350px" }} />
      <InnerCont>
        <SrchInput
          // id="search"
          placeholder="Search..."
          fullWidth
          startAdornment={
            <InputAdornment position="start">
              <img src={SearchIcon} alt="" />
            </InputAdornment>
          }
          sx={{
            ".MuiOutlinedInput-input .MuiInputBase-input": {
              background: "#fff",
            },
            backgroundColor: "white",
          }}
          onChange={(e) => setSrch(e.target.value)}
          // inputProps={{
          //   "aria-label": "search",
          //   sx: {
          //     backgroundColor: "#fff",
          //   },
          // }}
          value={srch}
        />

        <BoxCont>
          {items.map((item: any, id: number) => {
            return (
              <BoxCard
                key={item.id}
                onClick={() => navigate(`/payment/${item.id}`)}
              >
                <img src={HomeIcon} alt="" />
                <BoxCardText>{item.name}</BoxCardText>
              </BoxCard>
            );
          })}
        </BoxCont>
      </InnerCont>
      <Footer>
        <span>&copy; {today}FountainPay</span>
        <span
          onClick={() => window.open("https://www.fountainpay.ng", "_blank")}
          style={{ cursor: "pointer" }}
        >
          https://www.fountainpay.ng
        </span>{" "}
        |{" "}
        <span
          style={{ cursor: "pointer" }}
          onClick={() => window.open("tel:08065627281", "_blank")}
        >
          08065627281
        </span>
        |{" "}
        <span
          style={{ cursor: "pointer" }}
          onClick={() => window.open("mailto:support@payrev.ng", "_blank")}
        >
          support@payrev.ng
        </span>
      </Footer>
    </ClContainer>
  );
};

export default Dashboard;
