import {
  CircularProgress,
  FormLabel,
  Grid,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import {
  FormButton,
  FormCont,
  FormInput,
  FormInputBox,
  FormInputLabel,
  FullContainer,
  ImgArrow,
  ImgLogo,
  RContainer,
} from "../../Login/styled";
import LoginFace from "../../../components/loginFace";
import Logo from "../../../assets/logo.svg";
import BackArrow from "../../../assets/icons/backArrow.svg";
import {
  HeadContainer,
  HeadContainerText1,
  HeadContainerText2Box,
  HeadContainerText2_1,
  HeadContainerText2_2,
} from "./styled";
import { useState, useEffect } from "react";
import api from "../../../utils/api";
import { useNavigate, useParams } from "react-router-dom";
import SelectBox from "../../../components/SelectBox";
import { onChangeFn, transRefFn } from "../../../utils/format";
import InputBox from "../../../components/inputBox";
import { useFPCheckout, closePaymentModal } from "fountainpay-react";
import { toast } from "react-toastify";

const PaymentInformation = () => {
  const { id: mdaId } = useParams();

  const [stepNumber, setStepNumber] = useState<number>(1);
  const [pgLoading, setPgLoading] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [mdaArray, setMdaArray] = useState<any[]>([]);
  const [revHeadArray, setRevHeadArray] = useState<any[]>([]);
  const [formstate, setFormstate] = useState<any>({
    tnxRef: transRefFn(),
  });
  const [argsData, setArgsData] = useState({} as any);
  const handlePayment = useFPCheckout(argsData);
  const navigate = useNavigate();

  const displayContent = () => {
    switch (stepNumber) {
      case 1:
        return (
          <FormCont>
            <HeadContainer>
              <HeadContainerText1>Enter Payment Information</HeadContainerText1>
              <HeadContainerText2Box>
                <HeadContainerText2_1>{stepNumber}</HeadContainerText2_1>
                <HeadContainerText2_2>/2</HeadContainerText2_2>
              </HeadContainerText2Box>
            </HeadContainer>
            <FormInput>
              <FormInputBox>
                <FormInputLabel>Categories</FormInputLabel>
                <SelectBox
                  value={formstate.mda}
                  fullWidth
                  displayEmpty
                  arrItem={mdaArray.map((category) => ({
                    id: category.id,
                    name: category.name,
                  }))}
                  onChange={(e: any) =>
                    onChangeFn(e, "mda", formstate, setFormstate)
                  }
                />
              </FormInputBox>
              <FormInputBox>
                <FormInputLabel>Payment Items</FormInputLabel>
                <SelectBox
                  value={formstate.revHead}
                  fullWidth
                  displayEmpty
                  arrItem={revHeadArray.map((revHead) => ({
                    id: revHead.id,
                    name: revHead.name,
                  }))}
                  onChange={(e: any) =>
                    onChangeFn(e, "revHead", formstate, setFormstate)
                  }
                />
              </FormInputBox>
              <FormInputBox>
                <FormInputLabel>Amount</FormInputLabel>
                <InputBox
                  onChange={(e: any) =>
                    formstate?.amountEditable &&
                    onChangeFn(e, "amount", formstate, setFormstate)
                  }
                  fullWidth
                  value={formstate["amount"] ?? ""}
                />
              </FormInputBox>
              <FormButton
                style={{ marginTop: "0px" }}
                onClick={() => setStepNumber(2)}
              >
                Continue
              </FormButton>
              <FormButton
                style={{
                  background: "white",
                  border: "1px solid #760000",
                  color: "#760000",
                  marginTop: 0,
                }}
                onClick={() => setStepNumber(99)}
              >
                Reprint reciept
              </FormButton>
            </FormInput>
          </FormCont>
        );
      case 2:
        return (
          <FormCont>
            <HeadContainer>
              <HeadContainerText1>Enter Payment Information</HeadContainerText1>
              <HeadContainerText2Box>
                <HeadContainerText2_1>{stepNumber}</HeadContainerText2_1>
                <HeadContainerText2_2>/2</HeadContainerText2_2>
              </HeadContainerText2Box>
            </HeadContainer>
            <FormInput>
              <FormInputBox>
                <FormInputLabel>Full name</FormInputLabel>
                <InputBox
                  onChange={(e: any) =>
                    onChangeFn(e, "fullname", formstate, setFormstate)
                  }
                  fullWidth
                  value={formstate["fullname"] ?? ""}
                />
              </FormInputBox>
              <FormInputBox>
                <FormInputLabel>Email Address</FormInputLabel>
                <InputBox
                  onChange={(e: any) =>
                    onChangeFn(e, "email", formstate, setFormstate)
                  }
                  fullWidth
                  value={formstate["email"] ?? ""}
                />
              </FormInputBox>
              <FormInputBox>
                <FormInputLabel>Phone number</FormInputLabel>
                <InputBox
                  onChange={(e: any) =>
                    onChangeFn(e, "phnum", formstate, setFormstate)
                  }
                  fullWidth
                  value={formstate["phnum"] ?? ""}
                />
              </FormInputBox>

              <FormButton onClick={submitFn}>Pay now</FormButton>
            </FormInput>
          </FormCont>
        );
      case 99:
        return (
          <FormCont>
            {/* <FormInputBox>
              <FormInputLabel>Email Address</FormInputLabel>
              <InputBox
                onChange={(e: any) =>
                  onChangeFn(e, "email", formstate, setFormstate)
                }
                fullWidth
                value={formstate["email"] ?? ""}
              />
            </FormInputBox> */}
            <FormInputBox>
              <FormInputLabel>Transaction Reference</FormInputLabel>
              <InputBox
                onChange={(e: any) =>
                  onChangeFn(e, "transRef", formstate, setFormstate)
                }
                fullWidth
                value={formstate["transRef"] ?? ""}
              />
              <FormButton onClick={rePrint}>
                {loading ? (
                  <CircularProgress sx={{ color: "#fff" }} />
                ) : (
                  "Reprint"
                )}
              </FormButton>
            </FormInputBox>
          </FormCont>
        );
    }
  };

  const getRevHead = async () => {
    try {
      setFormstate({ ...formstate, amount: "", revHead: "" });

      if (!formstate.mda) {
        setRevHeadArray([]);
        return;
      }
      let resp = await api.get(`/revenue-head/mda/${formstate.mda}`);
      if (resp?.data?.data instanceof Array) {
        let arrRevHead = resp.data.data;
        arrRevHead.sort((a: any, b: any) =>
          String(a.name).localeCompare(String(b.name))
        );
        setRevHeadArray(arrRevHead);
      } else {
        setRevHeadArray([]);
      }
    } catch {}
  };

  const initiatePg = async () => {
    try {
      let resp = await api.get(`/mda/business/${mdaId}`);
      let mdaArr: any = resp?.data?.data;

      mdaArr =
        mdaArr instanceof Array
          ? mdaArr.filter((el) => el.status === "active")
          : [];
      mdaArr.sort((a: any, b: any) =>
        String(a.name).localeCompare(String(b.name))
      );
      setMdaArray(mdaArr);
    } catch {
    } finally {
      setPgLoading(false);
    }
  };

  const getAmount = () => {
    const obj = revHeadArray.find(
      (revHead) => revHead.id === formstate.revHead
    );
    setFormstate({
      ...formstate,
      amount: obj?.amount ?? "",
      amountEditable: obj?.amountEditable,
    });
  };

  const submitFn = async () => {
    try {
      let obj: any = {
        payeeName: formstate.fullname,
        payeePhone: formstate.phnum,
        payeeEmail: formstate.email,
        amount: formstate.amount,
        tnxRef: formstate.tnxRef,
        revenueHeadId: formstate.revHead,
      };

      let resp = await api.post("/payment/log", obj); //init or  pending
      console.log(resp, "TransRespnse");
      handlePayment({
        callback: async (response: any) => {
          try {
            // alert();
            console.log(response, "responseoBJ");
            //
            // let resp =

            //success
            //canceled
            //failed
            await api.post(`/payment/complete/${formstate.tnxRef}`);

            // consoleLog(response);
            // history.push(`/reciept/${formState.tnxRef}/${paymentDetails.slug}`);
            navigate(`/reciept/${resp?.data?.id}`);
            //show reciept payment
          } catch (err) {
            toast.error(String(err));
          } finally {
            closePaymentModal(); // this will close the modal programmatically
          }
        },
        close: () => {},
      });
    } catch {}

    setFormstate({
      ...formstate,
      tnxRef: transRefFn(),
    });
    let elem: any = document.querySelectorAll("#widget-FPPopup");
    divClose();

    if (elem) {
      for (let i = 0; i < elem.length; i++) {
        if (i == elem.length - 1) {
          let div = document.createElement("div");
          div.setAttribute(
            "style",
            `top: 0px;left: 0px;width: 100vw;height: 100vh;background-color: transparent;
              position: absolute;`
          );
          div.setAttribute("id", `widContainer`);

          elem[i].style.display = "flex";
          elem[i].style.position = "absolute";
          elem[i].style.top = "0";
          elem[i].style.left = "30%";
          div.appendChild(elem[i]);
          document.body.appendChild(div);
        } else {
          elem[i].style.display = "none";
        }
      }
    }
  };

  const rePrint = async () => {
    if (!formstate?.transRef) return;
    try {
      setLoading(true);

      let resp = await api.get(`/payments/revalidate/${formstate?.transRef}`);

      // toast.success(resp?.message);
      //get the transactiondetails and print out the reciept
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  const fillPaymentForm = () => {
    console.log(formstate);
    if (
      !formstate?.amount ||
      formstate?.amount <= 0 ||
      !formstate?.fullname ||
      !formstate?.email ||
      !formstate?.phnum
    ) {
      // setFormValid(false);
      return;
    }

    // setFormValid(true);
    let publicKey = mdaArray.find(
      (mdaElem) => mdaElem.id === formstate?.mda
    )?.publicKey;
    let narration = revHeadArray.find(
      (revHeadElem) => revHeadElem.id === formstate?.revHead
    )?.name;
    let paymentDetails: any = {};
    const names = formstate.fullname.split(" ");
    const data = {
      publicKey,
      // redirectUrl: paymentDetails.redirectUrl,
      tnxRef: formstate.tnxRef,
      amount: formstate.amount || 0,
      narration,
      currency: paymentDetails?.currency || "NGN",
      customer: {
        email: formstate.email || "",
        phoneNo: formstate.phnum || "",
        lastName: names[0],
        otherName: names[1] || "",
      },
      metadata: {
        container: "",
        isModal: true,
        minimized: false,
        theme: {
          disableDarkMode: false,
          mode: "light",
        },
      },
      close: function (error: any) {
        alert(error);
      },
    };

    setArgsData(data);
  };

  const divClose = () => {
    let divContainer: any = document.querySelectorAll("#widContainer");
    if (divContainer) {
      for (let i = 0; i < divContainer.length; i++) {
        divContainer[i].style.display = "none";
      }
    }
  };

  const closeEmptyWidContainer = () => {
    let divContainer: any = document.querySelectorAll("#widContainer");
    if (divContainer) {
      for (let i = 0; i < divContainer.length; i++) {
        if (
          window.getComputedStyle(
            divContainer[i]?.firstElementChild?.firstElementChild
          ).display == "none"
        ) {
          divContainer[i].style.display = "none";
        }
      }
    }
  };

  useEffect(() => {
    initiatePg();
  }, []);

  useEffect(() => {
    let timer = setInterval(() => {
      closeEmptyWidContainer();
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    getRevHead();
  }, [formstate.mda]);

  useEffect(() => {
    getAmount();
  }, [formstate.revHead]);

  useEffect(() => {
    fillPaymentForm();
  }, [formstate]);

  return pgLoading ? null : (
    <Grid container>
      <LoginFace />

      <Grid
        item
        md={6}
        sx={{
          "@media (min-width: 600px)": {
            width: "100%",
          },
        }}
      >
        <RContainer>
          {/* {stepNumber > 1 && ( */}
          <ImgArrow
            onClick={() =>
              stepNumber == 99
                ? setStepNumber(1)
                : stepNumber > 1
                ? setStepNumber(stepNumber - 1)
                : navigate("/")
            }
            src={BackArrow}
            alt=""
          />
          {/* )} */}
          <ImgLogo src={Logo} alt="" />
          {displayContent()}
        </RContainer>
      </Grid>
    </Grid>
  );
};

export default PaymentInformation;
