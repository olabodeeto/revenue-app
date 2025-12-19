import {
  MDBox1,
  MDBox2,
  MDBoxT,
  MDBoxText1,
  MDBoxText2,
  MDContainer,
} from "./styled";

import NairaLogo1 from "../../assets/images/nairalogo1.svg";
import NairaLogo2 from "../../assets/images/nairalogo2.svg";
import NairaLogo3 from "../../assets/images/nairalogo3.svg";
import NairaLogo4 from "../../assets/images/nairalogo4.svg";

interface Props {
  companyName: string;
  amount: string;
}

export default ({ companyName, amount }: Props) => {
  let arrImages = [NairaLogo1, NairaLogo2, NairaLogo3, NairaLogo4];
  return (
    <MDContainer>
      <MDBox1>
        <img
          src={arrImages[Math.floor(Math.random() * arrImages.length)]}
          alt=""
        />
        <MDBoxT>
          <MDBoxText1>Total revenue</MDBoxText1>
          <MDBoxText2>{amount}</MDBoxText2>
        </MDBoxT>
      </MDBox1>
      <MDBox2>{companyName}</MDBox2>
    </MDContainer>
  );
};
