import {
  Button1,
  Button2,
  ButtonBox,
  InputBox,
  InputField,
  InputForm,
  InputLabel,
  SContainer,
  SLine,
  SText,
} from "./styled";
import ImageHolder from "../../assets/images/imageholder.svg";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { onChangeFn } from "../../utils/format";
import api from "../../utils/api";
import { toast } from "react-toastify";
import { setUser } from "../../redux/auth.slice";
import Button from "../../components/button";
import OtpModal from "../../components/otpModal";
import useOTP from "../../hooks/otpHook";

export default () => {
  const user = useSelector((state: any) => state?.auth?.user);
  const { otpFn, handleOtp, openOtpModal, setOpenOtpModal } = useOTP();
  const fileRef = useRef(null);
  const { names, phone, email } = user ?? {};
  const [formstate, setFormstate] = useState({ names, phone, email });
  const [profileImage, setProfileImage] = useState<any>(user?.avatar ?? null);
  const [loading, setLoading] = useState(false);
  const [formValid, setFormValid] = useState(false);
  const dispatch = useDispatch();

  const handleReset = () => {
    setFormstate({ names, phone, email });
    setFormValid(false);
  };

  const uploadPicture = async (file: any) => {
    try {
      // Create a FormData object
      const formData = new FormData();

      // Append the file to FormData
      formData.append("file", file);

      let resp = await api.post(`/update-picture`, formData, "image");
      console.log(resp);
      setProfileImage(resp?.data?.url);
      dispatch(setUser({ ...user, avatar: resp?.data?.url }));
      toast.success(resp?.message);
    } catch (e) {
      toast.error(String(e));
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      if (
        formstate.names === "" ||
        formstate.phone === "" ||
        formstate.email === "" ||
        !/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/.test(
          formstate.email
        )
      ) {
        toast.error(`Invalid Entries`);
      } else {
        let objFormstate = { ...formstate, picture: profileImage };
        let resp = await api.post(`/update-profile-settings`, formstate);
        console.log(resp, "resp");
        toast.success(resp?.message);
        dispatch(setUser({ ...user, ...formstate }));
      }
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      formstate.names === "" ||
      formstate.phone === "" ||
      formstate.email === "" ||
      !/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/.test(
        formstate.email
      )
    ) {
      setFormValid(false);
    } else {
      setFormValid(true);
    }
  }, [formstate]);

  console.log(profileImage, "profileImage");

  return (
    <>
      <OtpModal
        open={openOtpModal}
        handleClose={() => setOpenOtpModal(false)}
        handleFn={otpFn}
      />
      <SContainer>
        <SText>Profile Picture</SText>
        <img
          src={profileImage ? profileImage : ImageHolder}
          alt=""
          // @ts-ignore
          onClick={() => fileRef?.current && fileRef.current.click()}
          style={{
            cursor: "pointer",
            height: "132px",
            padding: profileImage ? "10px" : undefined,
            border: profileImage ? "1px dashed #000" : undefined,
            borderRadius: profileImage ? "10px" : undefined,
          }}
        />
        <input
          type="file"
          onChange={async (e: any) => {
            const file = e.target.files[0];
            if (file) {
              await uploadPicture(file);
            }
          }}
          hidden
          ref={fileRef}
          accept="image/*"
        />
      </SContainer>
      <SLine>&nbsp;</SLine>
      <InputForm>
        <InputBox>
          <InputLabel>Full name</InputLabel>
          <InputField
            value={formstate?.names ?? ""}
            fullWidth
            placeholder="Please enter your name"
            onChange={(e) =>
              setFormstate({ ...formstate, names: e.target.value })
            }
          />
        </InputBox>
        <InputBox>
          <InputLabel>Email</InputLabel>
          <InputField
            value={formstate?.email ?? ""}
            fullWidth
            placeholder="Please enter your email"
            onChange={(e) =>
              setFormstate({ ...formstate, email: e.target.value })
            }
          />
        </InputBox>
        {/* <InputBox>
          <InputLabel>Username</InputLabel>
          <InputField fullWidth placeholder="Please enter your username" />
        </InputBox> */}
        <InputBox>
          <InputLabel>Phone Number</InputLabel>
          <InputField
            value={formstate?.phone ?? ""}
            fullWidth
            placeholder="Please enter your phone number"
            onChange={(e) => {
              if (e.target.value === "" || /^[0-9]+$/.test(e.target.value))
                setFormstate({ ...formstate, phone: e.target.value });
            }}
          />
        </InputBox>
      </InputForm>
      <ButtonBox>
        <Button
          style={{
            width: "200px",
            borderRadius: "10px",
            padding: "12px 36px 12px 35px",
          }}
          onClick={() => handleOtp(handleSubmit)}
          buttonText={`Update Profile`}
          loading={loading}
          normal
          disabled={!formValid}
        />
        {/* <Button1 onClick={handleSubmit} disabled={!formValid}>
          Update Profile
        </Button1> */}
        <Button2 onClick={handleReset}>Reset</Button2>
      </ButtonBox>
    </>
  );
};
