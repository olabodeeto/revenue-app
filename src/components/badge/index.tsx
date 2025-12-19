import { BContainer } from "./styled";

interface Props {
  text: string;
  type?: string;
  [key: string]: any;
}
export default ({ text, type, ...rest }: Props) => {
  text = text && text.trim() === "init" ? "pending" : text;
  type = type && type.trim() === "init" ? "pending" : type;
  let bgColor, color, borderColor;
  switch (type) {
    case "completed":
    case "success":
      bgColor = "#EDF7ED";
      color = "#2E7D32";
      borderColor = "#EDF7ED";
      break;
    case "pending":
      bgColor = "#FFF4E5";
      color = "#EF6C00";
      borderColor = "#FFF4E5";
      break;
  }
  return (
    <BContainer
      bgColor={bgColor}
      {...rest}
      color={color}
      borderColor={borderColor}
    >
      {text}
    </BContainer>
  );
};
