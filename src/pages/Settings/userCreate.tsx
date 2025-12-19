import { FormControlLabel } from "@mui/material";
import {
  Button1,
  Button2,
  ButtonBox,
  InputField,
  MenuItemField,
  SelectField,
} from "./styled";
import {
  CheckBoxField,
  ChkBoxCont,
  ChkBoxContainer,
  ChkBoxTitle,
  FUContainer,
  FUText,
  FUText2,
  SUContBox,
  SUContainer,
  SUINputText,
  SUInput,
  UContainer,
} from "./userStyled";

const UserCreate = () => {
  return (
    <>
      <UContainer>
        <FUContainer>
          <FUText>Roles</FUText>
          <FUText2>Create a role for your staff with permissions</FUText2>
        </FUContainer>
        <SUContainer>
          <SUContBox>
            <SUINputText>Full name</SUINputText>
            <InputField fullWidth />
          </SUContBox>
          <SUContBox>
            <SUINputText>Email Address</SUINputText>
            <InputField fullWidth />
          </SUContBox>
          <SUContBox>
            <SUINputText>Role</SUINputText>
            <SelectField fullWidth>
              <MenuItemField>Customer Support</MenuItemField>
              <MenuItemField>Developer</MenuItemField>
              <MenuItemField>Permanent Secretary</MenuItemField>
            </SelectField>
          </SUContBox>
          <ChkBoxContainer>
            <ChkBoxTitle>Role of Customer Support</ChkBoxTitle>
            <ChkBoxCont>
              {/* check box list */}
              <FormControlLabel
                label="All"
                control={<CheckBoxField checked />}
              />
              <FormControlLabel
                label="Access to wallet"
                control={<CheckBoxField />}
              />
              <FormControlLabel
                label="Access to dashboard/overview"
                control={<CheckBoxField checked />}
              />
              <FormControlLabel
                label="Access to overview"
                control={<CheckBoxField />}
              />
              <FormControlLabel
                label="Access to instructor"
                control={<CheckBoxField checked />}
              />
              <FormControlLabel
                label="Access to courses"
                control={<CheckBoxField checked />}
              />
            </ChkBoxCont>
          </ChkBoxContainer>
        </SUContainer>
        <FUContainer>
          <FUText>Access</FUText>
          <FUText2>Create a role for your staff with permissions</FUText2>
        </FUContainer>
        <SUContainer>
          <SUContBox>
            <SUINputText>User ID</SUINputText>
            <InputField fullWidth />
          </SUContBox>
          <SUContBox>
            <SUINputText>Password</SUINputText>
            <InputField type="password" fullWidth />
          </SUContBox>
        </SUContainer>

        <ButtonBox>
          <Button1>Create User</Button1>
          <Button2>Cancel</Button2>
        </ButtonBox>
      </UContainer>
    </>
  );
};

export default UserCreate;
