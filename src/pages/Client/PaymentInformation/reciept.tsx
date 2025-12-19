import {
  Button1,
  Button2,
  ButtonBox,
  ContainBox,
  ContainBox1,
  ContainBox1Text1,
  ContainBox1Text2,
  ContainBox1_2,
  ContainBox1img,
  ContainBox1img2,
  ContainBox1imgBox,
  Containner,
  MiddleBox,
  MiddleBoxItem,
  RevalBox,
  Text1Item,
  Text2Item,
} from "./styled";
import SuccessIcon from "../../../assets/icons/successIcon.svg";
import ErrorIcon from "../../../assets/icons/wrng.svg";
import Logo from "../../../assets/images/ekitilogo.svg";
import Badge from "../../../components/badge";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../../utils/api";
import { Box, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";

export default () => {
  const navigate = useNavigate();
  const [paymentData, setPaymentData] = useState(null as any);
  const [loading, setLoading] = useState(false);
  const { id: transId } = useParams();

  let arr = [
    {
      name: "Amount",
      value: `NGN ${paymentData?.amount ?? 0}`,
    },
    {
      name: "Payment Status",

      value: <Badge text={paymentData?.status} type={paymentData?.status} />,
    },
    {
      name: "hr",
    },
    {
      name: "Transaction ID",
      value: paymentData?.transRef,
    },
    {
      name: "Business Name", //business name
      value: paymentData?.business?.name,
    },
    {
      name: "Category", // mda name
      value: paymentData?.mda?.name,
    },
    {
      name: "Payment Items",
      value: paymentData?.revenueHead?.name,
    },
    {
      name: "Payment time",
      value: new Date(paymentData?.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
      }),
    },
    {
      name: "Payer's Name",
      value: paymentData?.payeeName,
    },
    {
      name: "Payer's Email Address",
      value: paymentData?.payeeEmail,
    },
    {
      name: "Payer's Phone Number",
      value: paymentData?.payeePhone,
    },
  ];

  const getPaymentDetails = async () => {
    try {
      let resp = await api.get(`/payments/${transId}`);
      // console.log(resp, "reciept");
      document.title = resp?.data?.transRef ?? "PAYREV Reciept";
      setPaymentData(resp?.data ?? {});
      // console.log(resp, "payment Data");
    } catch {}
  };

  const displayContent = () => {
    return arr.map((el: any, i: number) => {
      if (el.name === "hr") {
        return (
          <MiddleBoxItem
            key={i}
            style={{ borderBottom: "1px dashed #828282", margin: "6px auto" }}
          />
        );
      }
      return (
        <MiddleBoxItem key={i}>
          <Text1Item>{el.name}</Text1Item>
          <Text2Item>{el.value}</Text2Item>
        </MiddleBoxItem>
      );
    });
  };

  const revalidate = async () => {
    try {
      setLoading(true);

      let resp = await api.get(`/payments/revalidate/${paymentData?.transRef}`);

      toast.success(resp?.message);
      await getPaymentDetails();
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading(false);
    }
  };

  const revalidateComponent = () => {
    let str = String(paymentData?.status).toLowerCase();
    let flag = str.includes("init") || str.includes("pending");
    return flag ? (
      <RevalBox onClick={() => !loading && revalidate()}>
        {loading ? (
          <CircularProgress sx={{ color: "#760000" }} />
        ) : (
          <>Click here to revalidate</>
        )}
      </RevalBox>
    ) : null;
  };

  useEffect(() => {
    getPaymentDetails();
  }, []);

  return !paymentData ? (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CircularProgress sx={{ color: "#760000" }} />
    </Box>
  ) : (
    <Containner>
      <ContainBox>
        <ContainBox1>
          <ContainBox1imgBox>
            <ContainBox1img
              src={
                String(paymentData?.status).toLocaleLowerCase() === "success"
                  ? SuccessIcon
                  : ErrorIcon
              }
              alt=""
            />
            <ContainBox1img2 src={Logo} alt="" />
          </ContainBox1imgBox>
          <ContainBox1_2>
            <ContainBox1Text1>
              Payment{" "}
              {String(paymentData?.status).toLocaleLowerCase() === "init"
                ? "Pending"
                : paymentData?.status}
            </ContainBox1Text1>
            {revalidateComponent()}
            {String(paymentData?.status).toLocaleLowerCase() ===
              "successful" && (
              <ContainBox1Text2>
                Your payment has been successfully processed
              </ContainBox1Text2>
            )}
          </ContainBox1_2>
        </ContainBox1>

        <MiddleBox>{displayContent()}</MiddleBox>
        <ButtonBox>
          <Button1
            style={{ marginBottom: 26 }}
            onClick={() => {
              window.print();
            }}
          >
            Download Reciept
          </Button1>
          <Button2 style={{ marginBottom: 26 }} onClick={() => navigate("/")}>
            Go back home
          </Button2>
        </ButtonBox>
      </ContainBox>
    </Containner>
  );
};
