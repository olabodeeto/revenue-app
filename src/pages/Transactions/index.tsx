import { GridRenderCellParams } from "@mui/x-data-grid";
import Badge from "../../components/badge";
import { Grid } from "@mui/material";
import Table from "../../components/table";
import TablePagination from "../../components/table/tablePagination";
import { useEffect, useState } from "react";
import api from "../../utils/api";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { isPermitted } from "../../utils/permission";

const Transactions = () => {
  const [transactionArray, setTransactionArray] = useState<any>(null);
  const [formstate, setFormstate] = useState<any>({});
  const [filterString, setFilterString] = useState<string>("");
  const [metadata, setMetadata] = useState<any>({});
  const [activeIndex, setActiveIndex] = useState(1);
  const user = useSelector((state: any) => state?.auth?.user);

  const navigate = useNavigate();
  // const transactionArray: any = [];
  // new Array(5)
  //   .fill(0)
  //   .map((_: any, index: number) => ({
  //     id: index,
  //     transactionId: "#1234567890",
  //     mda: "Ministry of Commerce",
  //     amount: "NGN 20,000",
  //     status: "View Details",
  //     date: "20-10-2023",
  //   }));
  const transactionColumns = [
    { field: "transRef", headerName: "TRANSACTION REFERENCE", width: 200 },
    {
      field: "createdAt",
      headerName: "DATE",
      width: 250,
      type: "vdate",
      renderCell: (params: GridRenderCellParams<any>) =>
        new Date(params.value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "numeric",
        }),
    },
    { field: "amount", headerName: "AMOUNT (NGN)", width: 200, type: "number" },
    {
      field: "status",
      headerName: "STATUS",
      width: 100,
      renderCell: (params: GridRenderCellParams<any>) => (
        <Link to={`/reciept/${params.id}`} target="_blank">
          <Badge text={params.value} type={params.value} />
        </Link>
      ),
    },
    { field: "mdaName", headerName: "MDA", width: 300, filter: "mda" },
    {
      field: "revenueHead",
      headerName: "Revenue Head",
      width: 300,
      filter: "revHead",
    },

    { field: "payeeName", headerName: "Payee Name", width: 200, filter: false },
    {
      field: "payeePhone",
      headerName: "Phone Number",
      width: 200,
      type: "number",
    },
    { field: "payeeEmail", headerName: "Email", width: 200 },
  ];

  const fetchTrans = async () => {
    try {
      setFormstate({});

      if (!isPermitted(user, "ViewTransactions")) return; // Uncomment this

      let addString = filterString ? "&" + filterString : "";
      let resp = await api.get(`/payments?page=${activeIndex}${addString}`);
      console.log(resp, "resp");
      let transArr: any = resp?.data?.data;
      transArr = transArr instanceof Array ? transArr : [];
      if (transArr.length > 0) {
        transArr = transArr.map((trans: any) => {
          return {
            ...trans,
            action: "",
            revenueHead: trans?.revenueHead?.name,
            mdaName: trans?.mda?.name,
            amount: trans?.amount,
          };
        });
      }
      setTransactionArray(transArr);
      setMetadata(resp?.data);
    } catch (err) {}
  };

  useEffect(() => {
    fetchTrans();
  }, [activeIndex, filterString]);

  return (
    <Grid container spacing={1}>
      <Grid item md={12}>
        <Table
          rows={transactionArray}
          columns={transactionColumns}
          title={`${transactionArray?.length ?? 0} Transactions`}
          filter
          exportFlag={isPermitted(user, "DownloadTransactions")}
          tableTop
          filterFn={setFilterString}
          endpoint="/payments"
          rowClick={(params: any) =>
            window.open(`/reciept/${params.id}`, "_blank")
          }
        />
        <TablePagination
          count={metadata?.totalPages}
          activeNumber={metadata?.currentPage}
          setActiveIndex={setActiveIndex}
        />
      </Grid>
    </Grid>
  );
};

export default Transactions;
