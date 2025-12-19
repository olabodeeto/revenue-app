import { HContainer, LHContainer, RHButton } from "./styled";

interface Props {
  title: string;
  btnTitle?: string;
  clickFn?: Function;
}
export default ({ title, btnTitle, clickFn }: Props) => {
  return (
    <HContainer>
      <LHContainer>{title}</LHContainer>
      {btnTitle && (
        <RHButton onClick={() => clickFn && clickFn()}>{btnTitle}</RHButton>
      )}
    </HContainer>
  );
};
