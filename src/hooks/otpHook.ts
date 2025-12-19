import { useState } from "react";

const useOTP = () => {
  const [openOtpModal, setOpenOtpModal] = useState(false);
  const [otpFn, setotpFn] = useState<Function>(() => {});
  const handleOtp = (fn: Function) => {
    fn(); //for now
    // setOpenOtpModal(true);
    // setotpFn(() => fn);
  };
  return { otpFn, handleOtp, openOtpModal, setOpenOtpModal };
};

export default useOTP;
