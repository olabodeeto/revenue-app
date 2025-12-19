import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import Badge from "../../components/badge";
import { ButtonT, TBody, TBox, TButtonBox, TCell, TTableBox } from "./styled";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../utils/api";
import { useEffect, useState } from "react";
import { GridRenderCellParams } from "@mui/x-data-grid";
import { toast } from "react-toastify";
import Button from "../../components/button";
import OtpModal from "../../components/otpModal";
import useOTP from "../../hooks/otpHook";

const InvoiceDetails = () => {
  const { otpFn, handleOtp, openOtpModal, setOpenOtpModal } = useOTP();
  const { id: paramId } = useParams();
  const [invoiceObj, setInvoiceObj] = useState<any>(null);
  const [loading, setLoading] = useState({ "0": false, "1": false });
  const navigate = useNavigate();

  // let arr = [
  //   {
  //     title: "Transaction ID:",
  //     value: "#1234567890",
  //   },
  //   {
  //     title: "Name:",
  //     value: "Tiamiyu",
  //   },
  //   {
  //     title: "Agency/Ministry:",
  //     value: "EKMDA",
  //   },
  //   {
  //     title: "Payment Type:",
  //     value: "Bank Payment",
  //   },
  //   {
  //     title: "Amount:",
  //     value: "NGN 50,000",
  //   },
  //   {
  //     title: "Invoice Status:",
  //     value: <Badge text="pending" type="pending" />,
  //   },
  // ];

  let arrColumns = [
    {
      title: "Invoice ID:",
      field: "invoiceId",
    },
    {
      title: "Name:",
      field: "name",
    },
    {
      title: "Agency/Ministry:",
      field: "mdaName",
    },
    {
      title: "Revenue Head",
      field: "revHead",
    },
    {
      title: "Payment Type:",
      field: "paymentType",
    },
    {
      title: "Amount:",
      field: "amount",
    },
    {
      title: "Invoice Status:",
      field: "invstatus",
      // renderCell: (params: GridRenderCellParams<any>) => (
      //   <Badge
      //     text={params.value}
      //     type="success"
      //     onClick={() => navigate(`/staff/invoices/${params.id}`)}
      //   />
      // ),
    },
  ];

  const fetchInvoiceById = async () => {
    try {
      let resp = await api.get(`/invoice/${paramId}`);

      console.log(resp, "resp...");

      let obj = resp?.data ?? {};
      // obj.transactionId = obj.id;
      obj.mdaName = obj?.revenueHead?.mda?.name;
      obj.revHead = obj?.revenueHead?.name;
      obj.invstatus = <Badge text={obj.status} type={obj.status} />;
      setInvoiceObj(obj);
    } catch (err) {}
  };

  const handleSubmit = async (val: number) => {
    try {
      let status = val === 0 ? "pending" : "completed";
      setLoading({ ...loading, [String(val)]: true });
      let objFormstate = { status };
      let resp = await api.post(`/invoice/update/${paramId}`, objFormstate);
      console.log(resp, "resp");
      toast.success(resp?.message);
      navigate("/staff/invoices");
    } catch (err) {
      toast.error(String(err));
    } finally {
      setLoading({ ...loading, [String(val)]: false });
    }
  };

  const displayContent = () => {
    return arrColumns.map((el: any, index: number) => {
      return (
        <TableRow key={`TB${index}`}>
          <TCell>{el?.title}</TCell>
          <TCell>{invoiceObj[el?.field]}</TCell>
        </TableRow>
      );
    });
  };

  useEffect(() => {
    fetchInvoiceById();
  }, []);

  return !invoiceObj ? (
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
    <>
      <OtpModal
        open={openOtpModal}
        handleClose={() => setOpenOtpModal(false)}
        handleFn={otpFn}
      />
      <TTableBox>
        <Box
          sx={{
            width: "50%",
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            // border: "1px solid #ccc",
          }}
        >
          <TBox>
            <TableContainer component={Paper}>
              <Table style={{ width: "100%" }}>
                <TBody>{displayContent()}</TBody>
              </Table>
            </TableContainer>
          </TBox>
          <TButtonBox>
            {invoiceObj?.status !== "completed" && (
              <Button
                style={{
                  minWidth: "100px",
                  fontSize: "16px",
                  padding: "15px 72px",
                }}
                onClick={() => handleOtp(() => handleSubmit(1))}
                buttonText="Approve"
                loading={loading["1"]}
                normal
                disabled={Object.values(loading).some((value) => value)}
              />
            )}
            <Button
              style={{
                minWidth: "100px",
                // background: "rgba(46, 125, 50, 0.95)",
                background: "grey",
                fontSize: "16px",
                padding: "15px 72px",
              }}
              onClick={() => handleOtp(() => handleSubmit(0))}
              buttonText="Reject"
              loading={loading["0"]}
              normal
              disabled={Object.values(loading).some((value) => value)}
            />
            {/* <ButtonT kind="success" onClick={() => handleSubmit(1)}>
            Approve
          </ButtonT>
          <ButtonT onClick={() => handleSubmit(0)}>Reject</ButtonT> */}
          </TButtonBox>
        </Box>
      </TTableBox>
    </>
  );
};

export default InvoiceDetails;
