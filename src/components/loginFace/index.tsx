import {
  FCGrid,
  FContainer,
  ImgBox,
  ImgBoxText,
  ImgBoxText2,
  ImgPgTop,
  LContainer,
} from "./styled";
import TopSvg from "../../assets/images/topImage.svg";
import BottomSvg from "../../assets/images/bottomImage.svg";
import EkitiLogo from "../../assets/images/ekitilogo.svg";

export default () => {
  return (
    <FCGrid
      item
      md={6}
      sx={{
        "@media (min-width: 600px)": {
          width: "100%",
        },
      }}
    >
      <FContainer>
        <LContainer>
          <ImgPgTop src={TopSvg} alt="" />
          <ImgBox>
            <img src={EkitiLogo} alt="" />
            <ImgBoxText>EKITI STATE GOVERNMENT</ImgBoxText>
            <ImgBoxText2>LAND OF HONOUR</ImgBoxText2>
          </ImgBox>
        </LContainer>
      </FContainer>
    </FCGrid>
  );
};
