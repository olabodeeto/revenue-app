import { useEffect, useState } from "react";
import {
  Button1,
  Button2,
  ButtonBox,
  InputBox,
  InputField,
  InputForm2,
  InputLabel,
  SContainer2,
  SText1,
  SText2,
} from "./styled";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import api from "../../utils/api";
import Button from "../../components/button";

export default () => {
  const [formstate, setFormstate] = useState<any>({});
  const [formValid, setFormValid] = useState(false);
  const [loading, setLoading] = useState(false);
  const user = useSelector((state: any) => state?.auth?.user);

  const verifyValididty = () =>
    formstate.oldPassword === "" ||
    formstate.newPassword === "" ||
    formstate.confirmPassword === "" ||
    formstate.newPassword !== formstate.confirmPassword;

  const handleReset = () => setFormstate({});

  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (verifyValididty()) {
        toast.error(`Invalid Entries`);
      } else {
        let resp = await api.post(`/update-password`, {
          ...formstate,
          email: user?.email,
        });
        console.log(resp, "resp");
        toast.success(resp?.message);
        setFormstate({});
      }
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setFormValid(!verifyValididty());
  }, [formstate]);

  return (
    <>
      <SContainer2>
        <SText1>Reset Password</SText1>
        <SText2>
          Please enter your Current password to reset your password
        </SText2>
        <InputForm2>
          <InputBox>
            <InputLabel>Current Password</InputLabel>
            <InputField
              type="password"
              value={formstate?.oldPassword ?? ""}
              fullWidth
              onChange={(e) =>
                setFormstate({ ...formstate, oldPassword: e.target.value })
              }
            />
          </InputBox>
          <InputBox>
            <InputLabel>New Password</InputLabel>
            <InputField
              type="password"
              value={formstate?.newPassword ?? ""}
              fullWidth
              onChange={(e) =>
                setFormstate({ ...formstate, newPassword: e.target.value })
              }
            />
          </InputBox>
          <InputBox>
            <InputLabel>Confirm new password</InputLabel>
            <InputField
              type="password"
              value={formstate?.confirmPassword ?? ""}
              fullWidth
              onChange={(e) =>
                setFormstate({ ...formstate, confirmPassword: e.target.value })
              }
            />
          </InputBox>
        </InputForm2>
        <ButtonBox>
          <Button
            style={{
              minWidth: "200px",
              borderRadius: "10px",
              padding: "12px 36px 12px 35px",
            }}
            onClick={handleSubmit}
            buttonText={`Update Password`}
            loading={loading}
            normal
            disabled={!formValid}
          />
          {/* <Button1 onClick={handleSubmit} disabled={!formValid}>
            Update Password
          </Button1> */}
          <Button2 onClick={handleReset}>Cancel</Button2>
        </ButtonBox>
      </SContainer2>
    </>
  );
};
