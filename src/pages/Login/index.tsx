import { Grid, TextField } from "@mui/material";

import LoginImage1 from "../../assets/images/loginImage.svg";
import LoginImage2 from "../../assets/images/loginImage2.svg";
import LoginImage3 from "../../assets/images/loginImage3.svg";
import EkitiLogo from "../../assets/images/ekitilogo.svg";
import Logo from "../../assets/logo.svg";
import {
  FContainer,
  FullContainer,
  FormCont,
  ImgLogo,
  RContainer,
  TContainer,
  FormLabel,
  FormInput,
  FormInputBox,
  FormInputLabel,
  FormButton,
} from "./styled";
import LoginFace from "../../components/loginFace";
import { useState } from "react";
import InputBox from "../../components/inputBox";
import { onChangeFn } from "../../utils/format";
import api from "../../utils/api";
import { toast } from "react-toastify";
import Button from "../../components/button";
import { useNavigate } from "react-router-dom";
import { storeAuthToken } from "../../utils/authToken";
import { setUser } from "../../redux/auth.slice";
import { useDispatch } from "react-redux";

export default () => {
  const [formstate, setFormstate] = useState<any>({});
  const [errorstate, setErrorstate] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: any) => {
    try {
      e.preventDefault();
      setLoading(true);
      let errorObj: any = {},
        errorFlag = false;

      if (!formstate["staffid"] || String(formstate["staffid"]).trim() === "") {
        errorObj["staffid"] = "Please type in your Staff ID";
        errorFlag = true;
      }
      if (
        !formstate["password"] ||
        String(formstate["password"]).trim() === ""
      ) {
        errorObj["password"] = "Please type in your password";
        errorFlag = true;
      }

      setErrorstate(errorObj);

      if (!errorFlag) {
        let resp = await api.post("/login", {
          email: formstate["staffid"],
          password: formstate["password"],
        });

        toast.success(resp?.message);

        if (resp?.data?.staff) {
          let {
            email,
            id,
            names,
            phone,
            status,
            type,
            businessId,
            role,
            avatar,
          } = resp?.data?.staff;
          dispatch(
            setUser({
              email,
              id,
              names,
              phone,
              status,
              type,
              businessId,
              role,
              avatar,
            })
          );
        }
        await storeAuthToken(resp?.data?.token);

        navigate("/staff");
        console.log(resp, "data");
      }
    } catch (err) {
      console.log(err);
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FullContainer>
      <Grid container>
        <LoginFace />
        <Grid item md={6} xs={12}>
          <RContainer style={{ paddingTop: "10%" }}>
            <ImgLogo src={Logo} alt="" style={{ marginBottom: "50px" }} />
            <FormCont>
              <FormLabel>Welcome</FormLabel>
              <form method="post" style={{ width: "100%" }}>
                <FormInput>
                  <FormInputBox>
                    <FormInputLabel>Staff ID</FormInputLabel>
                    <InputBox
                      onChange={(e: any) =>
                        onChangeFn(e, "staffid", formstate, setFormstate)
                      }
                      errorText={errorstate["staffid"]}
                      fullWidth
                    />
                  </FormInputBox>
                  <FormInputBox>
                    <FormInputLabel>Password</FormInputLabel>
                    <InputBox
                      type="password"
                      onChange={(e: any) =>
                        onChangeFn(e, "password", formstate, setFormstate)
                      }
                      errorText={errorstate["password"]}
                      fullWidth
                    />
                  </FormInputBox>
                  <Button
                    onClick={handleSubmit}
                    type="submit"
                    buttonText="Login"
                    loading={loading}
                  />
                </FormInput>
              </form>
            </FormCont>
          </RContainer>
        </Grid>
      </Grid>
    </FullContainer>
  );
};
