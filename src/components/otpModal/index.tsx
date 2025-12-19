import { Box, Modal } from "@mui/material";
import React, { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { MDAImage } from "../modal/styled";
import CloseIcon from "../../assets/icons/close.svg";
import api from "../../utils/api";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

interface OTPProps {
  open: boolean;
  handleClose: any;
  handleFn: Function;
}

export default ({ open, handleClose, handleFn }: OTPProps) => {
  const [otp, setOtp] = useState("");
  const [storedValue, setStoredValue] = useState("");
  const user = useSelector((state: any) => state?.auth?.user);
  const email = user?.email;
  const requestOTP = async () => {
    try {
      let resp = await api.get(`/otp/send`);
      // console.log(resp, "respOTP");
      setStoredValue(resp?.data?.data);
    } catch (err) {
      toast.error(String(err));
      handleClose();
    }
    //setStoredValue()
  };

  const verifyOTP = async () => {
    try {
      let resp = await api.post(`/verify-otp`, {
        token: storedValue,
        otp,
        email,
        type: "verification",
      });
      console.log(resp, "verification");
      handleClose();
      await handleFn();
    } catch (err) {
      toast.error(String(err));
    }
  };
  let number_of_digits = 6;

  const handleChange = (val: any) => {
    if (val === "" || /^[0-9]*$/.test(val)) {
      setOtp(val);
    } else {
      const event = new KeyboardEvent("keydown", {
        key: "Backspace",
        code: "Backspace",
        keyCode: 8,
        which: 8,
        bubbles: true,
      });

      document?.activeElement?.dispatchEvent(event);
    }
  };

  useEffect(() => {
    if (open) requestOTP();
    if (!open) setOtp("");
  }, [open]);

  useEffect(() => {
    if (otp.length === number_of_digits) verifyOTP();
  }, [otp]);

  return (
    <Modal
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      open={open}
      onClose={handleClose}
      hideBackdrop={true}
    >
      <Box
        style={{
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.3)",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "5px",
            padding: "30px",
            width: "400px",
            alignSelf: "center",
            background: "#fff",
            flexDirection: "column",
          }}
        >
          <MDAImage
            src={CloseIcon}
            style={{ alignSelf: "flex-end" }}
            onClick={handleClose}
          />
          <Box
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <h3>Type in the OTP sent to your mail</h3>
          </Box>

          <OtpInput
            value={otp}
            onChange={handleChange}
            numInputs={number_of_digits}
            renderSeparator={<span style={{ margin: "4px" }} />}
            renderInput={(props) => (
              <input
                {...props}
                style={{
                  width: "40px",
                  height: "50px",
                  background: "white",
                  color: "black",
                  textAlign: "center",
                  // cursor: "none",
                }}
              />
            )}
          />
        </Box>
      </Box>
    </Modal>
  );
};
