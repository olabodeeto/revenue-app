import { Box, Grid } from "@mui/material";
import {
  BackCard,
  BoxHead,
  BoxHeader,
  BoxRightCard,
  GridHead,
  InnerBox,
  InnerBox1,
  InnerBox1_1,
  InnerBox1_2,
  InnerBox1_2_Bx,
  InnerBox2,
  InnerBox2_1,
  InnerBox2_1_1,
  InnerBox2_1_1_bottomText,
  InnerBox2_1_1_topText,
  MiddleCard,
  RInnerBox,
  RInnerBoxF,
  RInnerBoxL,
  TabBoxF,
  TopCard,
} from "./styled";
import { useState, useEffect } from "react";
import ArrowRight from "../../assets/icons/rightcaretcolored.svg";

import Table from "../../components/table";
import Badge from "../../components/badge";
import { GridRenderCellParams } from "@mui/x-data-grid";
import TopDashboard from "./topDashboard";
import api from "../../utils/api";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const [start, setStart] = useState(false);
  const [invoiceArr, setInvoiceArr] = useState(null);
  const [transArr, setTransArr] = useState(null);
  const navigate = useNavigate();
  const user = useSelector((state: any) => state?.auth?.user);

  // const invoiceArray: any = [];
  // //  new Array(5).fill(0).map((_: any, index: number) => ({
  // //   id: index,
  // //   mda: "#1234567890",
  // //   amount: "NGN 20,000",
  // //   status: "Active",
  // // }));
  const invoiceColumns = [
    { field: "mda", headerName: "MDA", width: 120 },
    { field: "amount", headerName: "AMOUNT", width: 100 },
    // {
    //   field: "status",
    //   headerName: "STATUS",
    //   width: 80,
    //   renderCell: (params: GridRenderCellParams<any>) => (
    //     <Badge
    //       text={params.value}
    //       type="success"
    //       onClick={() => navigate(`/staff/invoices/${params.id}`)}
    //     />
    //   ),
    // },
  ];

  const transactionArray: any = [];
  //  new Array(5)
  //   .fill(0)
  //   .map((_: any, index: number) => ({
  //     id: index,
  //     transactioId: "#1234567890",
  //     mda: "Ministry of Information",
  //     revHead: "Ekiti State Signage",
  //     amount: "NGN 20,000",
  //     date: "20-10-2023",
  //     status: "View Details",
  //   }));

  const transactionColumns = [
    { field: "transRef", headerName: "TRANSACTION ID", width: 200 },
    { field: "amount", headerName: "AMOUNT", width: 200 },
    {
      field: "status",
      headerName: "",
      renderCell: (params: GridRenderCellParams<any>) => (
        <Badge text={params.value} />
      ),
    },
    {
      field: "updatedAt",
      headerName: "DATE",
      width: 220,
      renderCell: (params: GridRenderCellParams<any>) =>
        new Date(params.value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
        }),
    },

    { field: "payeeName", headerName: "Payee Name", width: 200 },
    { field: "payeePhone", headerName: "Phone Number", width: 200 },
    { field: "payeeEmail", headerName: "Email", width: 200 },
    { field: "mdaName", headerName: "MDA", width: 200 },
    { field: "revHead", headerName: "REVENUE HEAD", width: 200 },
  ];

  const fetchInvoices = async () => {
    try {
      let resp = await api.get(`/invoice?page=1`);
      console.log(resp, "resp Invoice");

      let invoiceArray: any = resp?.data;
      invoiceArray = invoiceArray instanceof Array ? invoiceArray : [];
      if (invoiceArray.length > 0) {
        invoiceArray = invoiceArray.map((inv: any) => {
          return {
            ...inv,
            revHead: inv?.revenueHead?.name,
            mda: inv?.revenueHead?.mda?.name,
            action: "",
          };
        });
      }
      setInvoiceArr(invoiceArray);
    } catch (err) {}
  };

  const fetchTrans = async () => {
    try {
      let resp = await api.get(`/recent-payment-logs/${user?.businessId}`);
      // console.log(resp?.data, "log");

      let transArray: any = resp?.data;
      transArray = transArray instanceof Array ? transArray : [];
      if (transArray.length > 0) {
        transArray = transArray.map((trans: any) => {
          return {
            ...trans,
            revHead: trans?.revenueHead?.name,
            mdaName: trans?.mda?.name,
            amount: trans?.amount,
            action: "",
          };
        });
      }
      setTransArr(transArray);
    } catch (err) {}
  };

  useEffect(() => {
    setTimeout(() => {
      setStart(true);
    }, 1000);
  }, []);
  useEffect(() => {
    fetchInvoices();
  }, []);

  useEffect(() => {
    fetchTrans();
  }, []);

  return (
    <Grid container spacing={2}>
      <TopDashboard start={start} />
      <Grid item md={4}>
        <BoxRightCard>
          <InnerBox1>
            <RInnerBox>Invoice History</RInnerBox>{" "}
            <RInnerBoxL onClick={() => navigate("/staff/invoices")}>
              See All <img src={ArrowRight} alt="" />
            </RInnerBoxL>
          </InnerBox1>
          <Table
            rowClick={(params: any) => navigate(`/staff/invoices/${params.id}`)}
            rows={invoiceArr}
            columns={invoiceColumns}
          />
        </BoxRightCard>
      </Grid>
      <Grid item xs={12}>
        <TabBoxF>
          <RInnerBoxF>Recent Transaction</RInnerBoxF>
          <RInnerBoxL>
            See All <img src={ArrowRight} alt="" />
          </RInnerBoxL>
        </TabBoxF>
        <Table
          rows={transArr}
          columns={transactionColumns}
          rowClick={(params: any) =>
            window.open(`/reciept/${params.id}`, "_blank")
          }
        />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
